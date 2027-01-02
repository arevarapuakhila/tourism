import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import SectionDots from './SectionDots';
import { homeSectionNavigation } from '../data/content';

const createMatchMedia = matches => jest.fn().mockImplementation(query => ({
  matches,
  media: query,
  onchange: null,
  addListener: jest.fn(),
  removeListener: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  dispatchEvent: jest.fn()
}));

describe('SectionDots', () => {
  let scrollIntoView;

  beforeEach(() => {
    scrollIntoView = jest.fn();
    homeSectionNavigation.forEach(({ id }) => {
      const section = document.createElement('section');
      section.id = id;
      section.scrollIntoView = scrollIntoView;
      document.body.appendChild(section);
    });

    window.matchMedia = createMatchMedia(false);
    window.IntersectionObserver = class {
      observe() {}
      disconnect() {}
    };
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.restoreAllMocks();
  });

  test('renders one labelled button per configured section with one active item', () => {
    const { container } = render(<SectionDots />);

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(homeSectionNavigation.length);
    expect(container.querySelector('.section-dots')).toHaveClass('is-on-hero');

    homeSectionNavigation.forEach(({ label }, index) => {
      expect(buttons[index]).toHaveAccessibleName(`Go to ${label}`);
    });

    expect(buttons[0]).toHaveAttribute('aria-current', 'true');
    buttons.slice(1).forEach(button => {
      expect(button).not.toHaveAttribute('aria-current');
    });
  });

  test('scrolls smoothly to the matching section', () => {
    render(<SectionDots />);

    fireEvent.click(screen.getByRole('button', { name: 'Go to Stunning Wonders' }));

    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start'
    });
  });

  test('uses instant scrolling when reduced motion is preferred', () => {
    window.matchMedia = createMatchMedia(true);
    render(<SectionDots />);

    fireEvent.click(screen.getByRole('button', { name: 'Go to Events' }));

    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: 'auto',
      block: 'start'
    });
  });

  test('renders a nav and list that can be hidden by the mobile media rule', () => {
    const { container } = render(<SectionDots />);

    expect(container.querySelector('nav.section-dots')).toHaveAccessibleName('Page sections');
    expect(container.querySelector('ol.section-dots-list')).toBeInTheDocument();
    expect(container.querySelector('.section-dots')).toHaveClass('section-dots');
  });
});
