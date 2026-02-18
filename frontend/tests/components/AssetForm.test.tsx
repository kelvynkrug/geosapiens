import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import AssetForm from '../../src/components/organisms/AssetForm';
import { AssetFormData } from '../../src/types/asset';

const renderForm = (props: Partial<Parameters<typeof AssetForm>[0]> = {}) => {
  const defaultProps = {
    onSubmit: vi.fn(),
    isSubmitting: false,
    ...props,
  };
  return render(
    <MemoryRouter>
      <AssetForm {...defaultProps} />
    </MemoryRouter>,
  );
};

describe('AssetForm', () => {
  it('renders all fields', () => {
    renderForm();
    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/número de série/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/data de aquisição/i)).toBeInTheDocument();
    expect(screen.getAllByText('Categoria').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Status').length).toBeGreaterThan(0);
  });

  it('shows validation errors on blur', async () => {
    renderForm();
    const nameInput = screen.getByLabelText(/nome/i);
    await userEvent.click(nameInput);
    await userEvent.tab();

    await waitFor(() => {
      expect(screen.getByText(/mínimo 3 caracteres/i)).toBeInTheDocument();
    });
  });

  it('fills fields with defaultValues in edit mode', () => {
    const defaultValues: AssetFormData = {
      name: 'Dell OptiPlex',
      serialNumber: 'SN-DELL-001',
      acquisitionDate: '2024-01-15',
      category: 'COMPUTER',
      status: 'IN_USE',
    };
    renderForm({ defaultValues });
    expect(screen.getByLabelText(/nome/i)).toHaveValue('Dell OptiPlex');
    expect(screen.getByLabelText(/número de série/i)).toHaveValue('SN-DELL-001');
  });

  it('displays server errors on fields', async () => {
    const { rerender } = render(
      <MemoryRouter>
        <AssetForm onSubmit={vi.fn()} isSubmitting={false} />
      </MemoryRouter>,
    );

    rerender(
      <MemoryRouter>
        <AssetForm
          onSubmit={vi.fn()}
          isSubmitting={false}
          serverErrors={{ serialNumber: 'Número de série já cadastrado' }}
        />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText(/número de série já cadastrado/i)).toBeInTheDocument();
    });
  });
});
