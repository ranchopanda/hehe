import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header', () => {
  it('renders the brand name', () => {
    render(<Header cartCount={0} />);
    expect(screen.getByText('Mahendiyan')).toBeInTheDocument();
  });
});