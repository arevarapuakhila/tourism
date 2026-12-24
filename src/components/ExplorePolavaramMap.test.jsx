import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import ExplorePolavaramMap from './ExplorePolavaramMap';
import { exploreMap, homeSectionNavigation } from '../data/content';

const mockFlyTo = jest.fn();
const mockSetView = jest.fn();
const mockFitBounds = jest.fn();
const mockScrollDisable = jest.fn();
const mockScrollEnable = jest.fn();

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
      disable: (...args) => mockScrollDisable(...args),
      enable: (...args) => mockScrollEnable(...args),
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

const CurrentPath = () => {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
};

const renderMap = () =>
  render(
    <MemoryRouter
      initialEntries={['/']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <ExplorePolavaramMap />
      <Routes>
        <Route path="*" element={<CurrentPath />} />
      </Routes>
    </MemoryRouter>
  );

describe('ExplorePolavaramMap', () => {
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

  test('exploreMap data and homeSectionNavigation are properly configured', () => {
    expect(exploreMap.places.length).toBeGreaterThan(0);
    exploreMap.places.forEach((place) => {
      expect(typeof place.id).toBe('string');
      expect(typeof place.name).toBe('string');
      expect(Number.isFinite(place.lat)).toBe(true);
      expect(Number.isFinite(place.lng)).toBe(true);
      expect(place.href).toBe(`/destination-page/${place.id}`);
    });
    expect(homeSectionNavigation.some((item) => item.id === 'home-explore-map')).toBe(false);
  });

  test('renders initial destination list, map markers, and navigates via client-side Link', async () => {
    const { container } = renderMap();

    await waitFor(() => {
      expect(screen.getByTestId('leaflet-geojson')).toBeInTheDocument();
    });

    expect(screen.getByText(`${exploreMap.places.length} places found`)).toBeInTheDocument();
    expect(screen.getAllByTestId('leaflet-marker')).toHaveLength(exploreMap.places.length);

    const card = container.querySelector('.explore-map-card');
    expect(within(card).getByRole('heading', { name: exploreMap.places[0].name })).toBeInTheDocument();

    const exploreLink = within(card).getByRole('link', { name: exploreMap.exploreLabel });
    expect(exploreLink).toHaveAttribute('href', exploreMap.places[0].href);

    fireEvent.click(exploreLink);
    expect(screen.getByTestId('current-path')).toHaveTextContent(exploreMap.places[0].href);
  });

  test('filters results and map markers by category and search query, with reset', async () => {
    renderMap();
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());

    fireEvent.click(screen.getByRole('button', { name: 'waterfalls' }));
    const waterfallCount = exploreMap.places.filter((p) => p.category === 'waterfalls').length;
    expect(screen.getByText(`${waterfallCount} places found`)).toBeInTheDocument();
    expect(screen.getAllByTestId('leaflet-marker')).toHaveLength(waterfallCount);

    const searchInput = screen.getByPlaceholderText('Search destinations');
    fireEvent.change(searchInput, { target: { value: 'zzznomatch' } });
    expect(screen.getByText('0 places found')).toBeInTheDocument();
    expect(screen.getByText('No destinations found')).toBeInTheDocument();
    expect(screen.queryAllByTestId('leaflet-marker')).toHaveLength(0);

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(`${exploreMap.places.length} places found`)).toBeInTheDocument();
    expect(screen.getAllByTestId('leaflet-marker')).toHaveLength(exploreMap.places.length);
  });

  test('updates selected card and flies map when selecting a marker or result button', async () => {
    const { container } = renderMap();
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());

    const secondPlace = exploreMap.places[1];
    fireEvent.click(screen.getByRole('button', { name: `Marker: ${secondPlace.name}` }));

    const card = container.querySelector('.explore-map-card');
    expect(within(card).getByRole('heading', { name: secondPlace.name })).toBeInTheDocument();
    expect(mockFlyTo).toHaveBeenCalledWith([secondPlace.lat, secondPlace.lng], 12, { duration: 0.8 });
  });

  test('shows non-crashing error note if district boundary fails to load', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('Network error'));
    renderMap();

    await waitFor(() => {
      expect(screen.getByText('District boundary could not be loaded.')).toBeInTheDocument();
    });
  });
});
