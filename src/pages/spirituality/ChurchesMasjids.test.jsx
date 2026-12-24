import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Churches from './Churches';
import Masjids from './Masjids';
import DestinationDetailPage from '../destination/DestinationDetailPage';
import { churchItems, masjidItems } from '../../data/spiritualityPlaces';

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

test('Churches page displays only the interactive 3D carousel and navigates to church detail pages', () => {
  renderWithRoutes('/spirituality/churches');

  const carousel = screen.getByRole('region', { name: /Explore Churches/i });
  const getCenterTitle = () => document.querySelector('.sacred-showcase__card.is-center .sacred-showcase__card-title')?.textContent;

  expect(screen.getByRole('heading', { level: 1, name: 'Explore Churches' })).toBeInTheDocument();
  expect(screen.getByText('Discover the beautiful churches that showcase the rich Christian heritage of Polavaram')).toBeInTheDocument();
  expect(document.querySelector('.sacred-showcase__backdrop-img')).toHaveAttribute(
    'src',
    expect.stringContaining('churches-background')
  );
  expect(document.querySelectorAll('.pt-photo-card').length).toBe(0);

  expect(getCenterTitle()).toBe('Gloria Dei Parish Lutheran Church');

  fireEvent.click(screen.getByRole('button', { name: /Next slide/i }));
  expect(getCenterTitle()).toBe("St. Paul's Lutheran Church");

  fireEvent.keyDown(carousel, { key: 'ArrowLeft' });
  expect(getCenterTitle()).toBe('Gloria Dei Parish Lutheran Church');

  fireEvent.click(screen.getByRole('tab', { name: /Show Bible Mission Cathedral/i }));
  expect(getCenterTitle()).toBe('Bible Mission Cathedral');

  const activeCardLink = within(carousel).getByRole('link', { name: /View Details for Bible Mission Cathedral/i });
  fireEvent.click(activeCardLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination-page/church-3');
  expect(screen.queryByText(/Destination not found/i)).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1, name: /Bible Mission Cathedral/i })).toBeInTheDocument();
});

test('Masjids page displays only the interactive 3D carousel and navigates to masjid detail pages', () => {
  renderWithRoutes('/spirituality/masjids');

  const carousel = screen.getByRole('region', { name: /Explore Masjids/i });
  const getCenterTitle = () => document.querySelector('.sacred-showcase__card.is-center .sacred-showcase__card-title')?.textContent;

  expect(screen.getByRole('heading', { level: 1, name: 'Explore Masjids' })).toBeInTheDocument();
  expect(screen.getByText('Discover the peaceful mosques that reflect the rich Islamic heritage of Polavaram')).toBeInTheDocument();
  expect(document.querySelector('.sacred-showcase__backdrop-img')).toHaveAttribute(
    'src',
    expect.stringContaining('masjids-background')
  );
  expect(document.querySelectorAll('.pt-photo-card').length).toBe(0);

  expect(getCenterTitle()).toBe('Royal Mosque (Pedda Masjid)');

  fireEvent.click(screen.getByRole('button', { name: /Next slide/i }));
  expect(getCenterTitle()).toBe('Ghazi Syed Ababakarsha Masjid');

  fireEvent.keyDown(carousel, { key: 'ArrowLeft' });
  expect(getCenterTitle()).toBe('Royal Mosque (Pedda Masjid)');

  fireEvent.click(screen.getByRole('tab', { name: /Show Noor Masjid/i }));
  expect(getCenterTitle()).toBe('Noor Masjid');

  const activeCardLink = within(carousel).getByRole('link', { name: /View Details for Noor Masjid/i });
  fireEvent.click(activeCardLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination-page/masjid-4');
  expect(screen.queryByText(/Destination not found/i)).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1, name: /Noor Masjid/i })).toBeInTheDocument();
});

test('Every Church and Masjid item uses a distinct real photograph instead of backdrop or mismatched images', () => {
  const churchImages = churchItems.map((item) => item.image);
  expect(new Set(churchImages).size).toBe(churchItems.length);
  churchImages.forEach((src) => {
    expect(src).toBeTruthy();
    expect(src).not.toContain('churches-background');
  });

  const masjidImages = masjidItems.map((item) => item.image);
  expect(new Set(masjidImages).size).toBe(masjidItems.length);
  masjidImages.forEach((src) => {
    expect(src).toBeTruthy();
    expect(src).not.toContain('masjids-background');
    expect(src).not.toContain('saraswati-ghat');
  });
});
