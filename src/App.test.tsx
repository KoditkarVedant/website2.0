import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the home page greeting', () => {
  const { getByText } = render(<App />);
  expect(getByText(/VEDANT KODITKAR/)).toBeInTheDocument();
});
