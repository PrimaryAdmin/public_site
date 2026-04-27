import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Eyebrow from '../common/Eyebrow';

export default function Hero() {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: '88vh', md: '100vh' },
        display: 'flex',
        alignItems: 'center',
        color: '#fff',
        overflow: 'hidden',
        backgroundColor: '#0b1f3a',
      }}
    >
      {/* gradient + subtle topo texture */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(1200px 600px at 80% 20%, rgba(201,169,110,0.18), transparent 60%),' +
            'radial-gradient(900px 500px at 10% 90%, rgba(26,51,87,0.6), transparent 60%),' +
            'linear-gradient(135deg, #06132a 0%, #0b1f3a 55%, #1a3357 100%)',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          backgroundImage:
            'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'600\' height=\'600\' viewBox=\'0 0 600 600\'><g fill=\'none\' stroke=\'%23ffffff\' stroke-width=\'0.6\'><path d=\'M0 500 C 150 460 250 430 300 380 C 350 330 450 320 600 360\'/><path d=\'M0 440 C 150 410 270 380 320 330 C 380 280 480 260 600 300\'/><path d=\'M0 380 C 160 360 280 320 340 280 C 410 230 510 200 600 240\'/><path d=\'M0 320 C 170 310 290 270 360 230 C 430 190 530 150 600 180\'/></g></svg>")',
          backgroundSize: '900px 900px',
        }}
      />

      <Container sx={{ position: 'relative', py: { xs: 14, md: 18 } }}>
        <Box sx={{ maxWidth: 880 }}>
          <Eyebrow light>Outbridge Global</Eyebrow>
          <Typography variant="h1" sx={{ color: '#fff', mb: 3 }}>
            Your bridge to new markets.
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1.125rem', md: '1.375rem' },
              lineHeight: 1.55,
              color: 'rgba(255,255,255,0.82)',
              maxWidth: 720,
              mb: 5,
            }}
          >
            We help sustainable technology companies navigate international market entry — with practical guidance,
            strategic partnerships, and hands-on project delivery support.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              component={RouterLink}
              to="/services"
              size="large"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                backgroundColor: '#c9a96e',
                color: '#0b1f3a',
                '&:hover': { backgroundColor: '#e0c590' },
              }}
            >
              Our Services
            </Button>
            <Button
              component={RouterLink}
              to="/contact"
              size="large"
              variant="outlined"
              sx={{
                color: '#fff',
                borderColor: 'rgba(255,255,255,0.4)',
                '&:hover': { borderColor: '#fff', backgroundColor: 'rgba(255,255,255,0.06)' },
              }}
            >
              Get in Touch
            </Button>
          </Stack>
        </Box>
      </Container>

      {/* scroll cue */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(255,255,255,0.5)',
          fontSize: '0.7rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          display: { xs: 'none', md: 'block' },
        }}
      >
        Scroll
      </Box>
    </Box>
  );
}
