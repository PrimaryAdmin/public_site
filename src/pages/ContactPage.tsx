import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PublicIcon from '@mui/icons-material/Public';
import ScheduleIcon from '@mui/icons-material/Schedule';
import PageHero from '../components/sections/PageHero';
import Section from '../components/sections/Section';
import Eyebrow from '../components/common/Eyebrow';
import { useSeo } from '../hooks/useSeo';
import { services } from '../data/services';

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const initial: FormState = { name: '', email: '', company: '', service: '', message: '' };

export default function ContactPage() {
  useSeo({
    title: 'Contact',
    description:
      'Get in touch with Outbridge Global about market entry, project guidance, or partnership support for your sustainable technology venture.',
  });

  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const update = (field: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter an email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.';
    if (!form.message.trim() || form.message.trim().length < 20)
      next.message = 'A short paragraph (20+ characters) helps us respond well.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Replace with API endpoint when available. For now, open a pre-populated email.
    const subject = encodeURIComponent(`Outbridge Global enquiry — ${form.company || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nInterested in: ${form.service}\n\n${form.message}`,
    );
    window.location.href = `mailto:hello@outbridgeglobal.com?subject=${subject}&body=${body}`;
    setStatus('success');
    setForm(initial);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your market entry."
        lead="Share what you are trying to build and where. We respond personally — usually within two business days."
      />

      <Section variant="light">
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Eyebrow>Direct</Eyebrow>
            <Typography variant="h3" sx={{ mb: 3 }}>
              We prefer real conversations to forms.
            </Typography>
            <Typography variant="body1" sx={{ mb: 4 }}>
              If you would rather talk than type, write to us directly and we will set up a short call. The form on
              this page is just there for your convenience.
            </Typography>

            <Stack spacing={2.5}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <EmailOutlinedIcon sx={{ color: '#c9a96e' }} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>Email</Typography>
                  <Link href="mailto:hello@outbridgeglobal.com" underline="hover">
                    hello@outbridgeglobal.com
                  </Link>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <PublicIcon sx={{ color: '#c9a96e' }} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>Geography</Typography>
                  <Typography variant="body2">North America, with international engagements case-by-case.</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <ScheduleIcon sx={{ color: '#c9a96e' }} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>Response time</Typography>
                  <Typography variant="body2">Typically within two business days.</Typography>
                </Box>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              component="form"
              onSubmit={onSubmit}
              sx={{ p: { xs: 3, md: 5 }, backgroundColor: '#f6f4ee', borderRadius: 1 }}
              noValidate
            >
              {status === 'success' && (
                <Alert severity="success" sx={{ mb: 3 }}>
                  Thanks — your email client should now be open. We will be in touch shortly.
                </Alert>
              )}

              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth required label="Your name" value={form.name}
                    error={!!errors.name} helperText={errors.name}
                    onChange={(e) => update('name')(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth required type="email" label="Email" value={form.email}
                    error={!!errors.email} helperText={errors.email}
                    onChange={(e) => update('email')(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Company" value={form.company}
                    onChange={(e) => update('company')(e.target.value)} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel id="service-select">Interested in</InputLabel>
                    <Select
                      labelId="service-select" label="Interested in" value={form.service}
                      onChange={(e) => update('service')(e.target.value)}
                    >
                      <MenuItem value=""><em>Not sure yet</em></MenuItem>
                      {services.map((s) => (
                        <MenuItem key={s.slug} value={s.title}>{s.title}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth required multiline minRows={5} label="Tell us about your project"
                    value={form.message} error={!!errors.message} helperText={errors.message}
                    onChange={(e) => update('message')(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Button type="submit" variant="contained" size="large" sx={{ minWidth: 180 }}>
                    Send message
                  </Button>
                  <Typography variant="caption" sx={{ display: 'block', mt: 2, color: 'text.secondary' }}>
                    By submitting, you agree to be contacted about your enquiry. We do not share your information.
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Section>
    </>
  );
}
