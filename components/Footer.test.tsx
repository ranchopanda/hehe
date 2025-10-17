import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  it('renders the copyright notice', () => {
    render(<Footer />);
    expect(screen.getByText(/Mahendiyan Agro Foods. All Rights Reserved./i)).toBeInTheDocument();
  });
});