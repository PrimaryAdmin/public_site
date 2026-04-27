import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  light?: boolean;
}

export default function Eyebrow({ children, light = false }: Props) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
      <Box
        sx={{
          width: 28,
          height: 1.5,
          backgroundColor: light ? '#c9a96e' : '#c9a96e',
        }}
      />
      <Typography
        variant="overline"
        sx={{ color: light ? 'rgba(255,255,255,0.85)' : '#c9a96e', m: 0, lineHeight: 1 }}
      >
        {children}
      </Typography>
    </Box>
  );
}
