import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PolavaramMap from './PolavaramMap';
import { exploreMap } from '../../data/content';

const mockFlyTo = jest.fn();
const mockSetView = jest.fn();
const mockFitBounds = jest.fn();

jest.mock('leaflet', () => ({
  divIcon: (opts) => opts,
  geoJSON: () => ({
    getBounds: () => ({ isValid: () => true }),
  }),
}));

jest.mock('react-leaflet', () => {
  const mockContainer = {
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  };
  const mockMapInstance = {
    flyTo: (...args) => mockFlyTo(...args),
    setView: (...args) => mockSetView(...args),
    fitBounds: (...args) => mockFitBounds(...args),
    scrollWheelZoom: {
      disable: jest.fn(),
      enable: jest.fn(),
    },
    getContainer: () => mockContainer,
  };

  return {
    MapContainer: ({ children, ...props }) => (
      <div data-testid="leaflet-map" aria-label={props['aria-label']}>
        {children}
      </div>
    ),
    TileLayer: () => <div data-testid="leaflet-tile-layer" />,
    GeoJSON: () => <div data-testid="leaflet-geojson" />,
    Marker: ({ title, eventHandlers }) => (
      <button
        type="button"
        data-testid="leaflet-marker"
        aria-label={`Marker: ${title}`}
        onClick={() => eventHandlers?.click?.()}
      >
        {title}
      </button>
    ),
    useMap: () => mockMapInstance,
  };
});

const renderPolavaramMap = () =>
  render(
    <HelmetProvider>
      <MemoryRouter
        initialEntries={['/polavaram-map']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/polavaram-map" element={<PolavaramMap />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>
  );

describe('PolavaramMap page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ type: 'FeatureCollection', features: [] }),
    });
  });

  afterEach(() => {
    delete global.fetch;
  });

  test('renders the Home interactive Leaflet map with boundary, search, filters, and markers', async () => {
    const { container } = renderPolavaramMap();

    expect(screen.getByRole('heading', { level: 1, name: 'Polavaram Map' })).toBeInTheDocument();
    expect(screen.getByText(`${exploreMap.places.length} Places`)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId('leaflet-map')).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByTestId('leaflet-geojson')).toBeInTheDocument();
    });

    expect(container.querySelector('.explore-map-section')).toBeInTheDocument();
    expect(screen.getAllByTestId('leaflet-marker')).toHaveLength(exploreMap.places.length);
    expect(screen.getByPlaceholderText('Search destinations')).toBeInTheDocument();
    expect(screen.getByText(`${exploreMap.places.length} places found`)).toBeInTheDocument();

    // Verify interactive filtering & marker selection work identically to Home
    fireEvent.click(screen.getByRole('button', { name: 'waterfalls' }));
    const waterfallCount = exploreMap.places.filter((p) => p.category === 'waterfalls').length;
    expect(screen.getByText(`${waterfallCount} places found`)).toBeInTheDocument();
    expect(screen.getAllByTestId('leaflet-marker')).toHaveLength(waterfallCount);

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    const secondPlace = exploreMap.places[1];
    fireEvent.click(screen.getByRole('button', { name: `Marker: ${secondPlace.name}` }));
    const card = container.querySelector('.explore-map-card');
    expect(within(card).getByRole('heading', { name: secondPlace.name })).toBeInTheDocument();
    expect(mockFlyTo).toHaveBeenCalledWith([secondPlace.lat, secondPlace.lng], 12, { duration: 0.8 });
  });

  test('renders breadcrumb, quick planning links, and Back to Plan Trip button', async () => {
    renderPolavaramMap();
    await waitFor(() => expect(screen.getByTestId('leaflet-map')).toBeInTheDocument());

    expect(screen.getByRole('link', { name: /How to Reach/i })).toHaveAttribute('href', '/how-to-reach');
    expect(screen.getByRole('link', { name: /Plan My Trip/i })).toHaveAttribute('href', '/plan-trip');
    expect(screen.getByRole('link', { name: /Living Facilities/i })).toHaveAttribute('href', '/living-facilities');
    expect(screen.getByRole('link', { name: /Back to Plan Trip/i })).toHaveAttribute('href', '/plan-trip');
  });
});
