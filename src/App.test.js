import React from 'react';
import fs from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

const collectFiles = (dir, extensions) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectFiles(fullPath, extensions);
    return extensions.some((ext) => entry.name.endsWith(ext)) ? [fullPath] : [];
  });
};

describe('App root', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
    jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders Polavaram Tourism shell with skip link and without runtime or router warnings', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    const skipLink = screen.getByRole('link', { name: /Skip to main content/i });
    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(container.querySelector('a')).toBe(skipLink);
    expect(container.querySelector('main#main-content')).toBeInTheDocument();
    expect(screen.getAllByText(/Polavaram Tourism/i).length).toBeGreaterThan(0);

    const routerFutureWarnings = warnSpy.mock.calls.filter(([msg]) =>
      String(msg).includes('React Router Future Flag Warning')
    );
    expect(routerFutureWarnings).toEqual([]);
  });

  test('manifest.json and index.html icon references point to existing non-empty public assets', () => {
    const publicDir = path.join(process.cwd(), 'public');
    const manifest = JSON.parse(fs.readFileSync(path.join(publicDir, 'manifest.json'), 'utf8'));

    expect(Array.isArray(manifest.icons) && manifest.icons.length > 0).toBe(true);
    manifest.icons.forEach((icon) => {
      const iconPath = path.join(publicDir, icon.src.replace(/^\/+/, ''));
      expect(fs.existsSync(iconPath)).toBe(true);
      expect(fs.statSync(iconPath).size).toBeGreaterThan(0);
    });

    const indexHtml = fs.readFileSync(path.join(publicDir, 'index.html'), 'utf8');
    const linkMatches = [...indexHtml.matchAll(/<link[^>]+rel=["'](?:icon|apple-touch-icon)["'][^>]+href=["']%PUBLIC_URL%\/([^"']+)["']/gi)];
    expect(linkMatches.length).toBeGreaterThan(0);
    linkMatches.forEach(([, relAsset]) => {
      const assetPath = path.join(publicDir, relAsset);
      expect(fs.existsSync(assetPath)).toBe(true);
      expect(fs.statSync(assetPath).size).toBeGreaterThan(0);
    });
  });

  test('never removes :focus or :focus-visible outline without a visible outline indicator (WCAG 2.4.7)', () => {
    const cssFiles = collectFiles(path.join(process.cwd(), 'src'), ['.css']);
    const offenders = [];

    cssFiles.forEach((filePath) => {
      const content = fs.readFileSync(filePath, 'utf8');
      const ruleRegex = /([^{}]+)\{([^{}]*)\}/g;
      let match;
      while ((match = ruleRegex.exec(content)) !== null) {
        const selector = match[1];
        const body = match[2];
        if (/:focus(?:-visible|-within)?\b/.test(selector) && /\boutline\s*:\s*(?:none|0)\b/i.test(body)) {
          offenders.push(`${path.relative(process.cwd(), filePath)}: ${selector.trim()}`);
        }
      }
    });

    expect(offenders).toEqual([]);
  });

  test('renders a single <main> landmark exclusively in App shell (WCAG 1.3.1)', () => {
    const sourceFiles = collectFiles(path.join(process.cwd(), 'src'), ['.js', '.jsx'])
      .filter((filePath) => !filePath.includes('.test.'));

    const mainSources = sourceFiles
      .filter((filePath) => {
        const content = fs.readFileSync(filePath, 'utf8');
        return /<main\b|role=["']main["']/.test(content);
      })
      .map((filePath) => path.relative(process.cwd(), filePath).replace(/\\/g, '/'));

    expect(mainSources).toEqual(['src/App.js']);
  });

  test('setupProxy prevents cache-write errors on MP4 byte-range streams and public/_headers is configured', () => {
    const setupProxy = require('./setupProxy');
    let registeredMiddleware = null;
    setupProxy({
      use: (fn) => { registeredMiddleware = fn; }
    });
    expect(typeof registeredMiddleware).toBe('function');

    // Simulate a Range request for godavari.mp4 where downstream serve-static tries to overwrite Cache-Control
    const req = {
      url: '/godavari.mp4',
      headers: { range: 'bytes=0-1023', 'if-none-match': '"abc"', 'if-range': '"abc"' }
    };
    const headers = {};
    const res = {
      setHeader: (k, v) => { headers[k.toLowerCase()] = v; },
      removeHeader: (k) => { delete headers[k.toLowerCase()]; },
      writeHead: () => {}
    };
    registeredMiddleware(req, res, () => {
      res.setHeader('Cache-Control', 'public, max-age=0');
      res.setHeader('ETag', 'W/"abc"');
      res.writeHead(206);
    });

    expect(req.headers['if-none-match']).toBeUndefined();
    expect(req.headers['if-range']).toBeUndefined();
    expect(headers['cache-control']).toBe('no-store, no-transform');
    expect(headers['accept-ranges']).toBe('bytes');
    expect(headers.etag).toBeUndefined();

    // Non-media routes pass through untouched
    const htmlHeaders = {};
    const htmlRes = {
      setHeader: (k, v) => { htmlHeaders[k.toLowerCase()] = v; },
      removeHeader: () => {},
      writeHead: () => {}
    };
    let nextCalled = false;
    registeredMiddleware({ url: '/destinations', headers: {} }, htmlRes, () => { nextCalled = true; });
    expect(nextCalled).toBe(true);
    expect(htmlHeaders['cache-control']).toBeUndefined();

    // Production static hosting header file exists
    const headersFile = fs.readFileSync(path.join(process.cwd(), 'public', '_headers'), 'utf8');
    expect(headersFile).toContain('/*.mp4');
    expect(headersFile).toContain('Cache-Control: no-store, no-transform');
  });
});
