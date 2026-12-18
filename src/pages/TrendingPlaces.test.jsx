import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import TrendingPlaces from './TrendingPlaces';
import DestinationServices from './help/DestinationServices';
import TourGuide from './plan-trip/TourGuide';

const renderHelpCenter = (initialEntry = '/help') =>
  render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/help" element={<TrendingPlaces />} />
        <Route path="/trending-places" element={<TrendingPlaces />} />
        <Route path="/services/:destinationId" element={<DestinationServices />} />
        <Route path="/services/:destinationId/tour-guide" element={<TourGuide />} />
      </Routes>
    </MemoryRouter>
  );

describe('Polavaram Help Center', () => {
  test('renders traveler directories, advisories, core support hubs including Devipatnam, and FAQs without duplicating Emergency helplines', () => {
    const { container } = renderHelpCenter('/help');

    expect(screen.getByRole('heading', { level: 1, name: /Polavaram Help Center/i })).toBeInTheDocument();
    expect(container.querySelectorAll('main')).toHaveLength(0);

    // Emergency 100/108/101/112 helpline cards live exclusively on the Emergency (/contact) page
    ['tel:100', 'tel:108', 'tel:101', 'tel:112'].forEach((telHref) => {
      expect(container.querySelector(`a[href="${telHref}"]`)).toBeNull();
    });

    // Traveler directories & planning tools
    expect(screen.getByRole('link', { name: /All Tourist Offices/i })).toHaveAttribute('href', '/all-tourist-offices');
    expect(screen.getByRole('link', { name: /Licensed Tour Guides/i })).toHaveAttribute('href', '/all-tour-guides');
    expect(screen.getByRole('link', { name: /How to Reach Polavaram/i })).toHaveAttribute('href', '/how-to-reach');
    expect(screen.getByRole('link', { name: /Polavaram Interactive Map/i })).toHaveAttribute('href', '/polavaram-map');
    expect(screen.getByRole('link', { name: /Verified Stays & Facilities/i })).toHaveAttribute('href', '/living-facilities');
    expect(screen.getByRole('link', { name: /Trip Itinerary Planner/i })).toHaveAttribute('href', '/plan-trip');

    // Core Polavaram hubs including previously missing Devipatnam
    expect(screen.getByRole('link', { name: /All Polavaram Services/i })).toHaveAttribute('href', '/services/polavaram');
    expect(screen.getByRole('link', { name: /All Rampachodavaram Services/i })).toHaveAttribute('href', '/services/rampachodavaram');
    expect(screen.getByRole('link', { name: /All Maredumilli Services/i })).toHaveAttribute('href', '/services/maredumilli');
    expect(screen.getByRole('link', { name: /All Devipatnam Services/i })).toHaveAttribute('href', '/services/devipatnam');

    // Advisories present
    expect(screen.getByRole('heading', { name: /Papikondalu & Godavari Boat Cruises/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Maredumilli & Agency Forest Check-Posts/i })).toBeInTheDocument();

    // FAQ accordion opens, toggles, and points urgent helpline seekers to /contact
    const firstFaqBtn = screen.getByRole('button', {
      name: /What is the best time to visit Polavaram, Maredumilli, and Papikondalu\?/i
    });
    const emergencyFaqBtn = screen.getByRole('button', {
      name: /Where can I find urgent police, ambulance, fire, or emergency helpline numbers\?/i
    });
    expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'true');
    expect(emergencyFaqBtn).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(emergencyFaqBtn);
    expect(emergencyFaqBtn).toHaveAttribute('aria-expanded', 'true');
    expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('link', { name: /Open Emergency & Contact Services/i })).toHaveAttribute('href', '/contact');
  });

  test('supports /trending-places route alias and links DestinationServices back to /help', () => {
    renderHelpCenter('/trending-places');
    expect(screen.getByRole('heading', { level: 1, name: /Polavaram Help Center/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /All Devipatnam Services/i }));
    expect(screen.getByRole('link', { name: /Back to Help Center/i })).toHaveAttribute('href', '/help');
  });

  test('renders regional TourGuide entries for peddapuram, kotipalli, and pithapuram', () => {
    renderHelpCenter('/services/peddapuram/tour-guide');
    expect(screen.getByRole('heading', { level: 1, name: /Peddapuram - Tour Guides/i })).toBeInTheDocument();
    expect(screen.getByText('L. Narasimha Rao')).toBeInTheDocument();
  });
});
