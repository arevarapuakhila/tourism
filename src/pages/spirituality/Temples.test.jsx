import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Temples from './Temples';
import DestinationDetailPage from '../destination/DestinationDetailPage';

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

test('Temples page renders 3D showcase carousel, supports navigation, search filtering, and opens real detail pages', () => {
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
  expect(screen.getAllByText('Discover the divine temples that showcase the rich spiritual heritage of Polavaram').length).toBe(2);
  expect(document.querySelector('.sacred-showcase--temples .sacred-showcase__backdrop-img')).toBeInTheDocument();
  expect(getCenterTitle()).toBe('Sri Someswara Swamy Temple, Kotipalli');

  // Next / Previous buttons
  fireEvent.click(screen.getByRole('button', { name: /Next slide/i }));
  expect(getCenterTitle()).toBe('Sri Neelakanteswara Swamy Temple, Rampa');

  fireEvent.click(screen.getByRole('button', { name: /Previous slide/i }));
  expect(getCenterTitle()).toBe('Sri Someswara Swamy Temple, Kotipalli');

  // Keyboard navigation
  fireEvent.keyDown(carousel, { key: 'ArrowRight' });
  expect(getCenterTitle()).toBe('Sri Neelakanteswara Swamy Temple, Rampa');

  // Pagination tab selection
  fireEvent.click(screen.getByRole('tab', { name: /Show Annavaram Satyanarayana Swamy Temple/i }));
  expect(getCenterTitle()).toBe('Annavaram Satyanarayana Swamy Temple');

  // Autoplay Pause / Play toggle
  const autoplayBtn = screen.getByRole('button', { name: /Pause showcase rotation|Play showcase rotation/i });
  const initialLabel = autoplayBtn.getAttribute('aria-label');
  fireEvent.click(autoplayBtn);
  expect(autoplayBtn.getAttribute('aria-label')).not.toBe(initialLabel);

  // All 12 temples in balanced directory grid
  expect(document.querySelectorAll('.spirituality-items-grid .pt-photo-card').length).toBe(12);
  expect(screen.queryByRole('heading', { name: /^Vinayaka Temple$/i })).not.toBeInTheDocument();

  // Search filtering in directory
  const searchInput = screen.getByPlaceholderText('Search temples...');
  fireEvent.change(searchInput, { target: { value: 'Annavaram' } });
  expect(document.querySelectorAll('.spirituality-items-grid .pt-photo-card').length).toBe(1);

  // Empty state and reset
  fireEvent.change(searchInput, { target: { value: 'zzznomatch' } });
  expect(screen.getByText(/No temples match your search query\./i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Show all temples/i }));
  expect(document.querySelectorAll('.spirituality-items-grid .pt-photo-card').length).toBe(12);

  // Clicking center card navigates to /destination-page/55 and renders the temple detail page (not "Destination not found")
  const viewTempleLink = within(carousel).getByRole('link', { name: /View Details for Annavaram Satyanarayana Swamy Temple/i });
  fireEvent.click(viewTempleLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination-page/55');
  expect(screen.queryByText(/Destination not found/i)).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1, name: /Annavaram Satyanarayana Swamy Temple/i })).toBeInTheDocument();
  // Verify Nearby Destinations links do not contain NaN
  const nearbyLinks = Array.from(document.querySelectorAll('.destination-page-nearby-grid a')).map((a) => a.getAttribute('href'));
  expect(nearbyLinks.length).toBeGreaterThan(0);
  nearbyLinks.forEach((href) => expect(href).not.toContain('NaN'));
});
