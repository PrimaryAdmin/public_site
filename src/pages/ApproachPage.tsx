import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import PageHero from '../components/sections/PageHero';
import Section from '../components/sections/Section';
import Eyebrow from '../components/common/Eyebrow';
import CallToAction from '../components/sections/CallToAction';
import { useSeo } from '../hooks/useSeo';

const phases = [
  {
    label: 'Phase 01',
    title: 'Listen & Frame',
    body:
      'We start by understanding the technology, the commercial ambition, and the constraints. The output is a tight framing of the actual problem to solve — not a generic engagement scope.',
    items: ['Stakeholder conversations', 'Technology and project review', 'Constraints and risks register', 'Success criteria agreed in writing'],
  },
  {
    label: 'Phase 02',
    title: 'Map the Terrain',
    body:
      'We translate the local market into something the team can act on: who the players are, how things actually get built, where the regulatory friction lives, and what the realistic timelines look like.',
    items: ['Market and ecosystem map', 'Permitting and regulatory pathway', 'Delivery model options', 'Partner and contractor longlist'],
  },
  {
    label: 'Phase 03',
    title: 'Build the Path',
    body:
      'We help shape the route — sequencing, partnerships, and contracting — and then bring it down to the practical playbook the team needs to execute against.',
    items: ['Recommended path memo', 'Partnership and JV options', 'Procurement strategy', 'Engagement plan with key stakeholders'],
  },
  {
    label: 'Phase 04',
    title: 'Walk Beside the Project',
    body:
      'We stay close as the project moves into delivery — owner-side oversight, partner introductions, and quiet escalation when something needs to move. We step back as your team is ready.',
    items: ['Owner-side project oversight', 'Schedule, cost and risk tracking', 'Targeted partner introductions', 'Commissioning and handover support'],
  },
];

export default function ApproachPage() {
  useSeo({
    title: 'Our Approach',
    description:
      'A four-phase engagement model that helps sustainable technology companies move from market intent to a delivered project: Listen, Map, Build, Walk.',
  });

  return (
    <>
      <PageHero
        eyebrow="Approach"
        title="A practical, four-phase engagement."
        lead="We are not built to write reports. Our work is structured around the decisions a sustainable technology company actually has to make when entering a new market."
      />

      <Section variant="light">
        {phases.map((p, idx) => (
          <Box
            key={p.label}
            sx={{
              py: { xs: 5, md: 7 },
              borderTop: idx === 0 ? 'none' : '1px solid rgba(11,31,58,0.1)',
            }}
          >
            <Grid container spacing={{ xs: 3, md: 6 }}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Typography variant="overline" sx={{ color: '#c9a96e' }}>
                  {p.label}
                </Typography>
                <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
                  {p.title}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 8 }}>
                <Typography variant="body1" sx={{ mb: 3 }}>
                  {p.body}
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                    gap: 1.5,
                  }}
                >
                  {p.items.map((it) => (
                    <Box
                      key={it}
                      sx={{
                        p: 2,
                        backgroundColor: '#f6f4ee',
                        borderLeft: '2px solid #c9a96e',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        color: 'text.primary',
                      }}
                    >
                      {it}
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Box>
        ))}
      </Section>

      <Section variant="tinted">
        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Eyebrow>How We Engage</Eyebrow>
            <Typography variant="h3" sx={{ mb: 3 }}>
              Engagements that match the problem.
            </Typography>
            <Typography variant="body1">
              Some clients need a tightly scoped market-entry brief. Others need an embedded owner-side guide for
              the lifecycle of a facility build. We structure engagements to match the project — typically as
              short framing sprints, retained advisory, or longer-form project guidance.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {[
                ['Framing Sprint', '2–4 weeks. A focused engagement to test the case for entering a specific market.'],
                ['Retained Guide', 'Ongoing access to senior judgement as decisions, partners, and approvals move forward.'],
                ['Project Guidance', 'Hands-on owner-side support across a single facility build or program of works.'],
              ].map(([title, body]) => (
                <Box
                  key={title}
                  sx={{
                    p: 3,
                    backgroundColor: '#fff',
                    border: '1px solid rgba(11,31,58,0.08)',
                    borderRadius: 1,
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 0.75 }}>{title}</Typography>
                  <Typography variant="body2">{body}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Section>

      <CallToAction
        title="Where are you in your market entry?"
        body="A short conversation usually clarifies whether a framing sprint, a retained guide, or hands-on project support fits best."
      />
    </>
  );
}
