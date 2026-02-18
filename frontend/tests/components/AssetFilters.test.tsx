import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AssetFilters from '../../src/components/organisms/AssetFilters';

describe('AssetFilters', () => {
  const defaultProps = {
    search: '',
    category: '' as const,
    status: '' as const,
    onSearchChange: vi.fn(),
    onCategoryChange: vi.fn(),
    onStatusChange: vi.fn(),
  };

  it('renders search field and selects', () => {
    render(<AssetFilters {...defaultProps} />);
    expect(screen.getByPlaceholderText(/buscar/i)).toBeInTheDocument();
    expect(screen.getAllByText('Categoria').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Status').length).toBeGreaterThan(0);
  });

  it('calls onSearchChange when typing', async () => {
    render(<AssetFilters {...defaultProps} />);
    const input = screen.getByPlaceholderText(/buscar/i);
    await userEvent.type(input, 'dell');
    expect(defaultProps.onSearchChange).toHaveBeenCalled();
  });
});
