import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the home page greeting', () => {
  const { getByText } = render(<App />);
  expect(getByText(/VEDANT KODITKAR/)).toBeInTheDocument();
});

test('shows a not found page for unknown routes', () => {
  window.history.pushState({}, '', '/definitely-not-a-page')
  const { getByText } = render(<App />);
  expect(getByText(/404/)).toBeInTheDocument();
  window.history.pushState({}, '', '/')
});
