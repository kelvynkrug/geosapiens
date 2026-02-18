import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import AssetTable from '../../src/components/organisms/AssetTable';
import { Asset } from '../../src/types/asset';

const mockAssets: Asset[] = [
  {
    id: 1,
    name: 'Dell OptiPlex 7090',
    serialNumber: 'SN-DELL-001',
    acquisitionDate: '2024-01-15',
    category: 'COMPUTER',
    status: 'IN_USE',
    createdAt: '2024-01-15T10:00:00',
    updatedAt: '2024-01-15T10:00:00',
  },
  {
    id: 2,
    name: 'MacBook Pro 14"',
    serialNumber: 'SN-APPL-002',
    acquisitionDate: '2024-02-20',
    category: 'NOTEBOOK',
    status: 'AVAILABLE',
    createdAt: '2024-02-20T10:00:00',
    updatedAt: '2024-02-20T10:00:00',
  },
];

const defaultProps = {
  assets: mockAssets,
  totalElements: 2,
  page: 0,
  size: 10,
  sort: 'name,asc',
  onPageChange: vi.fn(),
  onSizeChange: vi.fn(),
  onSortChange: vi.fn(),
  onEdit: vi.fn(),
  onDelete: vi.fn(),
  loading: false,
};

describe('AssetTable', () => {
  it('renders rows with asset data', () => {
    render(<MemoryRouter><AssetTable {...defaultProps} /></MemoryRouter>);
    expect(screen.getByText('Dell OptiPlex 7090')).toBeInTheDocument();
    expect(screen.getByText('MacBook Pro 14"')).toBeInTheDocument();
    expect(screen.getByText('SN-DELL-001')).toBeInTheDocument();
  });

  it('shows empty state when no assets', () => {
    render(<MemoryRouter><AssetTable {...defaultProps} assets={[]} totalElements={0} /></MemoryRouter>);
    expect(screen.getByText(/nenhum ativo encontrado/i)).toBeInTheDocument();
  });

  it('calls onEdit when clicking edit button', async () => {
    render(<MemoryRouter><AssetTable {...defaultProps} /></MemoryRouter>);
    const editButtons = screen.getAllByTestId('EditOutlinedIcon');
    await userEvent.click(editButtons[0].closest('button')!);
    expect(defaultProps.onEdit).toHaveBeenCalledWith(1);
  });

  it('calls onDelete when clicking delete button', async () => {
    render(<MemoryRouter><AssetTable {...defaultProps} /></MemoryRouter>);
    const deleteButtons = screen.getAllByTestId('DeleteOutlineIcon');
    await userEvent.click(deleteButtons[0].closest('button')!);
    expect(defaultProps.onDelete).toHaveBeenCalledWith(mockAssets[0]);
  });

  it('calls onSortChange when clicking sortable header', async () => {
    render(<MemoryRouter><AssetTable {...defaultProps} /></MemoryRouter>);
    await userEvent.click(screen.getByText('Nome'));
    expect(defaultProps.onSortChange).toHaveBeenCalledWith('name,desc');
  });
});
