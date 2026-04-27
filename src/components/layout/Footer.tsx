import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import Logo from '../common/Logo';
import { services } from '../../data/services';
import { industries } from '../../data/industries';

const groupHeading = {
  variant: 'overline' as const,
  sx: { color: 'rgba(255,255,255,0.5)', display: 'block', mb: 2 },
};

const footerLinkSx = {
  color: 'rgba(255,255,255,0.78)',
  fontSize: '0.875rem',
  '&:hover': { color: '#c9a96e' },
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <Box component="footer" sx={{ bgcolor: '#0b1f3a', color: '#fff', mt: 'auto' }}>
      <Container sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Logo light />
            <Typography sx={{ mt: 3, color: 'rgba(255,255,255,0.7)', maxWidth: 360, fontSize: '0.95rem', lineHeight: 1.7 }}>
              A practical guide for sustainable technology companies entering new international markets — built on
              16+ years of project delivery across heavy industry.
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography {...groupHeading}>Services</Typography>
            <Stack spacing={1.25}>
              {services.map((s) => (
                <Link key={s.slug} component={RouterLink} to={`/services/${s.slug}`} sx={footerLinkSx} underline="none">
                  {s.title}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 3 }}>
            <Typography {...groupHeading}>Industries</Typography>
            <Stack spacing={1.25}>
              {industries.slice(0, 6).map((i) => (
                <Link key={i.slug} component={RouterLink} to={`/industries/${i.slug}`} sx={footerLinkSx} underline="none">
                  {i.title}
                </Link>
              ))}
              <Link component={RouterLink} to="/industries" sx={{ ...footerLinkSx, color: '#c9a96e' }} underline="none">
                View all →
              </Link>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography {...groupHeading}>Connect</Typography>
            <Stack spacing={1.25}>
              <Link component={RouterLink} to="/about" sx={footerLinkSx} underline="none">About</Link>
              <Link component={RouterLink} to="/approach" sx={footerLinkSx} underline="none">Our Approach</Link>
              <Link component={RouterLink} to="/contact" sx={footerLinkSx} underline="none">Contact</Link>
              <Link href="mailto:hello@outbridgeglobal.com" sx={footerLinkSx} underline="none">
                hello@outbridgeglobal.com
              </Link>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: { xs: 4, md: 6 }, borderColor: 'rgba(255,255,255,0.12)' }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)' }}>
            © {year} Outbridge Global. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={3}>
            <Link component={RouterLink} to="/contact" sx={footerLinkSx} underline="none">
              Start a conversation
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
