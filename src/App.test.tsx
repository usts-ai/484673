import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MindLycée homepage', () => {
  render(<App />);
  const title = screen.getByText(/Prends soin de ta santé mentale/i);
  expect(title).toBeInTheDocument();
});
