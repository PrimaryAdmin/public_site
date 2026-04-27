import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import RecyclingIcon from '@mui/icons-material/Recycling';
import BoltIcon from '@mui/icons-material/Bolt';
import Eyebrow from '../common/Eyebrow';
import Section from './Section';

const profiles = [
  {
    icon: <RecyclingIcon />,
    title: 'Circular Economy Innovators',
    body:
      'Companies building the infrastructure of a circular economy — recycling rare earths, recovering critical minerals, and closing material loops. We help them navigate the construction, regulatory, and partnership landscape required to scale their operations.',
  },
  {
    icon: <BoltIcon />,
    title: 'Clean Technology Pioneers',
    body:
      'Companies commercialising breakthrough clean energy and sustainable process technologies. We guide them through facility construction, manufacturing scale-up, and the strategic partnerships that unlock new markets.',
  },
];

export default function TargetAudience() {
  return (
    <Section variant="light">
      <Box sx={{ maxWidth: 720, mb: { xs: 5, md: 8 } }}>
        <Eyebrow>Who We Help</Eyebrow>
        <Typography variant="h2" sx={{ mb: 3 }}>
          Built for sustainable technology innovators.
        </Typography>
        <Typography variant="body1">
          We work with companies developing breakthrough sustainable technologies who need practical guidance to
          enter and succeed in industrial markets.
        </Typography>
      </Box>

      <Grid container spacing={{ xs: 3, md: 4 }}>
        {profiles.map((p) => (
          <Grid key={p.title} size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                height: '100%',
                p: { xs: 4, md: 5 },
                borderRadius: 1,
                backgroundColor: '#f6f4ee',
                borderLeft: '3px solid #c9a96e',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
                <Box sx={{ color: '#c9a96e', display: 'inline-flex' }}>{p.icon}</Box>
                <Typography variant="h5">{p.title}</Typography>
              </Box>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                {p.body}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
