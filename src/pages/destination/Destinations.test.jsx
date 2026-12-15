import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import Destinations from './Destinations';
import Header from '../../components/Header';
import { destinations } from '../../data/content';

const CurrentPath = () => {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
};

const renderDestinationsPage = (initialEntry = '/destinations') => render(
  <MemoryRouter
    initialEntries={[initialEntry]}
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <Header />
    <Destinations />
    <Routes>
      <Route path="*" element={<CurrentPath />} />
    </Routes>
  </MemoryRouter>
);

const expectedCategories = [
  { id: 'all', label: 'All Destinations' },
  { id: 'waterfalls', label: 'Waterfalls' },
  { id: 'forests', label: 'Forests & Eco-Tourism' },
  { id: 'hills', label: 'Hill Stations & Viewpoints' },
  { id: 'reservoirs', label: 'Reservoirs & Water Bodies' },
  { id: 'rivers', label: 'River Tourism & Scenic' },
  { id: 'temples', label: 'Temples & Religious' },
  { id: 'tribal', label: 'Tribal Culture & Experiences' },
  { id: 'nature', label: 'Additional Nature Attractions' }
];

test('Destinations page filters by every category and search query, and navigates on card click', () => {
  renderDestinationsPage();

  // Header preserves government identity and marks Destinations active on /destinations
  expect(screen.getAllByText(/Government of Andhra Pradesh/i).length).toBeGreaterThan(0);
  const destinationsNavLink = document.querySelector('.header-nav-link.active');
  expect(destinationsNavLink).not.toBeNull();
  expect(destinationsNavLink).toHaveTextContent('Destinations');

  // Test every category filter button returns real matching destinations
  expectedCategories.forEach(({ id, label }) => {
    const button = screen.getByRole('button', { name: label });
    fireEvent.click(button);
    expect(button).toHaveClass('active');
    expect(button).toHaveAttribute('aria-current', 'page');

    const expectedCount = id === 'all'
      ? destinations.length
      : destinations.filter((item) => item.category === id).length;

    expect(expectedCount).toBeGreaterThan(0);
    const cards = document.querySelectorAll('.destination-menu-card');
    expect(cards.length).toBe(expectedCount);
  });

  // Reset to All and test Search Bar
  fireEvent.click(screen.getByRole('button', { name: 'All Destinations' }));
  const searchInput = screen.getByPlaceholderText('Search destinations...');
  fireEvent.change(searchInput, { target: { value: 'Papi' } });
  const matchedCards = document.querySelectorAll('.destination-menu-card');
  expect(matchedCards.length).toBeGreaterThan(0);

  // Clear search restores full list and marks cards visible
  fireEvent.change(searchInput, { target: { value: '' } });
  const restoredCards = document.querySelectorAll('.destination-menu-card.is-visible');
  expect(restoredCards.length).toBe(destinations.length);

  // No-results state and Reset filters action
  fireEvent.change(searchInput, { target: { value: 'zzznomatchzzz' } });
  expect(screen.getByText(/No destinations match your filter or search criteria\./i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
  expect(document.querySelectorAll('.destination-menu-card').length).toBe(destinations.length);

  // Verify card navigation and clean photo presentation (no corner pill badges)
  expect(document.querySelectorAll('.destination-card-badge').length).toBe(0);
  const firstCardLink = document.querySelector('.destination-menu-grid .pt-photo-card-link');
  expect(firstCardLink).not.toBeNull();
  const targetHref = firstCardLink.getAttribute('href');
  fireEvent.click(firstCardLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent(targetHref);
});

test('Featured Destinations PhotoGallery slider supports arrows, keyboard, dots, autoplay toggle, and destination navigation', () => {
  renderDestinationsPage();

  const slider = screen.getByRole('region', { name: /Featured Destinations gallery/i });
  const getActiveSlideTitle = () => document.querySelector('.destinations-gallery-slide[aria-hidden="false"] h2')?.textContent;

  expect(getActiveSlideTitle()).toBe('Papi Hills (Papikondalu)');

  // Next arrow advances to the second featured destination
  fireEvent.click(screen.getByRole('button', { name: /Next destination/i }));
  expect(getActiveSlideTitle()).toBe('Amruthadhara Waterfalls');

  // Previous arrow goes back
  fireEvent.click(screen.getByRole('button', { name: /Previous destination/i }));
  expect(getActiveSlideTitle()).toBe('Papi Hills (Papikondalu)');

  // Keyboard navigation
  fireEvent.keyDown(slider, { key: 'ArrowRight' });
  expect(getActiveSlideTitle()).toBe('Amruthadhara Waterfalls');
  fireEvent.keyDown(slider, { key: 'ArrowLeft' });
  expect(getActiveSlideTitle()).toBe('Papi Hills (Papikondalu)');

  // Indicator dot selection
  fireEvent.click(screen.getByRole('button', { name: /Show Gudisa Hill Station/i }));
  expect(getActiveSlideTitle()).toBe('Gudisa Hill Station');

  // Pause / Play slides toggle
  const autoplayBtn = screen.getByRole('button', { name: /Pause slides|Play slides/i });
  const initialPressed = autoplayBtn.getAttribute('aria-pressed');
  fireEvent.click(autoplayBtn);
  expect(autoplayBtn.getAttribute('aria-pressed')).not.toBe(initialPressed);

  // Clicking the active slide link navigates to /destination-page/gudisa-hill-station
  const activeSlideLink = within(slider).getByRole('link', { name: /Gudisa Hill Station/i });
  expect(activeSlideLink).toHaveAttribute('href', '/destination-page/gudisa-hill-station');
  fireEvent.click(activeSlideLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination-page/gudisa-hill-station');
});

test('renders interactive left-to-right butterfly animation layer on Featured Destinations banner', () => {
  renderDestinationsPage();

  const butterflyLayer = document.querySelector('.banner-butterflies-layer--carousel');
  expect(butterflyLayer).toBeInTheDocument();
  const flights = butterflyLayer.querySelectorAll('.banner-butterfly-flight');
  expect(flights).toHaveLength(3);

  fireEvent.click(flights[0]);
  expect(flights[0]).toHaveClass('is-boosted');
});
