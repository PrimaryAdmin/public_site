import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Eyebrow from '../common/Eyebrow';
import Section from './Section';

const stats = [
  { value: '16+', label: 'Years of Industry Experience' },
  { value: '8', label: 'Industry Sectors' },
  { value: '3', label: 'Core Service Lines' },
  { value: '100%', label: 'Client-Focused Approach' },
];

export default function TrackRecord() {
  return (
    <Section variant="dark">
      <Grid container spacing={{ xs: 5, md: 8 }} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Eyebrow light>Our Track Record</Eyebrow>
          <Typography variant="h2" sx={{ color: '#fff', mb: 3 }}>
            16 years of delivering results across complex industries.
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '1.05rem', lineHeight: 1.7, mb: 4 }}>
            From fuel cell manufacturing to data center construction, from EPC models to P3 partnerships — we have
            been in the field, managed the projects, and built the relationships sustainable technology companies
            need to succeed in new markets.
          </Typography>
          <Button
            component={RouterLink}
            to="/about"
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            sx={{
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.4)',
              '&:hover': { borderColor: '#c9a96e', color: '#c9a96e', backgroundColor: 'transparent' },
            }}
          >
            Our Story
          </Button>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Grid container spacing={{ xs: 3, md: 4 }}>
            {stats.map((s) => (
              <Grid key={s.label} size={{ xs: 6 }}>
                <Box
                  sx={{
                    p: { xs: 2.5, md: 3.5 },
                    borderTop: '1px solid rgba(201,169,110,0.4)',
                  }}
                >
                  <Typography
                    component="div"
                    sx={{
                      fontFamily: '"Source Serif 4", Georgia, serif',
                      fontSize: { xs: '2.5rem', md: '3.25rem' },
                      lineHeight: 1,
                      color: '#c9a96e',
                      mb: 1,
                    }}
                  >
                    {s.value}
                  </Typography>
                  <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>{s.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Section>
  );
}
