import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DestinationDetailPage from './DestinationDetailPage';
import { getHospitalityServiceById } from '../../data/destinationHospitality';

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

const renderMamidada = () =>
  render(
    <HelmetProvider>
      <MemoryRouter
        initialEntries={['/destination-page/34']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/destination-page/:id" element={<DestinationDetailPage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  );

describe('Mamidada Ramalayam destination page', () => {
  test('renders accurate temple overview, historical timeline, and verified Mamidada video (not Annavaram)', () => {
    renderMamidada();

    expect(screen.getByRole('heading', { level: 1, name: /Mamidada Ramalayam/i })).toBeInTheDocument();
    expect(screen.getByText(/Gollala Mamidada/i, { selector: '.mr-hero-subtitle' })).toBeInTheDocument();
    expect(screen.getByText('1889')).toBeInTheDocument();
    expect(screen.getByText('1956–1958')).toBeInTheDocument();
    expect(screen.queryByText(/chronological history is not available/i)).not.toBeInTheDocument();

    const iframe = screen.getByTitle(/Gollala Mamidada Sri Kodanda Rama Temple — Full History, Darshan & Tour/i);
    expect(iframe).toHaveAttribute('src', expect.stringContaining('kHiU3uz_K98'));
    expect(iframe.getAttribute('src')).not.toContain('dmWs9GBzNFo');

    // Switch to aerial drone video
    fireEvent.click(screen.getByRole('tab', { name: /Aerial Drone View/i }));
    const droneIframe = screen.getByTitle(/Aerial Drone View/i);
    expect(droneIframe).toHaveAttribute('src', expect.stringContaining('L6yK9CsCWwI'));
  });

  test('supports 6-photo gallery navigation, thumbnail selection, and light lightbox', () => {
    renderMamidada();

    const thumbTabs = screen.getAllByRole('tab', { name: /View photo \d+:/i });
    expect(thumbTabs).toHaveLength(6);
    expect(screen.getByText('1 / 6')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next photo/i }));
    expect(screen.getByText('2 / 6')).toBeInTheDocument();

    fireEvent.click(thumbTabs[3]);
    expect(screen.getByText('4 / 6')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Enlarge photo:/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('verifies hospitality entries filter properly and resolve to real detail pages', () => {
    renderMamidada();

    const detailLinks = screen.getAllByRole('link', { name: /View details & map/i });
    expect(detailLinks).toHaveLength(4);
    detailLinks.forEach((link) => {
      const id = link.getAttribute('href').replace('/hospitality/', '');
      expect(getHospitalityServiceById(id)).not.toBeNull();
    });

    fireEvent.click(screen.getByRole('tab', { name: 'Stay' }));
    expect(screen.getAllByRole('link', { name: /View details & map/i })).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Surya Complex Rooms' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Dining' }));
    expect(screen.getAllByRole('link', { name: /View details & map/i })).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'SV Grand Restaurant' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'All stays & dining' }));
    expect(screen.getAllByRole('link', { name: /View details & map/i })).toHaveLength(4);
  });

  test('renders nearby regional temples with valid links', () => {
    const { container } = renderMamidada();
    const nearbyLinks = Array.from(container.querySelectorAll('.destination-page-nearby-grid a')).map((a) =>
      a.getAttribute('href')
    );
    expect(nearbyLinks).toEqual([
      '/destination-page/55',
      '/destination-page/56',
      '/destination-page/59',
      '/destination-page/60'
    ]);
  });
});
