import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import PageHero from '../components/sections/PageHero';
import Section from '../components/sections/Section';
import Eyebrow from '../components/common/Eyebrow';
import TrackRecord from '../components/sections/TrackRecord';
import CallToAction from '../components/sections/CallToAction';
import { useSeo } from '../hooks/useSeo';

const principles = [
  {
    title: 'Conduit, not consultant.',
    body:
      'We do not position ourselves as professional advisors. Our role is to guide — to open doors, surface practical realities, and connect our clients to the people and processes that actually move projects forward.',
  },
  {
    title: 'Project-first.',
    body:
      'We organise around the project, not around a billable practice. Engagements are scoped against the decisions and milestones that actually matter to clients.',
  },
  {
    title: 'Sector-deep.',
    body:
      'Our value comes from working inside specific industries — from oil and gas to advanced manufacturing — long enough to know how they really get things built.',
  },
  {
    title: 'Quietly accountable.',
    body:
      'We are most useful when we are inside the project, sleeves rolled up, focused on the next decision the team needs to make. The work speaks louder than the deck.',
  },
];

export default function AboutPage() {
  useSeo({
    title: 'About Outbridge Global',
    description:
      'Outbridge Global is a market-entry guide for sustainable technology companies, drawing on 16+ years of project delivery experience across heavy industry, infrastructure, and advanced manufacturing.',
  });

  return (
    <>
      <PageHero
        eyebrow="About"
        title="A practical guide for sustainable technology companies."
        lead="We are a small, senior team built around 16+ years of hands-on project delivery — across the industries where sustainable technologies are now scaling."
      />

      <Section variant="light">
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Eyebrow>Our Story</Eyebrow>
            <Typography variant="h3" sx={{ mb: 3 }}>
              Built from the project side, not the boardroom.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="body1" sx={{ mb: 2.5 }}>
              Outbridge Global was founded on a simple observation: sustainable technology companies entering new
              markets do not need another advisory firm with a generic playbook. They need someone who has stood on
              project sites in the relevant sectors, navigated the contracting models, and built the kinds of
              relationships that determine whether a facility actually gets built.
            </Typography>
            <Typography variant="body1" sx={{ mb: 2.5 }}>
              Our experience spans oil & gas, mining, heavy civil infrastructure, ICI construction, advanced
              manufacturing — including fuel cell technology — and data center construction. We have worked inside
              EPC and P3 delivery models, on both the owner side and alongside contractors. That breadth lets us
              translate quickly between sectors and sit comfortably in the rooms where decisions actually get made.
            </Typography>
            <Typography variant="body1">
              We chose the name Outbridge deliberately. A bridge is not a destination — it is a way across. Our
              clients are the ones doing important work; our role is simply to help them reach the other side
              faster, with fewer surprises.
            </Typography>
          </Grid>
        </Grid>
      </Section>

      <Section variant="tinted">
        <Box sx={{ maxWidth: 720, mb: { xs: 5, md: 7 } }}>
          <Eyebrow>How We Work</Eyebrow>
          <Typography variant="h2" sx={{ mb: 3 }}>
            Four principles that shape every engagement.
          </Typography>
        </Box>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          {principles.map((p, idx) => (
            <Grid key={p.title} size={{ xs: 12, sm: 6 }}>
              <Box
                sx={{
                  height: '100%',
                  p: { xs: 3.5, md: 4.5 },
                  backgroundColor: '#fff',
                  border: '1px solid rgba(11,31,58,0.08)',
                  borderRadius: 1,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Source Serif 4", Georgia, serif',
                    color: '#c9a96e',
                    fontSize: '1.1rem',
                    mb: 1.5,
                  }}
                >
                  0{idx + 1}
                </Typography>
                <Typography variant="h5" sx={{ mb: 1.5 }}>{p.title}</Typography>
                <Typography variant="body2">{p.body}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Section>

      <TrackRecord />

      <Section variant="light">
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Eyebrow>Experience</Eyebrow>
            <Typography variant="h3" sx={{ mb: 3 }}>
              Where we have worked.
            </Typography>
            <Typography variant="body1">
              Project experience built up across multiple delivery models, jurisdictions, and project scales — the
              foundation we draw on when guiding sustainable technology companies into new markets.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2.5 }}>
              {[
                'Oil & gas major capital projects',
                'Mining and minerals processing',
                'Advanced manufacturing — fuel cell facilities',
                'Data center construction programs',
                'Heavy civil infrastructure delivery',
                'ICI construction across multiple sectors',
                'EPC, EPCM and design-build models',
                'P3 (public-private partnership) structures',
                'Sustainable building and construction',
              ].map((item) => (
                <Box
                  key={item}
                  sx={{
                    p: 2.5,
                    borderLeft: '2px solid #c9a96e',
                    backgroundColor: '#f6f4ee',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Section>

      <CallToAction
        title="Want to see how we'd approach your market entry?"
        body="A short conversation is usually the fastest way to find out whether we are a useful fit for your project."
        primaryLabel="Get in Touch"
      />
    </>
  );
}
