import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import Spirituality from './Spirituality';

describe('Spirituality journey page', () => {
  test('renders blended mandala backdrop section, auto-playing banner video with poster, pause control, and sacred path links', () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Spirituality />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByText(/Spiritual Journey/i)).toBeInTheDocument();
    expect(container.querySelector('h6')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Discover the Divine/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Choose Your Path/i })).toBeInTheDocument();

    const video = container.querySelector('video.spirituality-hero-video');
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute('poster');
    expect(video).toHaveAttribute('preload', 'auto');
    expect(video).toHaveAttribute('aria-hidden', 'true');
    expect(video.defaultMuted).toBe(true);
    expect(video.muted).toBe(true);
    expect(video.querySelector('source')).toHaveAttribute('src', '/spirit.mp4');

    fireEvent.playing(video);
    expect(video).toHaveClass('is-ready');

    const pauseBtn = screen.getByRole('button', { name: /Pause background video/i });
    expect(pauseBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(pauseBtn);
    expect(screen.getByRole('button', { name: /Play background video/i })).toHaveAttribute('aria-pressed', 'true');

    const section = container.querySelector('.spirituality-categories-section');
    expect(section).toBeInTheDocument();
    expect(section.style.backgroundImage).toBeTruthy();

    expect(screen.getByRole('link', { name: /Temples/i })).toHaveAttribute('href', '/spirituality/temples');
    expect(screen.getByRole('link', { name: /Churches/i })).toHaveAttribute('href', '/spirituality/churches');
    expect(screen.getByRole('link', { name: /Masjids/i })).toHaveAttribute('href', '/spirituality/masjids');
  });
});
