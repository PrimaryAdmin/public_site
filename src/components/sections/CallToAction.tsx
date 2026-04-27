import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

interface Props {
  title?: string;
  body?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export default function CallToAction({
  title = 'Ready to enter your next market?',
  body = "Whether you're scaling a recycling facility, building a fuel cell manufacturing plant, or entering a new construction market — we are ready to help you navigate the path forward.",
  primaryLabel = 'Start a Conversation',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Services',
  secondaryTo = '/services',
}: Props) {
  return (
    <Box sx={{ position: 'relative', py: { xs: 9, md: 12 }, color: '#fff', backgroundColor: '#06132a' }}>
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 400px at 80% 50%, rgba(201,169,110,0.18), transparent 60%),' +
            'linear-gradient(135deg, #06132a, #0b1f3a 70%, #142a4a)',
        }}
      />
      <Container sx={{ position: 'relative', textAlign: { xs: 'left', md: 'center' } }}>
        <Box sx={{ maxWidth: 760, mx: { xs: 0, md: 'auto' } }}>
          <Typography variant="h2" sx={{ color: '#fff', mb: 3 }}>
            {title}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.1rem', lineHeight: 1.65, mb: 4 }}>
            {body}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: { md: 'center' } }}>
            <Button
              component={RouterLink}
              to={primaryTo}
              size="large"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                backgroundColor: '#c9a96e',
                color: '#0b1f3a',
                '&:hover': { backgroundColor: '#e0c590' },
              }}
            >
              {primaryLabel}
            </Button>
            <Button
              component={RouterLink}
              to={secondaryTo}
              size="large"
              variant="outlined"
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.4)',
                '&:hover': { borderColor: '#fff', backgroundColor: 'rgba(255,255,255,0.06)' },
              }}
            >
              {secondaryLabel}
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
