import { Navigate, useParams, Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import PageHero from '../components/sections/PageHero';
import Section from '../components/sections/Section';
import Eyebrow from '../components/common/Eyebrow';
import CallToAction from '../components/sections/CallToAction';
import { getIndustry, industries } from '../data/industries';
import { services } from '../data/services';
import { useSeo } from '../hooks/useSeo';

export default function IndustryDetailPage() {
  const { slug = '' } = useParams();
  const industry = getIndustry(slug);

  useSeo({
    title: industry ? `${industry.title} — Industry` : 'Industry',
    description: industry?.summary,
  });

  if (!industry) return <Navigate to="/industries" replace />;

  const otherIndustries = industries.filter((i) => i.slug !== industry.slug).slice(0, 4);

  return (
    <>
      <PageHero eyebrow="Industries" title={industry.title} lead={industry.heroLead} />

      <Section variant="light">
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Eyebrow>Sector experience</Eyebrow>
            <Typography variant="h3" sx={{ mb: 3 }}>
              {industry.summary}
            </Typography>
            <Typography variant="body1">{industry.experienceBody}</Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ p: { xs: 3.5, md: 4 }, backgroundColor: '#f6f4ee', borderLeft: '3px solid #c9a96e' }}>
              <Typography variant="overline" sx={{ color: '#c9a96e' }}>Focus areas</Typography>
              <Stack spacing={1.5} sx={{ mt: 2 }}>
                {industry.focusAreas.map((f) => (
                  <Box key={f} sx={{ display: 'flex', gap: 1.5 }}>
                    <CheckCircleOutlineIcon sx={{ color: '#c9a96e', mt: '2px' }} fontSize="small" />
                    <Typography sx={{ fontWeight: 500 }}>{f}</Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Section>

      <Section variant="tinted">
        <Box sx={{ maxWidth: 720, mb: { xs: 4, md: 6 } }}>
          <Eyebrow>How we help in this sector</Eyebrow>
          <Typography variant="h2">Apply our services to {industry.title.toLowerCase()}.</Typography>
        </Box>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {services.map((s) => (
            <Grid key={s.slug} size={{ xs: 12, md: 4 }}>
              <Box
                component={RouterLink}
                to={`/services/${s.slug}`}
                sx={{
                  display: 'block',
                  height: '100%',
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
                <Typography variant="h5" sx={{ mb: 1 }}>{s.title}</Typography>
                <Typography variant="body2">{s.summary}</Typography>
                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1, color: '#c9a96e', fontWeight: 600, fontSize: '0.9rem' }}>
                  Learn more <ArrowForwardIcon fontSize="small" />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Section>

      <Section variant="light">
        <Eyebrow>Other Sectors</Eyebrow>
        <Typography variant="h3" sx={{ mb: 4 }}>Related industry experience.</Typography>
        <Grid container spacing={{ xs: 2, md: 3 }}>
          {otherIndustries.map((o) => (
            <Grid key={o.slug} size={{ xs: 12, sm: 6, md: 3 }}>
              <Button
                component={RouterLink}
                to={`/industries/${o.slug}`}
                variant="outlined"
                fullWidth
                endIcon={<ArrowForwardIcon />}
                sx={{ justifyContent: 'space-between', py: 2, textAlign: 'left' }}
              >
                {o.shortLabel}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Section>

      <CallToAction
        title={`Have a project in ${industry.title.toLowerCase()}?`}
        body="Tell us about it. We will respond personally with whether and how we can help."
      />
    </>
  );
}
