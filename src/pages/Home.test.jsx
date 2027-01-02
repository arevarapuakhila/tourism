import React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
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
    expect(video).toHaveAttribute('preload', 'auto');
    expect(video).toHaveAttribute('poster');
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

  test('autoplays hero video muted by default (WCAG 1.4.2), toggles sound only on user click, and renders Home VideoGallery with referrerPolicy', async () => {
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
    const playbackToggle = screen.getByRole('button', { name: /pause background video/i });

    // Video controls must live outside .home-video-backdrop (z-index: 0) so .hero-section never blocks clicks
    expect(backdrop).not.toContainElement(soundToggle);
    expect(backdrop).not.toContainElement(playbackToggle);
    expect(video.muted).toBe(true);
    expect(video).not.toHaveAttribute('tabindex', '-1');
    expect(video.querySelector('track[kind="captions"]')).toHaveAttribute('src', '/godavari-captions.vtt');

    await act(async () => {
      fireEvent.canPlay(video);
      await Promise.resolve();
    });

    // Must remain muted after autoplay begins until the user explicitly enables sound
    expect(video.muted).toBe(true);
    expect(soundToggle).toHaveTextContent('Sound on');
    expect(soundToggle).toHaveAttribute('aria-pressed', 'false');

    // User can pause and resume the background hero video (WCAG 2.2.2)
    fireEvent.click(playbackToggle);
    expect(screen.getByRole('button', { name: /play background video/i })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: /play background video/i }));
    expect(screen.getByRole('button', { name: /pause background video/i })).toHaveAttribute('aria-pressed', 'false');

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

    // Click-to-play facade avoids loading third-party YouTube trackers before user interaction
    expect(screen.queryByTitle('Polavaram Tourism Video')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Play Polavaram Tourism Video/i }));

    const ytIframe = screen.getByTitle('Polavaram Tourism Video');
    expect(ytIframe).toHaveAttribute('referrerPolicy', 'strict-origin-when-cross-origin');
    expect(ytIframe).toHaveAttribute('src', expect.stringContaining('https://www.youtube-nocookie.com/embed/mGWv6dpM7Xc'));
    expect(ytIframe).toHaveAttribute('src', expect.stringContaining('enablejsapi=1'));
    expect(ytIframe).toHaveAttribute('src', expect.stringContaining('autoplay=1'));
    expect(screen.getByRole('link', { name: /Open video on YouTube/i })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=mGWv6dpM7Xc'
    );
  });

  test('renders balanced 4-card Home Spirituality section with floral backdrop', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const spiritualitySection = container.querySelector('.home-spirituality-section');
    const spiritualityGrid = container.querySelector('.spirituality-cards-grid');
    expect(spiritualitySection).toBeInTheDocument();
    expect(spiritualitySection.style.backgroundImage).toBeTruthy();
    expect(container.querySelector('.home-spirituality-veil')).toBeInTheDocument();
    expect(spiritualityGrid).toBeInTheDocument();
    expect(spiritualityGrid.querySelectorAll('.home-feature-card-link')).toHaveLength(4);
    expect(screen.getByText('Sri Someswara Swamy Temple, Kotipalli')).toBeInTheDocument();
    expect(screen.getByText('Sri Neelakanteswara Swamy Temple, Rampa')).toBeInTheDocument();
    expect(screen.getByText('Korukonda Temple')).toBeInTheDocument();
    expect(screen.getByText('Mamidada Ramalayam')).toBeInTheDocument();
    expect(screen.queryByText('Vinayaka Temple')).not.toBeInTheDocument();
  });

  test('renders Memories for a Lifetime ambient showcase carousel and navigates slides cleanly', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const track = container.querySelector('.memories-showcase-track');
    const slides = container.querySelectorAll('.memories-showcase-slide');
    const ambientLayers = container.querySelectorAll('.memories-ambient-layer');

    expect(track).toBeInTheDocument();
    expect(slides).toHaveLength(7);
    expect(ambientLayers).toHaveLength(7);
    expect(slides[0]).toHaveAttribute('href', '/experiences');
    expect(slides[0]).toHaveAttribute('aria-hidden', 'false');
    expect(ambientLayers[0]).toHaveClass('is-active');

    const nextBtn = screen.getByRole('button', { name: /Next experiences/i });
    const prevBtn = screen.getByRole('button', { name: /Previous experiences/i });

    fireEvent.click(nextBtn);
    expect(track).toHaveStyle('transform: translateX(-100%)');
    expect(slides[1]).toHaveAttribute('aria-hidden', 'false');
    expect(ambientLayers[1]).toHaveClass('is-active');

    fireEvent.click(prevBtn);
    expect(track).toHaveStyle('transform: translateX(-0%)');
    expect(slides[0]).toHaveAttribute('aria-hidden', 'false');

    fireEvent.click(screen.getByRole('button', { name: /Show River Cruise/i }));
    expect(track).toHaveStyle('transform: translateX(-600%)');
    expect(slides[6]).toHaveAttribute('href', '/experiences');
    expect(ambientLayers[6]).toHaveClass('is-active');
  });

  test('renders interactive asymmetric 3-card Popular Destinations stage and View All Destinations link', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const stage = container.querySelector('.popular-destinations-stage');
    expect(stage).toBeInTheDocument();
    expect(container.querySelectorAll('.pd-stage-side')).toHaveLength(2);

    const heroCard = container.querySelector('.pd-stage-hero');
    expect(heroCard).toHaveAttribute('href', '/destination/papi-hills');

    const viewAll = screen.getByRole('link', { name: /View All Destinations/i });
    expect(viewAll).toHaveAttribute('href', '/destinations');

    fireEvent.click(screen.getByRole('button', { name: /Next popular destination/i }));
    expect(container.querySelector('.pd-stage-hero')).toHaveAttribute('href', '/destination/amruthadhara-waterfalls');

    fireEvent.click(screen.getByRole('button', { name: /Previous popular destination/i }));
    expect(container.querySelector('.pd-stage-hero')).toHaveAttribute('href', '/destination/papi-hills');
  });

  test('renders Culture of Polavaram section with framed cultural backdrop and 4 balanced cards', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const cultureSection = container.querySelector('.culture-polavaram-section');
    const cultureGrid = container.querySelector('.culture-polavaram-grid');
    expect(cultureSection).toBeInTheDocument();
    expect(cultureSection.style.backgroundImage).toBeTruthy();
    expect(container.querySelector('.culture-polavaram-veil')).toBeInTheDocument();
    const cards = cultureGrid.querySelectorAll('.culture-card');
    expect(cards).toHaveLength(4);
    expect(cultureGrid.querySelector('.pt-photo-card__gradient')).not.toBeInTheDocument();
    cards.forEach((card) => {
      const img = card.querySelector('img.culture-card__img');
      expect(img).toHaveAttribute('loading', 'eager');
      expect(img).toHaveAttribute('decoding', 'async');
      expect(img).toHaveAttribute('width');
      expect(img).toHaveAttribute('height');
      expect(card.querySelector('.culture-card__body')).toBeInTheDocument();
    });
    expect(screen.getByText('Classical Dance & Music')).toBeInTheDocument();
    expect(screen.getByText('Handloom Weaving')).toBeInTheDocument();
    expect(screen.getByText('Festivals & Traditions')).toBeInTheDocument();
    expect(screen.getByText('Prabhala Teertham')).toBeInTheDocument();
  });

  test('removes Godavari Bridges from Photo Gallery items and keeps 8 balanced slides', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const photoSlides = container.querySelectorAll('.gallery-slide');
    expect(photoSlides).toHaveLength(8);
    expect(screen.queryByText('Godavari Bridges')).not.toBeInTheDocument();
    expect(container.querySelector('.gallery-slides-window')).not.toHaveTextContent('Godavari Bridges');
  });

  test('renders Rampachodavaram and Chinturu in Stunning Wonders without Godavari Bridges or Coringa', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const section = container.querySelector('.stunning-wonders-section');
    const bgLayer = container.querySelector('.stunning-wonders-bg');
    const grid = container.querySelector('.stunning-wonders-grid');
    expect(section).toBeInTheDocument();
    expect(bgLayer).toBeInTheDocument();
    expect(bgLayer.style.backgroundImage).toBeTruthy();
    expect(container.querySelector('.stunning-wonders-veil')).toBeInTheDocument();
    expect(grid.querySelectorAll('.home-feature-card-link')).toHaveLength(4);
    expect(within(grid).getByText('Rampachodavaram')).toBeInTheDocument();
    expect(within(grid).getByRole('link', { name: /Rampachodavaram/i })).toHaveAttribute(
      'href',
      '/destination-page/rampachodavaram-forest'
    );
    expect(within(grid).getByText('Chinturu')).toBeInTheDocument();
    expect(within(grid).getByRole('link', { name: /Chinturu/i })).toHaveAttribute(
      'href',
      '/destination-page/chinturu-forest-region'
    );
    expect(within(grid).queryByText('Godavari Bridges')).not.toBeInTheDocument();
    expect(within(grid).queryByText('Coringa Wildlife Sanctuary')).not.toBeInTheDocument();
  });

  test('maintains single H1, sequential headings (no H2 to H4 skips), descriptive links, and no tabindex=-1 on links', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(container.querySelectorAll('h4')).toHaveLength(0);
    expect(container.querySelectorAll('a[tabindex="-1"]')).toHaveLength(0);
    expect(screen.queryByRole('link', { name: /^learn more$/i })).not.toBeInTheDocument();
  });

  test('loads all Home page and carousel images eagerly without loading="lazy" deferral', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    const images = Array.from(container.querySelectorAll('img'));
    expect(images.length).toBeGreaterThan(0);
    const lazyImages = images.filter((img) => img.getAttribute('loading') === 'lazy');
    expect(lazyImages).toEqual([]);
  });

  test('renders map promotional section linking to /polavaram-map without embedding full Leaflet map', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Home />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(container.querySelector('.map-promo-section')).toBeInTheDocument();
    expect(container.querySelector('.leaflet-container')).not.toBeInTheDocument();
    expect(container.querySelector('#home-explore-map')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Interactive Map/i })).toHaveAttribute('href', '/polavaram-map');
    expect(screen.queryByRole('button', { name: /Go to Explore Map/i })).not.toBeInTheDocument();
  });
});
