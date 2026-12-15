import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import WhatsNew from './WhatsNew';

const CurrentPath = () => {
  const { pathname } = useLocation();
  return <output data-testid="current-path">{pathname}</output>;
};

test('Explore Gallery navigates to the photo gallery', () => {
  const { container } = render(
    <MemoryRouter
      initialEntries={['/']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <WhatsNew />
      <Routes>
        <Route path="*" element={<CurrentPath />} />
      </Routes>
    </MemoryRouter>
  );

  expect(container.querySelector('.whats-new-section')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Slide 3' }));
  fireEvent.click(screen.getByRole('link', { name: /Explore Gallery/ }));

  expect(screen.getByTestId('current-path')).toHaveTextContent('/photo-gallery');
});
