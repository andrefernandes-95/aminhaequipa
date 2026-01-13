import {
  Box,
  Button,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from '@mui/material';

export interface ColumnDef<T> {
  key: string; // property key or unique id
  label: string; // header name
  render?: (item: T) => React.ReactNode; // optional custom renderer
  width?: string | number; // optional column width
}

interface Props<T extends { id: number }> {
  title: string;
  items?: T[];
  isLoading: boolean;
  onCreate: () => void;
  onEdit: (item: T) => void;
  onDelete: (id: number) => void;
  columns: ColumnDef<T>[]; // <-- dynamic columns
}

export function BackofficeCrudPage<T extends { id: number }>({
  title,
  items,
  isLoading,
  onCreate,
  onEdit,
  onDelete,
  columns,
}: Props<T>) {
  return (
    <Box>
      <Box display="flex" justifyContent="flex-start" mb={2} gap={2}>
        <Typography variant="h5">{title}</Typography>
        <Button size="small" variant="contained" onClick={onCreate}>
          Criar
        </Button>
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell key={col.key} style={{ width: col.width }}>
                    {col.label}
                  </TableCell>
                ))}
                <TableCell>Ações</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {items?.map((item) => (
                <TableRow key={item.id} hover>
                  {columns.map((col) => (
                    <TableCell key={col.key}>
                      {col.render ? col.render(item) : (item as any)[col.key]}
                    </TableCell>
                  ))}

                  <TableCell>
                    <Box display="flex" gap={1}>
                      <Button size="small" onClick={() => onEdit(item)}>
                        Editar
                      </Button>
                      <Button size="small" color="error" onClick={() => onDelete(item.id)}>
                        Apagar
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
