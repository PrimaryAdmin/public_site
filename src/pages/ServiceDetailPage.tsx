import { Navigate, useParams, Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageHero from '../components/sections/PageHero';
import Section from '../components/sections/Section';
import Eyebrow from '../components/common/Eyebrow';
import CallToAction from '../components/sections/CallToAction';
import { getService, services } from '../data/services';
import { useSeo } from '../hooks/useSeo';

export default function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = getService(slug);

  useSeo({
    title: service ? service.title : 'Service',
    description: service?.summary,
  });

  if (!service) return <Navigate to="/services" replace />;

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero eyebrow="Services" title={service.title} lead={service.heroLead} />

      <Section variant="light">
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Eyebrow>Why this matters</Eyebrow>
            <Typography variant="h3" sx={{ mb: 3 }}>
              {service.summary}
            </Typography>
            <Typography variant="body1">{service.heroBody}</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                p: { xs: 3.5, md: 4 },
                backgroundColor: '#f6f4ee',
                borderLeft: '3px solid #c9a96e',
              }}
            >
              <Typography variant="overline" sx={{ color: '#c9a96e' }}>Who this is for</Typography>
              <Typography variant="h6" sx={{ mt: 1, mb: 1.5 }}>{service.whoFor}</Typography>
              <Button
                component={RouterLink}
                to="/contact"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{ mt: 2 }}
              >
                Discuss your project
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Section>

      <Section variant="tinted">
        <Box sx={{ maxWidth: 720, mb: { xs: 4, md: 6 } }}>
          <Eyebrow>Capabilities</Eyebrow>
          <Typography variant="h2">What we actually do.</Typography>
        </Box>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {service.capabilities.map((c) => (
            <Grid key={c.title} size={{ xs: 12, sm: 6 }}>
              <Box
                sx={{
                  height: '100%',
                  p: { xs: 3.5, md: 4 },
                  backgroundColor: '#fff',
                  border: '1px solid rgba(11,31,58,0.08)',
                  borderRadius: 1,
                }}
              >
                <Typography variant="h5" sx={{ mb: 1.5 }}>{c.title}</Typography>
                <Typography variant="body2">{c.description}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Section>

      <Section variant="light">
        <Grid container spacing={{ xs: 4, md: 8 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Eyebrow>Deliverables</Eyebrow>
            <Typography variant="h3" sx={{ mb: 2 }}>
              What you typically get.
            </Typography>
            <Typography variant="body1">
              Tangible outputs that move the project forward — written for the people making decisions, not for a
              filing cabinet.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2}>
              {service.deliverables.map((d) => (
                <Box
                  key={d}
                  sx={{
                    display: 'flex',
                    gap: 2,
                    p: 2.5,
                    border: '1px solid rgba(11,31,58,0.08)',
                    borderRadius: 1,
                    backgroundColor: '#fff',
                  }}
                >
                  <CheckCircleOutlineIcon sx={{ color: '#c9a96e', mt: '2px' }} />
                  <Typography sx={{ fontWeight: 500 }}>{d}</Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Section>

      <Section variant="tinted">
        <Eyebrow>Other Services</Eyebrow>
        <Typography variant="h3" sx={{ mb: 4 }}>Continue exploring.</Typography>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {others.map((o) => (
            <Grid key={o.slug} size={{ xs: 12, md: 6 }}>
              <Box
                component={RouterLink}
                to={`/services/${o.slug}`}
                sx={{
                  display: 'block',
                  p: { xs: 3.5, md: 4 },
                  backgroundColor: '#fff',
                  border: '1px solid rgba(11,31,58,0.08)',
                  borderRadius: 1,
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'border-color .2s ease, transform .2s ease',
                  '&:hover': { borderColor: '#c9a96e', transform: 'translateY(-3px)' },
                }}
              >
                <Typography variant="h5" sx={{ mb: 1 }}>{o.title}</Typography>
                <Typography variant="body2">{o.summary}</Typography>
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#c9a96e', fontWeight: 600, fontSize: '0.9rem' }}>
                  Learn more <ArrowForwardIcon fontSize="small" />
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
