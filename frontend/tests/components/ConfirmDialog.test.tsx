import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ConfirmDialog from '../../src/components/organisms/ConfirmDialog';

describe('ConfirmDialog', () => {
  const defaultProps = {
    open: true,
    title: 'Excluir Item',
    message: 'Tem certeza?',
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
  };

  it('renders title and message', () => {
    render(<ConfirmDialog {...defaultProps} />);
    expect(screen.getByText('Excluir Item')).toBeInTheDocument();
    expect(screen.getByText('Tem certeza?')).toBeInTheDocument();
  });

  it('calls onConfirm when clicking confirm button', async () => {
    render(<ConfirmDialog {...defaultProps} />);
    await userEvent.click(screen.getByRole('button', { name: /confirmar/i }));
    expect(defaultProps.onConfirm).toHaveBeenCalledOnce();
  });

  it('calls onCancel when clicking cancel button', async () => {
    render(<ConfirmDialog {...defaultProps} />);
    await userEvent.click(screen.getByRole('button', { name: /cancelar/i }));
    expect(defaultProps.onCancel).toHaveBeenCalledOnce();
  });
});
