import { test, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

// mock fetch globally
beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () =>
        Promise.resolve({
          Message: 'Hello from test',
          Count: 42,
        }),
    })
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

test('renders message and count from API', async () => {
  render(<App />);

  // waits for async useEffect + fetch to complete
  const heading = await screen.findByText('Hello from test');
  const count = await screen.findByText('count: 42');

  expect(heading).toBeInTheDocument();
  expect(count).toBeInTheDocument();

  // optional: verify fetch was called correctly
  expect(fetch).toHaveBeenCalledWith('/api/hello');
});


