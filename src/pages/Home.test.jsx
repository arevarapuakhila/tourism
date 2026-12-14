import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

describe('Home hero video view', () => {
  beforeEach(() => {
    jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders full hero video and syncs intro TOURISM word strictly with video intro timing', async () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const video = container.querySelector('video.home-background-video');
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('src', '/godavari.mp4');
    expect(container.querySelector('.hero-content')).not.toBeInTheDocument();
    expect(screen.queryByText(/Discover the river kingdom/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Experience the majestic Polavaram/i)).not.toBeInTheDocument();

    const introLayer = container.querySelector('.home-video-intro-layer');
    const introWord = container.querySelector('.home-video-intro-word');
    expect(introLayer).toBeInTheDocument();
    expect(introWord).toBeInTheDocument();
    expect(introWord).toHaveTextContent('TOURISM');
    expect(introLayer).toHaveClass('phase-idle');

    await act(async () => {
      fireEvent.canPlay(video);
      await Promise.resolve();
    });

    Object.defineProperty(video, 'currentTime', { configurable: true, writable: true, value: 1.2 });
    fireEvent.timeUpdate(video);
    expect(introLayer).toHaveClass('phase-entering');

    video.currentTime = 2.5;
    fireEvent.timeUpdate(video);
    expect(introLayer).toHaveClass('phase-active');

    video.currentTime = 3.7;
    fireEvent.timeUpdate(video);
    expect(introLayer).toHaveClass('phase-exiting');

    video.currentTime = 5.0;
    fireEvent.timeUpdate(video);
    expect(introLayer).toHaveClass('phase-idle');
  });

  test('toggles hero video sound cleanly even when unmuted autoplay is blocked and renders Home VideoGallery with referrerPolicy', async () => {
    // First play() call (unmuted autoplay attempt) rejects like on shared Dev Tunnel origins;
    // subsequent muted/user-triggered play() calls resolve.
    HTMLMediaElement.prototype.play
      .mockImplementationOnce(() => Promise.reject(new Error('NotAllowedError')))
      .mockImplementation(() => Promise.resolve());

    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const video = container.querySelector('video.home-background-video');
    const backdrop = container.querySelector('.home-video-backdrop');
    const soundToggle = screen.getByRole('button', { name: /hero video sound/i });

    // Sound toggle must live outside .home-video-backdrop (z-index: 0) so .hero-section never blocks clicks
    expect(backdrop).not.toContainElement(soundToggle);

    await act(async () => {
      fireEvent.canPlay(video);
      await Promise.resolve();
    });

    expect(video.muted).toBe(true);
    expect(soundToggle).toHaveTextContent('Sound on');
    expect(soundToggle).toHaveAttribute('aria-pressed', 'false');

    await act(async () => {
      fireEvent.click(soundToggle);
      await Promise.resolve();
    });

    expect(video.muted).toBe(false);
    expect(soundToggle).toHaveTextContent('Mute');
    expect(soundToggle).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(soundToggle);
    expect(video.muted).toBe(true);
    expect(soundToggle).toHaveTextContent('Sound on');
    expect(soundToggle).toHaveAttribute('aria-pressed', 'false');

    const ytIframe = screen.getByTitle('Polavaram Tourism Video');
    expect(ytIframe).toHaveAttribute('referrerPolicy', 'strict-origin-when-cross-origin');
    expect(ytIframe).toHaveAttribute('src', expect.stringContaining('enablejsapi=1'));
    expect(screen.getByRole('link', { name: /Open video on YouTube/i })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=mGWv6dpM7Xc'
    );
  });
});
