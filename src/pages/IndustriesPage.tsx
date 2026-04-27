import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageHero from '../components/sections/PageHero';
import Section from '../components/sections/Section';
import CallToAction from '../components/sections/CallToAction';
import { industries } from '../data/industries';
import { useSeo } from '../hooks/useSeo';

export default function IndustriesPage() {
  useSeo({
    title: 'Industries',
    description:
      'Sector experience across oil & gas, mining, advanced manufacturing, data centers, sustainable construction, heavy civil infrastructure, ICI construction, and EPC/P3 delivery models.',
  });

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Eight sectors. One consistent way of working."
        lead="Sustainable technologies are usually built into industrial settings. Our sector experience is how we earn the right to guide clients through them."
      />

      <Section variant="light">
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {industries.map((i) => (
            <Grid key={i.slug} size={{ xs: 12, md: 6 }}>
              <Box
                component={RouterLink}
                to={`/industries/${i.slug}`}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  p: { xs: 3.5, md: 4 },
                  borderRadius: 1,
                  backgroundColor: '#fff',
                  border: '1px solid rgba(11,31,58,0.08)',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'border-color .2s ease, transform .2s ease, box-shadow .2s ease',
                  '&:hover': {
                    borderColor: '#c9a96e',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 14px 30px -18px rgba(11,31,58,0.25)',
                    '& .arrow': { color: '#c9a96e', transform: 'translateX(4px)' },
                  },
                }}
              >
                <Typography variant="h5" sx={{ mb: 1.5 }}>{i.title}</Typography>
                <Typography variant="body2" sx={{ mb: 3 }}>
                  {i.summary}
                </Typography>
                <Box
                  sx={{
                    mt: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    color: 'text.primary',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}
                >
                  Explore sector
                  <ArrowForwardIcon
                    fontSize="small"
                    className="arrow"
                    sx={{ transition: 'transform .2s ease, color .2s ease' }}
                  />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Section>

      <CallToAction />
    </>
  );
}
