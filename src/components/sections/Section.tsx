import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  variant?: 'light' | 'tinted' | 'dark';
  py?: { xs?: number; md?: number };
  id?: string;
}

const bgFor = (variant: 'light' | 'tinted' | 'dark') => {
  if (variant === 'tinted') return '#f6f4ee';
  if (variant === 'dark') return '#0b1f3a';
  return '#ffffff';
};

export default function Section({ children, variant = 'light', py = { xs: 8, md: 12 }, id }: Props) {
  return (
    <Box
      id={id}
      sx={{
        backgroundColor: bgFor(variant),
        color: variant === 'dark' ? '#fff' : 'inherit',
        py,
      }}
    >
      <Container>{children}</Container>
    </Box>
  );
}
