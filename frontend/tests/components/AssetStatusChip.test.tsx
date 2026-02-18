import { render, screen } from '@testing-library/react';
import StatusChip from '../../src/components/atoms/StatusChip';
import { STATUS_LABELS } from '../../src/utils/constants';
import { AssetStatus } from '../../src/types/asset';

describe('StatusChip', () => {
  const statuses: AssetStatus[] = ['AVAILABLE', 'IN_USE', 'MAINTENANCE', 'DISPOSED', 'IN_STOCK'];

  it.each(statuses)('renders correct label for %s', (status: AssetStatus) => {
    render(<StatusChip status={status} />);
    expect(screen.getByText(STATUS_LABELS[status])).toBeInTheDocument();
  });
});
