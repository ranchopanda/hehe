import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('renders the main components', () => {
    render(<App />);
    expect(screen.getAllByText('Mahendiyan')[0]).toBeInTheDocument(); // From Header
    expect(screen.getByText(/Mahendiyan Agro Foods. All Rights Reserved./i)).toBeInTheDocument(); // From Footer
  });
});