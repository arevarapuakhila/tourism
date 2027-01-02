import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import FooterLiquidTransition from './FooterLiquidTransition';
import Footer from './Footer';

describe('FooterLiquidTransition & Deep Blue Footer integration', () => {
  test('renders layered liquid blue wave transition into navy-blue footer', () => {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <FooterLiquidTransition />
        <Footer />
      </MemoryRouter>
    );

    const transition = container.querySelector('.liquid-footer-transition');
    expect(transition).toBeInTheDocument();
    expect(transition).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.liquid-wave-track')).toHaveLength(5);
    expect(container.querySelector('path[fill="#214E8A"]')).toBeInTheDocument();
    expect(container.querySelector('footer.footer')).toBeInTheDocument();
  });
});
