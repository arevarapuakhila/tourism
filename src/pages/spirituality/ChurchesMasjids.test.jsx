import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Churches from './Churches';
import Masjids from './Masjids';
import DestinationDetailPage from '../destination/DestinationDetailPage';
import {
  churchGalleryPhotos,
  churchItems,
  masjidGalleryPhotos,
  masjidItems,
  templeItems
} from '../../data/spiritualityPlaces';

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

const renderWithRoutes = (initialEntry) => render(
  <HelmetProvider>
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/spirituality/churches" element={<Churches />} />
        <Route path="/spirituality/masjids" element={<Masjids />} />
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

test('Churches page displays Polavaram churches, directory cards, and photo & video galleries', () => {
  renderWithRoutes('/spirituality/churches');

  const carousel = screen.getByRole('region', { name: /Explore Churches Showcase/i });
  const getCenterTitle = () => document.querySelector('.sacred-showcase__card.is-center .sacred-showcase__card-title')?.textContent;

  expect(screen.getByRole('heading', { level: 1, name: 'Explore Churches' })).toBeInTheDocument();
  expect(getCenterTitle()).toBe('Church of Christ, Polavaram');
  expect(churchItems).toHaveLength(6);
  expect(churchItems[5].image).not.toBe(churchGalleryPhotos[5].image);
  expect(document.querySelectorAll('.churches-directory-grid .sacred-place-card').length).toBe(churchItems.length);

  // Removed Rajamahendravaram-only churches
  expect(screen.queryByText(/Gloria Dei/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Bible Mission Cathedral/i)).not.toBeInTheDocument();

  // Photo gallery, YouTube video gallery, and hospitality services present
  expect(screen.getByRole('heading', { name: /Sanctuaries of Peace/i })).toBeInTheDocument();
  expect(churchGalleryPhotos).toHaveLength(6);
  const photoGallery = document.querySelector('.sacred-gallery-section.sacred-theme--churches');
  const visiblePhotos = () => within(photoGallery).getAllByRole('button', { name: /^Open photo:/ });
  expect(visiblePhotos()).toHaveLength(2);
  fireEvent.click(within(photoGallery).getByRole('button', { name: 'Next two photos' }));
  expect(visiblePhotos()).toHaveLength(2);
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Kovvur Lutheran Town Church' })).toBeInTheDocument();
  fireEvent.click(within(photoGallery).getByRole('button', { name: 'Next two photos' }));
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Community Fellowship Church' })).toBeInTheDocument();
  expect(screen.queryByText('Eastern Ghats Morning Mist')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Choral Hymns & Worship Videos/i })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /Stays & Services Near Polavaram Churches/i })).not.toBeInTheDocument();

  // Carousel navigation & detail link
  fireEvent.click(screen.getByRole('button', { name: /Next slide/i }));
  expect(getCenterTitle()).toBe('Grace Prayer Church, Polavaram');

  const activeCardLink = within(carousel).getByRole('link', { name: /View Details for Grace Prayer Church, Polavaram/i });
  fireEvent.click(activeCardLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination-page/church-2');
  expect(screen.getByRole('heading', { level: 1, name: /Grace Prayer Church, Polavaram/i })).toBeInTheDocument();
  expect(document.querySelector('.destination-video-frame iframe')).toHaveAttribute(
    'src',
    expect.stringContaining('/embed/l7drsLyFr2Y')
  );
});

test('Masjids page displays Polavaram masjids, directory cards, and photo & video galleries', () => {
  renderWithRoutes('/spirituality/masjids');

  const carousel = screen.getByRole('region', { name: /Explore Masjids Showcase/i });
  const getCenterTitle = () => document.querySelector('.sacred-showcase__card.is-center .sacred-showcase__card-title')?.textContent;

  expect(screen.getByRole('heading', { level: 1, name: 'Explore Masjids' })).toBeInTheDocument();
  expect(getCenterTitle()).toBe('Polavaram Town Masjid (Masjid Centre)');
  expect(masjidItems).toHaveLength(6);
  expect(masjidItems[5].image).not.toBe(masjidGalleryPhotos[5].image);
  expect(masjidItems[5].image).not.toBe(masjidItems[4].image);
  expect(masjidGalleryPhotos[5].image).not.toBe(masjidGalleryPhotos[4].image);
  expect(document.querySelectorAll('.masjids-directory-grid .sacred-place-card').length).toBe(masjidItems.length);

  // Removed Rajamahendravaram-only masjids
  expect(screen.queryByText(/Royal Mosque/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Dal Galli/i)).not.toBeInTheDocument();

  // Photo gallery, YouTube video gallery, and hospitality services present
  expect(screen.getByRole('heading', { name: /Spaces of Stillness & Prayer/i })).toBeInTheDocument();
  expect(masjidGalleryPhotos).toHaveLength(6);
  const photoGallery = document.querySelector('.sacred-gallery-section.sacred-theme--masjids');
  const visiblePhotos = () => within(photoGallery).getAllByRole('button', { name: /^Open photo:/ });
  expect(visiblePhotos()).toHaveLength(2);
  fireEvent.click(within(photoGallery).getByRole('button', { name: 'Next two photos' }));
  expect(visiblePhotos()).toHaveLength(2);
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Masjid-e-Muhammadiya' })).toBeInTheDocument();
  fireEvent.click(within(photoGallery).getByRole('button', { name: 'Next two photos' }));
  expect(within(photoGallery).getByRole('button', { name: 'Open photo: Masjid Noor' })).toBeInTheDocument();
  expect(screen.queryByText('Godavari Evening Calm')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Islamic Architecture & Heritage Tours/i })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: /Stays & Services Near Polavaram Masjids/i })).not.toBeInTheDocument();

  // Carousel navigation & detail link
  fireEvent.click(screen.getByRole('button', { name: /Next slide/i }));
  expect(getCenterTitle()).toBe('Jamia Masjid Ahlesunnat Wal Jamat, Kovvur');

  const activeCardLink = within(carousel).getByRole('link', { name: /View Details for Jamia Masjid Ahlesunnat Wal Jamat, Kovvur/i });
  fireEvent.click(activeCardLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination-page/masjid-2');
  expect(screen.getByRole('heading', { level: 1, name: /Jamia Masjid Ahlesunnat Wal Jamat, Kovvur/i })).toBeInTheDocument();
  expect(document.querySelector('.destination-video-frame iframe')).toHaveAttribute(
    'src',
    expect.stringContaining('/embed/kdg2FMbXUiY')
  );
});

test('Every Temple, Church, and Masjid item uses a distinct real image', () => {
  [templeItems, churchItems, masjidItems].forEach((group) => {
    const imgs = group.map((item) => item.image);
    expect(new Set(imgs).size).toBe(group.length);
    imgs.forEach((src) => {
      expect(src).toBeTruthy();
      expect(src).not.toContain('churches-background');
      expect(src).not.toContain('masjids-background');
    });
  });
});
