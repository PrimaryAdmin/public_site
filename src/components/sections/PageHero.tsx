import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Eyebrow from '../common/Eyebrow';

interface Props {
  eyebrow: string;
  title: string;
  lead?: string;
}

export default function PageHero({ eyebrow, title, lead }: Props) {
  return (
    <Box
      sx={{
        position: 'relative',
        pt: { xs: 16, md: 22 },
        pb: { xs: 8, md: 12 },
        color: '#fff',
        backgroundColor: '#0b1f3a',
        overflow: 'hidden',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(800px 400px at 90% 0%, rgba(201,169,110,0.18), transparent 60%),' +
            'linear-gradient(135deg, #06132a 0%, #0b1f3a 60%, #142a4a 100%)',
        }}
      />
      <Container sx={{ position: 'relative' }}>
        <Box sx={{ maxWidth: 860 }}>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <Typography variant="h1" sx={{ color: '#fff', mb: lead ? 3 : 0, fontSize: { xs: '2.25rem', md: '3.25rem' } }}>
            {title}
          </Typography>
          {lead && (
            <Typography
              sx={{
                fontSize: { xs: '1.05rem', md: '1.25rem' },
                lineHeight: 1.6,
                color: 'rgba(255,255,255,0.82)',
                maxWidth: 720,
              }}
            >
              {lead}
            </Typography>
          )}
        </Box>
      </Container>
    </Box>
  );
}
