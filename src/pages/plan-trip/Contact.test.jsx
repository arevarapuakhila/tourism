import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import Contact from './Contact';
import Footer from '../../components/Footer';

beforeEach(() => {
  window.scrollTo = jest.fn();
});

test('Contact page renders all emergency service cards, verified tel links, and department info', () => {
  render(
    <MemoryRouter
      initialEntries={['/contact']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Contact />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { level: 1, name: /Emergency & Contact Services/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Police Service' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Ambulance' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Fire Service' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Tourist Helpline' })).toBeInTheDocument();

  const expectedTelHrefs = ['tel:100', 'tel:112', 'tel:102', 'tel:108', 'tel:101', 'tel:1313', 'tel:+919988776600'];
  const allLinks = screen.getAllByRole('link');
  const hrefs = allLinks.map((link) => link.getAttribute('href'));
  expectedTelHrefs.forEach((telHref) => {
    expect(hrefs).toContain(telHref);
  });

  expect(screen.getByRole('link', { name: 'info@polavaramtourism.com' })).toHaveAttribute(
    'href',
    'mailto:info@polavaramtourism.com'
  );
  expect(screen.getByText(/Tourism Bhavan, Kakinada/i)).toBeInTheDocument();
  expect(screen.getByText(/9:00 AM - 5:30 PM \(Mon-Sat\)/i)).toBeInTheDocument();
});

test('Footer adapts secondary CTA on /contact without repeating Contact Us', () => {
  const { unmount } = render(
    <MemoryRouter
      initialEntries={['/contact']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Footer />
    </MemoryRouter>
  );

  expect(screen.queryByRole('link', { name: /Contact Us/i })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Destinations/i })).toHaveAttribute('href', '/destinations');
  unmount();

  render(
    <MemoryRouter
      initialEntries={['/']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Footer />
    </MemoryRouter>
  );

  expect(screen.getByRole('link', { name: /Contact Us/i })).toHaveAttribute('href', '/contact');
});
