import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the quick tab switcher', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /explore/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /flights/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /hotels/i })).toBeInTheDocument();
});
