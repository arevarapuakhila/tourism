import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import ExperiencesPage from './ExperiencesPage';

describe('ExperiencesPage hero video and Responsible Tourism 3D interactivity', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test('renders enhanced banner video with high-res poster, preload auto, and smooth reveal', () => {
    render(
      <MemoryRouter initialEntries={['/experiences']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ExperiencesPage />
      </MemoryRouter>
    );

    const video = screen.getByLabelText(/Polavaram experiences highlight reel/i);
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('preload', 'auto');
    expect(video).toHaveAttribute('poster');
    expect(video.querySelector('source')).toHaveAttribute('src', '/experience.mp4');

    fireEvent.loadedData(video);
    expect(video).toHaveClass('is-loaded');

    expect(
      screen.getByRole('heading', { name: /Unforgettable Experiences/i })
    ).toBeInTheDocument();
  });

  test('animates Responsible Tourism cards from 3D orbit into interactive 3D scroll and grid without altering card routes', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/experiences']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ExperiencesPage />
      </MemoryRouter>
    );

    const orbitGallery = container.querySelector('.rt-orbit-gallery');
    expect(orbitGallery).toBeInTheDocument();
    expect(orbitGallery).toHaveClass('phase-orbit');

    // Original PhotoFeatureCard items and routes stay intact
    const farmVisitLinks = screen.getAllByRole('link', { name: /Farm Visit/i });
    expect(farmVisitLinks[0]).toHaveAttribute('href', '/experience/responsible-tourism/0');

    // Progress rapidly through orbit -> settling -> settled interactive gallery
    act(() => {
      jest.advanceTimersByTime(760);
    });
    expect(orbitGallery).toHaveClass('phase-settling');

    act(() => {
      jest.advanceTimersByTime(550);
    });
    expect(orbitGallery).toHaveClass('phase-gallery');

    // Horizontal 3D navigation controls
    expect(screen.getByText('01 / 07')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Next experience card/i }));
    expect(screen.getByText('02 / 07')).toBeInTheDocument();

    // Switch to settled Gallery Grid view and back to Replay Orbit
    fireEvent.click(screen.getByRole('button', { name: /Gallery Grid/i }));
    expect(container.querySelector('.rt-settled-grid')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Replay 3D orbit transition/i }));
    expect(orbitGallery).toHaveClass('phase-orbit');
  });

  test('attaches non-passive wheel listener to 3D orbit viewport so wheel preventDefault works cleanly', () => {
    const addSpy = jest.spyOn(HTMLElement.prototype, 'addEventListener');
    const { container } = render(
      <MemoryRouter initialEntries={['/experiences']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ExperiencesPage />
      </MemoryRouter>
    );

    expect(addSpy).toHaveBeenCalledWith('wheel', expect.any(Function), { passive: false });

    act(() => {
      jest.advanceTimersByTime(1400);
    });

    const viewport = container.querySelector('.rt-3d-viewport');
    const wheelEvent = new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true });
    act(() => {
      viewport.dispatchEvent(wheelEvent);
    });
    expect(wheelEvent.defaultPrevented).toBe(true);

    addSpy.mockRestore();
  });
});
