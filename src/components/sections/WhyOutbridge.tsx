import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Eyebrow from '../common/Eyebrow';
import Section from './Section';

const tenets = [
  {
    title: 'A guide, not an advisor.',
    body:
      'We position ourselves as a conduit — a practical guide who has walked the terrain — rather than a professional advisor handing over a report. The work happens on the project, not in the deck.',
  },
  {
    title: 'Built on hands-on delivery.',
    body:
      'Our perspective comes from 16+ years inside oil & gas, mining, manufacturing, infrastructure, and ICI projects — including EPC and P3 delivery models — not from theory.',
  },
  {
    title: 'Aligned to sustainable outcomes.',
    body:
      'We work with companies whose technologies make industry cleaner, leaner, and more circular — and we structure engagements so success is measured by their outcomes, not our hours.',
  },
];

export default function WhyOutbridge() {
  return (
    <Section variant="tinted">
      <Grid container spacing={{ xs: 5, md: 8 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Eyebrow>Why Outbridge Global</Eyebrow>
          <Typography variant="h3" sx={{ mb: 3 }}>
            Sustainable technology companies don't need another advisor. They need a guide who knows the terrain.
          </Typography>
          <Typography variant="body1">
            With 16+ years across oil & gas, mining, heavy civil infrastructure, ICI, advanced manufacturing, data
            center construction, and EPC/P3 delivery models, we understand the practical realities of bringing new
            technologies to market. We connect you with the right partners, navigate the regulatory landscape, and
            help your project deliver on its promise.
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            {tenets.map((t, idx) => (
              <Box
                key={t.title}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '40px 1fr', md: '60px 1fr' },
                  alignItems: 'baseline',
                  gap: 2,
                  pb: 3.5,
                  borderBottom: idx < tenets.length - 1 ? '1px solid rgba(11,31,58,0.1)' : 'none',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Source Serif 4", Georgia, serif',
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                    color: '#c9a96e',
                  }}
                >
                  0{idx + 1}
                </Typography>
                <Box>
                  <Typography variant="h5" sx={{ mb: 1 }}>{t.title}</Typography>
                  <Typography variant="body2">{t.body}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Section>
  );
}
