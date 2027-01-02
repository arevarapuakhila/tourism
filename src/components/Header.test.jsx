import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import Header from './Header';

const setScrollY = (value) => {
  Object.defineProperty(window, 'scrollY', {
    writable: true,
    configurable: true,
    value
  });
  fireEvent.scroll(window);
};

describe('Header two-part scroll behavior', () => {
  beforeEach(() => {
    setScrollY(0);
  });

  test('scrolls top bar naturally until navbar reaches top 0, then slides back on scroll up and hides on scroll down', () => {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
      </MemoryRouter>
    );

    const header = container.querySelector('.header');
    const topBar = container.querySelector('.header-top');

    Object.defineProperty(topBar, 'offsetHeight', {
      configurable: true,
      value: 92
    });

    // At top of page
    expect(header.style.transform).toBe('');

    // Scroll down naturally before navbar reaches top: 0
    act(() => setScrollY(40));
    expect(header.style.transform).toBe('translate3d(0, -40px, 0)');
    expect(header).not.toHaveClass('header--animating');

    // Navbar reaches top: 0 and stays fixed while scrolling further down
    act(() => setScrollY(92));
    expect(header.style.transform).toBe('translate3d(0, -92px, 0)');

    act(() => setScrollY(400));
    expect(header.style.transform).toBe('translate3d(0, -92px, 0)');

    // Scroll up mid-page -> header immediately slides back down
    act(() => setScrollY(380));
    expect(header.style.transform).toBe('translate3d(0, 0px, 0)');
    expect(header).toHaveClass('header--animating');

    // Scroll down again mid-page -> top bar hides smoothly while navbar stays at top: 0
    act(() => setScrollY(410));
    expect(header.style.transform).toBe('translate3d(0, -92px, 0)');
    expect(header).toHaveClass('header--animating');

    // Returning to top resets natural positioning
    act(() => setScrollY(0));
    expect(header.style.transform).toBe('');
    expect(header).not.toHaveClass('header--animating');
  });
});
