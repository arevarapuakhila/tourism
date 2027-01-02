import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import LivingFacilities from './LivingFacilities';
import { getHospitalityServiceById } from '../../data/destinationHospitality';

const renderLivingFacilities = () =>
  render(
    <MemoryRouter
      initialEntries={['/living-facilities']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/living-facilities" element={<LivingFacilities />} />
        <Route path="/hospitality" element={<LivingFacilities />} />
      </Routes>
    </MemoryRouter>
  );

describe('Polavaram Living Facilities', () => {
  test('renders authentic Polavaram and corridor stays backed by destinationHospitality without unrelated coastal hotels', () => {
    const { container } = renderLivingFacilities();

    expect(screen.getByRole('heading', { level: 1, name: /Polavaram Living Facilities/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Stays Across the Polavaram Circuit/i })).toBeInTheDocument();
    expect(container.querySelectorAll('main')).toHaveLength(0);

    // Core Polavaram stays appear
    expect(screen.getByRole('heading', { level: 3, name: 'Vanavihari Eco-Tourism' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Jungle Star Nature Camp' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Maredumilli Forest Rest House' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Bamboo Eco Camp' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Godavari River Retreat' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Godavari Riverside Homestay' })).toBeInTheDocument();

    // Unrelated coastal / out-of-circuit hotels are removed
    ['Kakinada Beach Resort', 'Grand Amalapuram Hotel', 'Hotel Pithapuram Palace', 'Coringa Eco Lodge'].forEach((name) => {
      expect(screen.queryByText(name)).not.toBeInTheDocument();
    });

    // Every stay card renders a relevant local image with alt text
    const cardImages = container.querySelectorAll('.facility-card-img');
    expect(cardImages).toHaveLength(12);
    cardImages.forEach((img) => {
      expect(img).toHaveAttribute('src');
      expect(img.getAttribute('alt').length).toBeGreaterThan(5);
    });

    // Every View Stay Details & Map link resolves to an existing hospitality detail entry
    const detailLinks = screen.getAllByRole('link', { name: /View Stay Details & Map/i });
    expect(detailLinks).toHaveLength(12);
    detailLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const id = href.replace('/hospitality/', '');
      expect(getHospitalityServiceById(id)).not.toBeNull();
    });
  });

  test('filters stays cleanly by Maredumilli & Forests, Papikondalu & River, and Gateway Hubs', () => {
    renderLivingFacilities();

    fireEvent.click(screen.getByRole('button', { name: 'Maredumilli & Forests' }));
    expect(screen.getByRole('heading', { level: 3, name: 'Vanavihari Eco-Tourism' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: 'River Bay Resorts' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Papikondalu & River' }));
    expect(screen.getByRole('heading', { level: 3, name: 'Godavari Riverside Homestay' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: 'Vanavihari Eco-Tourism' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Gateway Hubs' }));
    expect(screen.getByRole('heading', { level: 3, name: 'River Bay Resorts' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: 'Godavari Riverside Homestay' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'All Stays' }));
    expect(screen.getAllByRole('link', { name: /View Stay Details & Map/i })).toHaveLength(12);
  });
});
