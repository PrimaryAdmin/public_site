import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GroupsIcon from '@mui/icons-material/Groups';
import EngineeringIcon from '@mui/icons-material/Engineering';
import HandshakeIcon from '@mui/icons-material/Handshake';
import Eyebrow from '../common/Eyebrow';
import Section from './Section';
import { services } from '../../data/services';

const iconFor = (slug: string) => {
  if (slug === 'project-management') return <GroupsIcon fontSize="large" />;
  if (slug === 'technology-guidance') return <EngineeringIcon fontSize="large" />;
  return <HandshakeIcon fontSize="large" />;
};

export default function ServicesOverview() {
  return (
    <Section variant="light" id="services">
      <Box sx={{ maxWidth: 720, mb: { xs: 5, md: 8 } }}>
        <Eyebrow>What We Do</Eyebrow>
        <Typography variant="h2" sx={{ mb: 3 }}>Services</Typography>
        <Typography variant="body1">
          Three focused service lines designed to help sustainable technology companies enter and succeed in new
          markets.
        </Typography>
      </Box>

      <Grid container spacing={{ xs: 3, md: 4 }}>
        {services.map((s) => (
          <Grid key={s.slug} size={{ xs: 12, md: 4 }}>
            <Box
              component={RouterLink}
              to={`/services/${s.slug}`}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                p: { xs: 3.5, md: 4 },
                borderRadius: 1,
                backgroundColor: '#fff',
                border: '1px solid rgba(11,31,58,0.1)',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'transform .2s ease, box-shadow .2s ease, border-color .2s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 18px 40px -20px rgba(11,31,58,0.25)',
                  borderColor: 'rgba(201,169,110,0.6)',
                  '& .arrow': { transform: 'translateX(4px)', color: '#c9a96e' },
                },
              }}
            >
              <Box sx={{ color: '#c9a96e', mb: 2.5 }}>{iconFor(s.slug)}</Box>
              <Typography variant="h5" sx={{ mb: 1.5 }}>{s.title}</Typography>
              <Typography variant="body2" sx={{ flex: 1 }}>
                {s.summary}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 3, color: 'text.primary', fontWeight: 600, fontSize: '0.9rem' }}>
                Learn more
                <ArrowForwardIcon fontSize="small" className="arrow" sx={{ transition: 'transform .2s ease, color .2s ease' }} />
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
