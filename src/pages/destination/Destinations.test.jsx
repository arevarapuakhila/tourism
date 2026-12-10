import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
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

  // Test every category filter button
  expectedCategories.forEach(({ id, label }) => {
    const button = screen.getByRole('button', { name: label });
    fireEvent.click(button);
    expect(button).toHaveClass('active');
    expect(button).toHaveAttribute('aria-current', 'page');

    const expectedCount = id === 'all'
      ? destinations.length
      : destinations.filter((item) => item.category === id).length;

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

  // No-results state
  fireEvent.change(searchInput, { target: { value: 'zzznomatchzzz' } });
  expect(screen.getByText(/No destinations match your filter or search criteria\./i)).toBeInTheDocument();

  // Clear and verify card navigation
  fireEvent.change(searchInput, { target: { value: '' } });
  const firstCardLink = document.querySelector('.destination-menu-grid .pt-photo-card-link');
  expect(firstCardLink).not.toBeNull();
  const targetHref = firstCardLink.getAttribute('href');
  fireEvent.click(firstCardLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent(targetHref);
});
