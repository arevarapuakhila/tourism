import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('App root', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
    jest.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders Polavaram Tourism shell without runtime errors', () => {
    render(<App />);
    expect(screen.getAllByText(/Polavaram Tourism/i).length).toBeGreaterThan(0);
  });
});
