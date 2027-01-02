import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import LocationMapEmbed from './LocationMapEmbed';

const mockSetView = jest.fn();
const mockScrollDisable = jest.fn();
const mockScrollEnable = jest.fn();

jest.mock('leaflet', () => ({
  divIcon: (opts) => opts,
}));

jest.mock('react-leaflet', () => {
  const container = {
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  };
  return {
    MapContainer: ({ children, ...props }) => (
      <div data-testid="leaflet-location-map" aria-label={props['aria-label']}>
        {children}
      </div>
    ),
    TileLayer: () => <div data-testid="leaflet-tile-layer" />,
    Marker: ({ title }) => <div data-testid="leaflet-location-marker">{title}</div>,
    useMap: () => ({
      setView: (...args) => mockSetView(...args),
      scrollWheelZoom: { disable: mockScrollDisable, enable: mockScrollEnable },
      getContainer: () => container,
    }),
  };
});

describe('LocationMapEmbed', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders interactive Leaflet map with Google Maps link when coordinates are provided', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LocationMapEmbed
          lat={17.4}
          lng={81.8}
          title="Rampa Waterfalls"
          location="Rampachodavaram"
        />
      </MemoryRouter>
    );

    expect(screen.getByTestId('leaflet-location-map')).toHaveAttribute('aria-label', 'Map of Rampa Waterfalls');
    expect(screen.getByTestId('leaflet-location-marker')).toHaveTextContent('Rampa Waterfalls');
    expect(mockSetView).toHaveBeenCalledWith([17.4, 81.8], 13, { animate: false });

    const link = screen.getByRole('link', { name: /Open Rampa Waterfalls in Google Maps/i });
    expect(link).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=17.4,81.8');
  });

  test('renders clean light location card without iframe when coordinates are missing', () => {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LocationMapEmbed
          title="Kuchipudi Dance"
          location="Rajahmundry, Polavaram"
          query="Kuchipudi Dance, Rajahmundry, Polavaram, Andhra Pradesh"
        />
      </MemoryRouter>
    );

    expect(container.querySelector('iframe')).not.toBeInTheDocument();
    expect(screen.queryByTestId('leaflet-location-map')).not.toBeInTheDocument();
    expect(screen.getByText('Kuchipudi Dance')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open in Google Maps/i })).toHaveAttribute(
      'href',
      expect.stringContaining('Kuchipudi%20Dance')
    );
    expect(screen.getByRole('link', { name: /District Map/i })).toHaveAttribute('href', '/polavaram-map');
  });
});
