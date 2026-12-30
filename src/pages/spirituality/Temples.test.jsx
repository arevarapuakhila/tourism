import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Temples from './Temples';
import DestinationDetailPage from '../destination/DestinationDetailPage';
import { templeGalleryPhotos, templeItems, templeVideos } from '../../data/spiritualityPlaces';

jest.mock('leaflet', () => ({
  divIcon: (opts) => opts,
}));

jest.mock('react-leaflet', () => {
  const container = { addEventListener: jest.fn(), removeEventListener: jest.fn() };
  return {
    MapContainer: ({ children, ...props }) => <div data-testid="leaflet-location-map" aria-label={props['aria-label']}>{children}</div>,
    TileLayer: () => null,
    Marker: ({ title }) => <div data-testid="leaflet-location-marker">{title}</div>,
    useMap: () => ({
      setView: jest.fn(),
      scrollWheelZoom: { disable: jest.fn(), enable: jest.fn() },
      getContainer: () => container,
    }),
  };
});

const CurrentPath = () => {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
};

test('Temples page displays Polavaram-only shrines, photo and video galleries, and detail navigation', () => {
  render(
    <HelmetProvider>
      <MemoryRouter
        initialEntries={['/spirituality/temples']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/spirituality/temples" element={<Temples />} />
          <Route
            path="/destination-page/:id"
            element={(
              <>
                <CurrentPath />
                <DestinationDetailPage />
              </>
            )}
          />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  );

  const carousel = screen.getByRole('region', { name: /Explore Temples Showcase/i });
  const getCenterTitle = () => document.querySelector('.sacred-showcase__card.is-center .sacred-showcase__card-title')?.textContent;

  expect(screen.getAllByText('Explore Temples').length).toBe(2);
  expect(getCenterTitle()).toBe('Sri Veerabhadra Swamy Temple, Pattiseema');

  // Distant temples removed
  expect(screen.queryByText(/Annavaram/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Draksharamam/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/ISKCON/i)).not.toBeInTheDocument();

  // Carousel navigation
  fireEvent.click(screen.getByRole('button', { name: /Next slide/i }));
  expect(getCenterTitle()).toBe('Sri Neelakanteswara Swamy Temple, Rampa');

  fireEvent.click(screen.getByRole('button', { name: /Previous slide/i }));
  expect(getCenterTitle()).toBe('Sri Veerabhadra Swamy Temple, Pattiseema');

  fireEvent.keyDown(carousel, { key: 'ArrowRight' });
  expect(getCenterTitle()).toBe('Sri Neelakanteswara Swamy Temple, Rampa');

  // Directory cards + search
  const directoryCards = () => document.querySelectorAll('.temples-directory-grid .sacred-place-card');
  expect(directoryCards().length).toBe(templeItems.length);

  const searchInput = screen.getByPlaceholderText('Search Polavaram temples...');
  fireEvent.change(searchInput, { target: { value: 'Pattiseema' } });
  expect(directoryCards().length).toBe(2);

  fireEvent.change(searchInput, { target: { value: 'zzznomatch' } });
  expect(screen.getByText(/No temples match your search query\./i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Show all temples/i }));
  expect(directoryCards().length).toBe(templeItems.length);

  // Photo gallery, video gallery, and hospitality sections present
  expect(screen.getByRole('heading', { name: /Moments of Devotion in Polavaram/i })).toBeInTheDocument();
  expect(templeGalleryPhotos).toHaveLength(6);
  expect(screen.queryByText('Rampa Waterfalls & Shiva Shrine Trail')).not.toBeInTheDocument();
  expect(screen.queryByText('Papi Hills Godavari Backdrop')).not.toBeInTheDocument();
  expect(screen.getAllByText('Sri Varahi Devi & Local Shrines, Polavaram').length).toBeGreaterThan(0);
  const photoGallery = document.querySelector('.sacred-gallery-section.sacred-theme--temples');
  const visiblePhotos = () => within(photoGallery).getAllByRole('button', { name: /^Open photo:/ });
  expect(visiblePhotos()).toHaveLength(2);
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Devakuta Parvatham Island, Pattiseema' })).toBeInTheDocument();
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Gandi Pochamma Riverfront Ghat' })).toBeInTheDocument();
  fireEvent.click(within(photoGallery).getByRole('button', { name: 'Next two photos' }));
  expect(visiblePhotos()).toHaveLength(2);
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Bhavanarayana Swamy Courtyard' })).toBeInTheDocument();
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Maredumilli Forest Rama Shrine' })).toBeInTheDocument();
  fireEvent.click(within(photoGallery).getByRole('button', { name: 'Next two photos' }));
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Sri Varahi Devi & Local Shrines, Polavaram' })).toBeInTheDocument();
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Rampa Shrine & Waterfall Circuit' })).toBeInTheDocument();
  fireEvent.click(within(photoGallery).getByRole('button', { name: 'Previous two photos' }));
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Bhavanarayana Swamy Courtyard' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Sacred Temple Tours/i })).toBeInTheDocument();
  const templePlayer = screen.getByTitle(templeVideos[0].title);
  expect(templePlayer).toHaveAttribute('src', expect.stringContaining(`/embed/${templeVideos[0].youtubeId}`));
  expect(templePlayer).toHaveAttribute('loading', 'eager');
  expect(templeVideos.map((video) => video.youtubeId)).not.toContain('weSLl1UAJoY');
  fireEvent.click(document.querySelectorAll('.sacred-theme--temples .sacred-video-item')[1]);
  expect(screen.getByTitle(templeVideos[1].title)).toHaveAttribute(
    'src',
    expect.stringContaining(`/embed/${templeVideos[1].youtubeId}`)
  );
  expect(screen.queryByRole('heading', { name: /Stays & Services Near Polavaram Temples/i })).not.toBeInTheDocument();

  // Navigating to detail page works
  const viewLink = within(carousel).getByRole('link', { name: /View Details for Sri Neelakanteswara Swamy Temple, Rampa/i });
  fireEvent.click(viewLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination-page/32');
  expect(screen.getByRole('heading', { level: 1, name: /Sri Neelakanteswara Swamy Temple, Rampa/i })).toBeInTheDocument();
  expect(document.querySelector('.destination-video-frame iframe')).toHaveAttribute(
    'src',
    expect.stringContaining(`/embed/${templeVideos[0].youtubeId}`)
  );
});
