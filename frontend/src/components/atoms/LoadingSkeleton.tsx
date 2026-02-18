import { Skeleton, TableCell, TableRow } from '@mui/material';

interface LoadingSkeletonProps {
  rows?: number;
  columns?: number;
}

export default function LoadingSkeleton({ rows = 5, columns = 6 }: LoadingSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <TableRow key={rowIndex}>
          {Array.from({ length: columns }).map((_, colIndex) => (
            <TableCell key={colIndex}>
              <Skeleton
                variant="text"
                animation="wave"
                sx={{ borderRadius: 1 }}
              />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
