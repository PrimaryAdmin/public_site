import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageHero from '../components/sections/PageHero';
import Section from '../components/sections/Section';
import CallToAction from '../components/sections/CallToAction';
import { services } from '../data/services';
import { useSeo } from '../hooks/useSeo';

export default function ServicesPage() {
  useSeo({
    title: 'Services',
    description:
      'Three focused service lines for sustainable technology companies entering new markets: project management, technology guidance, and strategy partnership.',
  });

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Three service lines, built around how new markets actually get entered."
        lead="Every engagement is shaped to the project. The three service lines below describe how we typically organise the work."
      />

      <Section variant="light">
        {services.map((s, idx) => (
          <Box
            key={s.slug}
            sx={{
              py: { xs: 5, md: 8 },
              borderTop: idx === 0 ? 'none' : '1px solid rgba(11,31,58,0.1)',
            }}
          >
            <Grid container spacing={{ xs: 3, md: 6 }} sx={{ alignItems: 'flex-start' }}>
              <Grid size={{ xs: 12, md: 5 }}>
                <Typography
                  sx={{
                    fontFamily: '"Source Serif 4", Georgia, serif',
                    color: '#c9a96e',
                    fontSize: '1.5rem',
                    mb: 1,
                  }}
                >
                  0{idx + 1}
                </Typography>
                <Typography variant="h3" sx={{ mb: 2 }}>
                  {s.title}
                </Typography>
                <Typography variant="body1" sx={{ mb: 3 }}>
                  {s.summary}
                </Typography>
                <Button
                  component={RouterLink}
                  to={`/services/${s.slug}`}
                  endIcon={<ArrowForwardIcon />}
                  sx={{ color: '#0b1f3a', '&:hover': { color: '#c9a96e' } }}
                >
                  Explore {s.title}
                </Button>
              </Grid>
              <Grid size={{ xs: 12, md: 7 }}>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                    gap: 2,
                  }}
                >
                  {s.capabilities.map((c) => (
                    <Box
                      key={c.title}
                      sx={{
                        p: 2.5,
                        backgroundColor: '#f6f4ee',
                        borderLeft: '2px solid #c9a96e',
                      }}
                    >
                      <Typography sx={{ fontWeight: 600, mb: 0.5 }}>{c.title}</Typography>
                      <Typography variant="body2">{c.description}</Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Box>
        ))}
      </Section>

      <CallToAction
        title="Have a market entry question in mind?"
        body="Tell us what you are trying to build and where. We will tell you, plainly, whether we can help."
      />
    </>
  );
}
