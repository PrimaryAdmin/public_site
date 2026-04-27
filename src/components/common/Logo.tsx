import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';

interface Props {
  light?: boolean;
  compact?: boolean;
}

export default function Logo({ light = false, compact = false }: Props) {
  const color = light ? '#ffffff' : '#0b1f3a';
  return (
    <Box
      component={RouterLink}
      to="/"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        textDecoration: 'none',
        color,
      }}
      aria-label="Outbridge Global home"
    >
      <Box
        component="svg"
        viewBox="0 0 64 64"
        sx={{ width: 32, height: 32, color: light ? '#c9a96e' : '#0b1f3a' }}
        aria-hidden
      >
        <path
          d="M10 44 C 20 18, 44 18, 54 44"
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle cx={10} cy={44} r={3.5} fill="currentColor" />
        <circle cx={54} cy={44} r={3.5} fill="currentColor" />
      </Box>
      {!compact && (
        <Typography
          component="span"
          sx={{
            fontFamily: '"Source Serif 4", Georgia, serif',
            fontSize: '1.15rem',
            fontWeight: 500,
            letterSpacing: '-0.005em',
            lineHeight: 1,
            color,
          }}
        >
          Outbridge Global
        </Typography>
      )}
    </Box>
  );
}
