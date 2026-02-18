import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { alpha } from '@mui/material/styles';
import { Asset } from '../../types/asset';
import { formatDate } from '../../utils/formatters';
import StatusChip from '../atoms/StatusChip';
import CategoryChip from '../atoms/CategoryChip';
import LoadingSkeleton from '../atoms/LoadingSkeleton';
import EmptyState from '../atoms/EmptyState';
import IconButton from '../atoms/IconButton';

interface AssetTableProps {
  assets: Asset[];
  totalElements: number;
  page: number;
  size: number;
  sort: string;
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
  onSortChange: (sort: string) => void;
  onEdit: (id: number) => void;
  onDelete: (asset: Asset) => void;
  loading: boolean;
}

type SortableColumn = 'name' | 'acquisitionDate';

export default function AssetTable({
  assets,
  totalElements,
  page,
  size,
  sort,
  onPageChange,
  onSizeChange,
  onSortChange,
  onEdit,
  onDelete,
  loading,
}: AssetTableProps) {
  const [sortField, sortDirection] = sort.split(',') as [string, 'asc' | 'desc'];

  const handleSort = (field: SortableColumn) => {
    const isAsc = sortField === field && sortDirection === 'asc';
    onSortChange(`${field},${isAsc ? 'desc' : 'asc'}`);
  };

  if (!loading && assets.length === 0) {
    return (
      <Paper sx={{ p: 2 }}>
        <EmptyState
          message="Nenhum ativo encontrado"
          description="Tente ajustar os filtros ou cadastre um novo ativo."
        />
      </Paper>
    );
  }

  return (
    <Paper sx={{ overflow: 'hidden' }}>
      <TableContainer>
        <Table size="small" sx={{ '& .MuiTableCell-root': { py: 1 } }}>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'name'}
                  direction={sortField === 'name' ? sortDirection : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  Nome
                </TableSortLabel>
              </TableCell>
              <TableCell>N. Série</TableCell>
              <TableCell>Categoria</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortField === 'acquisitionDate'}
                  direction={sortField === 'acquisitionDate' ? sortDirection : 'asc'}
                  onClick={() => handleSort('acquisitionDate')}
                >
                  Data de Aquisição
                </TableSortLabel>
              </TableCell>
              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <LoadingSkeleton rows={size} columns={6} />
            ) : (
              assets.map((asset) => (
                <TableRow key={asset.id} hover>
                  <TableCell>
                    <Box sx={{ fontWeight: 600, color: 'text.primary' }}>
                      {asset.name}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box
                      component="span"
                      sx={{
                        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                        fontSize: '0.8rem',
                        color: 'text.secondary',
                        backgroundColor: '#F1F5F9',
                        px: 1,
                        py: 0.25,
                        borderRadius: 1,
                      }}
                    >
                      {asset.serialNumber}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <CategoryChip category={asset.category} />
                  </TableCell>
                  <TableCell>
                    <StatusChip status={asset.status} />
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary' }}>
                    {formatDate(asset.acquisitionDate)}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      tooltip="Editar"
                      size="small"
                      onClick={() => onEdit(asset.id)}
                      sx={{
                        color: 'primary.main',
                        backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.08),
                        mr: 0.5,
                        '&:hover': {
                          backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.15),
                        },
                      }}
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      tooltip="Excluir"
                      size="small"
                      onClick={() => onDelete(asset)}
                      sx={{
                        color: 'error.main',
                        backgroundColor: (theme) => alpha(theme.palette.error.main, 0.08),
                        '&:hover': {
                          backgroundColor: (theme) => alpha(theme.palette.error.main, 0.15),
                        },
                      }}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={totalElements}
        page={page}
        rowsPerPage={size}
        onPageChange={(_, newPage) => onPageChange(newPage)}
        onRowsPerPageChange={(event) => onSizeChange(parseInt(event.target.value, 10))}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Itens por página:"
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
      />
    </Paper>
  );
}
