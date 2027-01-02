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
  { id: 'temples', label: 'Temples & Religious' }
];

beforeEach(() => {
  window.innerWidth = 1280;
});

test('Destinations page defaults to 2 rows, steps through remaining rows with arrows, and reverts with back controls', () => {
  renderDestinationsPage();

  const totalDesktopRows = Math.ceil(destinations.length / 4);
  const totalDesktopPages = Math.ceil(destinations.length / 8);

  // Header preserves government identity and marks Destinations active on /destinations
  expect(screen.getAllByText(/Government of Andhra Pradesh/i).length).toBeGreaterThan(0);
  const destinationsNavLink = document.querySelector('.header-nav-link.active');
  expect(destinationsNavLink).not.toBeNull();
  expect(destinationsNavLink).toHaveTextContent('Destinations');

  // Desktop (>1100px, 4 cols) starts with strictly 2 rows = 8 cards
  expect(document.querySelectorAll('.destination-menu-card')).toHaveLength(8);
  expect(screen.getByText(`Rows 1–2 of ${totalDesktopRows}`)).toBeInTheDocument();

  const backBtn = screen.getByRole('button', { name: 'Previous two rows' });
  const nextBtn = screen.getByRole('button', { name: 'Next two rows' });
  expect(backBtn).toBeDisabled();
  expect(nextBtn).not.toBeDisabled();

  // Advance to Rows 3-4
  fireEvent.click(nextBtn);
  expect(screen.getByText(`Rows 3–4 of ${totalDesktopRows}`)).toBeInTheDocument();
  expect(document.querySelectorAll('.destination-menu-card')).toHaveLength(8);
  expect(backBtn).not.toBeDisabled();

  // Advance through all remaining pages until end
  for (let page = 2; page < totalDesktopPages; page += 1) {
    fireEvent.click(nextBtn);
  }
  expect(nextBtn).toBeDisabled();
  const lastPageRemainder = destinations.length % 8 || 8;
  expect(document.querySelectorAll('.destination-menu-card')).toHaveLength(lastPageRemainder);

  // Step back 2 rows with Previous arrow
  fireEvent.click(backBtn);
  expect(backBtn).not.toBeDisabled();
  expect(nextBtn).not.toBeDisabled();

  // Revert directly to opening 2 rows
  const revertBtn = screen.getByRole('button', { name: 'Revert to first two rows' });
  fireEvent.click(revertBtn);
  expect(screen.getByText(`Rows 1–2 of ${totalDesktopRows}`)).toBeInTheDocument();
  expect(document.querySelectorAll('.destination-menu-card')).toHaveLength(8);
  expect(backBtn).toBeDisabled();
});

test('Destinations page filters by every category and search query while keeping 2-row cap, and navigates on card click', () => {
  renderDestinationsPage();

  // Test every category filter button returns matching destinations capped at <= 2 rows (8 cards)
  expectedCategories.forEach(({ id, label }) => {
    const button = screen.getByRole('button', { name: label });
    fireEvent.click(button);
    expect(button).toHaveClass('active');
    expect(button).toHaveAttribute('aria-current', 'page');

    const expectedTotal = id === 'all'
      ? destinations.length
      : destinations.filter((item) => item.category === id).length;

    expect(expectedTotal).toBeGreaterThan(0);
    expect(document.querySelector('.destinations-result-pill')).toHaveTextContent(
      `Showing ${expectedTotal} of ${destinations.length} destinations`
    );

    const visibleCards = document.querySelectorAll('.destination-menu-card');
    expect(visibleCards.length).toBe(Math.min(expectedTotal, 8));
  });

  // Reset to All and test Search Bar
  fireEvent.click(screen.getByRole('button', { name: 'All Destinations' }));
  const searchInput = screen.getByPlaceholderText('Search destinations...');
  fireEvent.change(searchInput, { target: { value: 'Papi' } });
  const matchedCards = document.querySelectorAll('.destination-menu-card');
  expect(matchedCards.length).toBeGreaterThan(0);

  // Clear search restores 2-row initial page and marks visible cards
  fireEvent.change(searchInput, { target: { value: '' } });
  const restoredCards = document.querySelectorAll('.destination-menu-card.is-visible');
  expect(restoredCards.length).toBe(8);

  // No-results state and Reset filters action
  fireEvent.change(searchInput, { target: { value: 'zzznomatchzzz' } });
  expect(screen.getByText(/No destinations match your filter or search criteria\./i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
  expect(document.querySelectorAll('.destination-menu-card').length).toBe(8);

  // Verify card navigation and clean photo presentation (no corner pill badges)
  expect(document.querySelectorAll('.destination-card-badge').length).toBe(0);
  const firstCardLink = document.querySelector('.destination-menu-grid .pt-photo-card-link');
  expect(firstCardLink).not.toBeNull();
  const targetHref = firstCardLink.getAttribute('href');
  fireEvent.click(firstCardLink);
  expect(screen.getByTestId('current-path')).toHaveTextContent(targetHref);
});

test('Viewport with 3 columns (1024px) shows strictly 2 rows (6 cards) with next/back stepping', () => {
  window.innerWidth = 1024;
  renderDestinationsPage();

  const totalTabletRows = Math.ceil(destinations.length / 3);
  expect(document.querySelectorAll('.destination-menu-card')).toHaveLength(6);
  expect(screen.getByText(`Rows 1–2 of ${totalTabletRows}`)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Next two rows' }));
  expect(screen.getByText(`Rows 3–4 of ${totalTabletRows}`)).toBeInTheDocument();
  expect(document.querySelectorAll('.destination-menu-card')).toHaveLength(6);

  fireEvent.click(screen.getByRole('button', { name: 'Previous two rows' }));
  expect(screen.getByText(`Rows 1–2 of ${totalTabletRows}`)).toBeInTheDocument();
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

test('Featured Destinations carousel loads all slide images eagerly and uses inert on offscreen slides', () => {
  const { container } = renderDestinationsPage();
  const slides = Array.from(container.querySelectorAll('.destinations-gallery-slide'));

  expect(slides).toHaveLength(9);

  const chavadikotaImg = container.querySelector('.destinations-gallery-slide img[alt="Chavadikota Viewpoint"]');
  const jungleStarImg = container.querySelector('.destinations-gallery-slide img[alt="Jungle Star Nature Camp"]');
  const jalataranginiImg = container.querySelector('.destinations-gallery-slide img[alt="Jalatarangini Waterfalls"]');
  expect(chavadikotaImg).toBeInTheDocument();
  expect(jungleStarImg).toBeInTheDocument();
  expect(jalataranginiImg).toHaveStyle({ objectPosition: 'center 64%' });

  slides.forEach((slide, index) => {
    const img = slide.querySelector('img');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('loading', 'eager');
    expect(img.getAttribute('src')).toBeTruthy();
    expect(slide).not.toHaveAttribute('tabindex', '-1');
    expect(Boolean(slide.inert || slide.hasAttribute('inert'))).toBe(index !== 0);
    expect(slide.classList.contains('is-active')).toBe(index === 0);
  });

  // Verify slide counter updates with Home / End keyboard navigation
  const slider = screen.getByRole('region', { name: /Featured Destinations gallery/i });
  const counter = container.querySelector('.destinations-gallery-counter');
  expect(counter).toHaveTextContent('01 / 09');

  fireEvent.keyDown(slider, { key: 'End' });
  expect(counter).toHaveTextContent('09 / 09');
  expect(slides[8]).toHaveClass('is-active');
  expect(slides[0]).not.toHaveClass('is-active');

  fireEvent.keyDown(slider, { key: 'Home' });
  expect(counter).toHaveTextContent('01 / 09');
  expect(slides[0]).toHaveClass('is-active');
});
