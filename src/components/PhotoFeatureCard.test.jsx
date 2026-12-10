import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import PhotoFeatureCard from './PhotoFeatureCard';
import StunningWonders from './StunningWonders';
import PopularDestinations from './PopularDestinations';

const CurrentPath = () => {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
};

const renderWithRouter = (ui) => render(
  <MemoryRouter
    initialEntries={['/']}
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    {ui}
    <Routes>
      <Route path="*" element={<CurrentPath />} />
    </Routes>
  </MemoryRouter>
);

test('PhotoFeatureCard renders full-bleed image, bottom text, and navigates on click', () => {
  renderWithRouter(
    <PhotoFeatureCard
      to="/destination/papi-hills"
      image="/test-image.jpg"
      title="Papi Hills"
      description="Scenic river gorge surrounded by emerald forest."
    />
  );

  const img = screen.getByRole('img', { name: 'Papi Hills' });
  expect(img).toHaveClass('pt-photo-card__img');
  expect(screen.getByText('Papi Hills')).toHaveClass('pt-photo-card__title');
  expect(screen.getByText(/Scenic river gorge/)).toHaveClass('pt-photo-card__desc');
  expect(screen.getByText('Explore')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link'));
  expect(screen.getByTestId('current-path')).toHaveTextContent('/destination/papi-hills');
});

test('StunningWonders and PopularDestinations cards navigate to destination routes', () => {
  const { unmount } = renderWithRouter(<StunningWonders />);
  const links = screen.getAllByRole('link');
  expect(links.length).toBeGreaterThan(0);
  const firstHref = links[0].getAttribute('href');
  fireEvent.click(links[0]);
  expect(screen.getByTestId('current-path')).toHaveTextContent(firstHref);
  unmount();

  renderWithRouter(<PopularDestinations />);
  const popLinks = screen.getAllByRole('link');
  expect(popLinks.length).toBeGreaterThan(0);
  const firstPopHref = popLinks[0].getAttribute('href');
  fireEvent.click(popLinks[0]);
  expect(screen.getByTestId('current-path')).toHaveTextContent(firstPopHref);
});
