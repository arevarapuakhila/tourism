import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import VideoGalleryPage, { POLAVARAM_VIDEOS } from './VideoGalleryPage';

const renderVideoGallery = () =>
  render(
    <MemoryRouter
      initialEntries={['/video-gallery']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/video-gallery" element={<VideoGalleryPage />} />
      </Routes>
    </MemoryRouter>
  );

describe('Polavaram Video Gallery page', () => {
  test('renders dedicated Polavaram video gallery with accessible theater, captions, eager thumbnails, and equal playlist cards', () => {
    const { container } = renderVideoGallery();

    expect(screen.getByRole('heading', { level: 1, name: /Polavaram Video Gallery/i })).toBeInTheDocument();
    expect(container.querySelectorAll('main')).toHaveLength(0);
    expect(screen.queryByRole('heading', { name: /Photo Gallery/i })).not.toBeInTheDocument();

    // Featured video defaults to local Polavaram Godavari film with controls & captions (no forced autoplay)
    const videoEl = container.querySelector('video.video-theater-player');
    expect(videoEl).toBeInTheDocument();
    expect(videoEl).toHaveAttribute('src', '/godavari.mp4');
    expect(videoEl).toHaveAttribute('controls');
    expect(videoEl).not.toHaveAttribute('autoplay');
    expect(videoEl.querySelector('track[kind="captions"]')).toHaveAttribute('src', '/godavari-captions.vtt');

    // All 6 playlist thumbnails load eagerly without loading="lazy"
    const thumbnails = Array.from(container.querySelectorAll('img.video-card-thumb'));
    expect(thumbnails).toHaveLength(POLAVARAM_VIDEOS.length);
    thumbnails.forEach((img) => {
      expect(img).toHaveAttribute('loading', 'eager');
    });
  });

  test('switches featured theater between local films and YouTube travel guides and filters categories cleanly', () => {
    const { container } = renderVideoGallery();

    // Select Maredumilli Aerial View & Waterfalls (YouTube)
    const maredumilliBtn = screen.getAllByRole('button', { name: /Watch Video/i })[3];
    expect(maredumilliBtn).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('heading', { level: 3, name: 'Polavaram & Pattiseema Corridor Guide' })
        .closest('article')
        .querySelector('button')
    );

    const iframe = screen.getByTitle('Polavaram & Pattiseema Corridor Guide');
    expect(iframe).toHaveAttribute('src', expect.stringContaining('Y_qgOOOb29U'));
    expect(screen.getByRole('link', { name: /Open on YouTube/i })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=Y_qgOOOb29U'
    );

    // Filter by Forests & Waterfalls
    fireEvent.click(screen.getByRole('button', { name: 'Forests & Waterfalls' }));
    expect(container.querySelectorAll('.video-card')).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Maredumilli Aerial View & Waterfalls' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: 'Godavari Gorge & Papikondalu Cruise' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All Videos' }));
    expect(container.querySelectorAll('.video-card')).toHaveLength(6);
  });
});
