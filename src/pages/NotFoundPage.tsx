import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import Eyebrow from '../components/common/Eyebrow';
import { useSeo } from '../hooks/useSeo';

export default function NotFoundPage() {
  useSeo({ title: 'Page not found', description: 'The page you were looking for could not be found.' });

  return (
    <Box sx={{ pt: { xs: 16, md: 22 }, pb: { xs: 10, md: 14 }, backgroundColor: '#f6f4ee' }}>
      <Container>
        <Box sx={{ maxWidth: 720 }}>
          <Eyebrow>404</Eyebrow>
          <Typography variant="h1" sx={{ mb: 3 }}>This page is off the map.</Typography>
          <Typography variant="body1" sx={{ mb: 4 }}>
            The page you were looking for has either moved or never existed. Use the links below to get back on
            track.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={RouterLink} to="/" variant="contained" size="large">Back to home</Button>
            <Button component={RouterLink} to="/services" variant="outlined" size="large">View services</Button>
            <Button component={RouterLink} to="/contact" variant="outlined" size="large">Contact us</Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
