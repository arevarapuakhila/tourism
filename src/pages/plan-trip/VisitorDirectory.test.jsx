import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AllTourGuides from './AllTourGuides';
import TourGuide from './TourGuide';
import AllTouristOffices from './AllTouristOffices';
import TouristOffice from './TouristOffice';
import { POLAVARAM_DIRECTORY_HUBS, getVisitorHubById } from '../../data/visitorDirectory';

const renderDirectoryRoute = (initialEntry) =>
  render(
    <MemoryRouter
      initialEntries={[initialEntry]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/all-tour-guides" element={<AllTourGuides />} />
        <Route path="/all-tourist-offices" element={<AllTouristOffices />} />
        <Route path="/services/:destinationId/tour-guide" element={<TourGuide />} />
        <Route path="/services/:destinationId/tourist-office" element={<TouristOffice />} />
      </Routes>
    </MemoryRouter>
  );

describe('Polavaram Tour Guides & Tourist Offices directories', () => {
  test('AllTourGuides renders strictly Polavaram destinations with uniform View Guides buttons and excludes non-Polavaram towns', () => {
    const { container } = renderDirectoryRoute('/all-tour-guides');

    expect(screen.getByRole('heading', { level: 1, name: /Polavaram Licensed Tour Guides/i })).toBeInTheDocument();
    expect(container.querySelectorAll('main')).toHaveLength(0);
    expect(container.querySelector('.service-directory-grid')).toBeInTheDocument();

    // Strictly 8 Polavaram destinations (2 equal rows of 4 cards)
    const guideLinks = screen.getAllByRole('link', { name: /View Guides for /i });
    expect(guideLinks).toHaveLength(POLAVARAM_DIRECTORY_HUBS.length);
    expect(guideLinks).toHaveLength(8);

    const guideBtns = Array.from(container.querySelectorAll('.service-card-btn'));
    expect(guideBtns).toHaveLength(8);
    guideBtns.forEach((btn) => {
      expect(btn.textContent).toMatch(/^View Guides for /);
    });

    // Non-Polavaram cities like Kakinada / Kotipalli / Amalapuram / Pithapuram are excluded
    ['Kakinada', 'Kotipalli', 'Amalapuram', 'Pithapuram', 'Peddapuram', 'Kadiyam'].forEach((city) => {
      expect(screen.queryByRole('heading', { name: city })).not.toBeInTheDocument();
    });

    // Polavaram zone filtering works cleanly
    fireEvent.click(screen.getByRole('button', { name: 'River & Gorge Belt' }));
    expect(screen.getByRole('link', { name: /View Guides for Polavaram/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Guides for Pochavaram/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /View Guides for Maredumilli/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Forests & Waterfalls' }));
    expect(screen.getByRole('link', { name: /View Guides for Gudisa Hilltop/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Guides for Addateegala/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /View Guides for Pochavaram/i })).not.toBeInTheDocument();

    // Open Pochavaram guide detail page
    fireEvent.click(screen.getByRole('button', { name: 'All Polavaram Places' }));
    fireEvent.click(screen.getByRole('link', { name: /View Guides for Pochavaram/i }));
    expect(screen.getByRole('heading', { level: 1, name: /Pochavaram - Tour Guides/i })).toBeInTheDocument();
    expect(screen.getByText('N. Suryanarayana')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Call Guide Desk/i })[0]).toHaveAttribute('href', 'tel:+918864246105');
  });

  test('AllTouristOffices renders strictly the 8 Polavaram desks with uniform cards and clickable contact details', () => {
    const { container } = renderDirectoryRoute('/all-tourist-offices');

    expect(screen.getByRole('heading', { level: 1, name: /Polavaram Tourist Information Centers/i })).toBeInTheDocument();
    expect(container.querySelectorAll('main')).toHaveLength(0);
    expect(container.querySelector('.service-directory-grid')).toBeInTheDocument();

    const officeLinks = screen.getAllByRole('link', { name: /View Office for /i });
    expect(officeLinks).toHaveLength(8);
    ['Kakinada', 'Kotipalli', 'Amalapuram', 'Pithapuram'].forEach((city) => {
      expect(screen.queryByRole('heading', { name: city })).not.toBeInTheDocument();
    });

    // Legacy regional subroutes remain resolvable cleanly
    expect(getVisitorHubById('peddapuram')).not.toBeNull();

    // Open Gudisa Hilltop office details and verify clickable tel/mailto + support scope
    fireEvent.click(screen.getByRole('link', { name: /View Office for Gudisa Hilltop/i }));
    expect(screen.getByRole('heading', { level: 1, name: /Gudisa & Chavadikota .* - Tourist Office/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '+91 8864 244 108' })).toHaveAttribute('href', 'tel:+918864244108');
    expect(screen.getByRole('link', { name: 'help.gudisa@aptourism.gov.in' })).toHaveAttribute(
      'href',
      'mailto:help.gudisa@aptourism.gov.in'
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Visitor Support Scope' })).toBeInTheDocument();
  });
});
