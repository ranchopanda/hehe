import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from './ProductCard';
import type { Product } from '../types';

const mockProduct: Product = {
  id: 1,
  name: 'Test Product',
  category: 'Test Category',
  price: 100,
  imageUrl: 'test.jpg',
};

describe('ProductCard', () => {
  beforeEach(() => {
    window.alert = vi.fn();
  });

  it('renders product details correctly', () => {
    const handleAddToCart = vi.fn();
    render(<ProductCard product={mockProduct} onAddToCart={handleAddToCart} />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Test Category')).toBeInTheDocument();
    expect(screen.getByText('₹100')).toBeInTheDocument();
  });

  it('calls onAddToCart when the button is clicked', () => {
    const handleAddToCart = vi.fn();
    render(<ProductCard product={mockProduct} onAddToCart={handleAddToCart} />);

    const addButton = screen.getByLabelText('Add Test Product to cart');
    fireEvent.click(addButton);

    expect(handleAddToCart).toHaveBeenCalledTimes(1);
  });
});