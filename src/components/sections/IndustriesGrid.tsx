import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import OilBarrelIcon from '@mui/icons-material/OilBarrel';
import ConstructionIcon from '@mui/icons-material/Construction';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import StorageIcon from '@mui/icons-material/Storage';
import ParkIcon from '@mui/icons-material/Park';
import EngineeringIcon from '@mui/icons-material/Engineering';
import ApartmentIcon from '@mui/icons-material/Apartment';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import Eyebrow from '../common/Eyebrow';
import Section from './Section';
import { industries } from '../../data/industries';

const iconMap = {
  OilBarrel: OilBarrelIcon,
  Construction: ConstructionIcon,
  PrecisionManufacturing: PrecisionManufacturingIcon,
  Storage: StorageIcon,
  Park: ParkIcon,
  Engineering: EngineeringIcon,
  Apartment: ApartmentIcon,
  AccountTree: AccountTreeIcon,
};

interface Props {
  variant?: 'light' | 'tinted';
  showIntro?: boolean;
}

export default function IndustriesGrid({ variant = 'tinted', showIntro = true }: Props) {
  return (
    <Section variant={variant} id="industries">
      {showIntro && (
        <Box sx={{ maxWidth: 720, mb: { xs: 5, md: 8 } }}>
          <Eyebrow>Sector Experience</Eyebrow>
          <Typography variant="h2" sx={{ mb: 3 }}>Industries</Typography>
          <Typography variant="body1">
            Deep domain knowledge across the sectors where sustainable technologies are making the greatest impact.
          </Typography>
        </Box>
      )}

      <Grid container spacing={{ xs: 2, md: 3 }}>
        {industries.map((i) => {
          const Icon = iconMap[i.icon];
          return (
            <Grid key={i.slug} size={{ xs: 6, sm: 4, md: 3 }}>
              <Box
                component={RouterLink}
                to={`/industries/${i.slug}`}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  height: '100%',
                  p: { xs: 2.5, md: 3 },
                  borderRadius: 1,
                  backgroundColor: '#fff',
                  border: '1px solid rgba(11,31,58,0.08)',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'transform .2s ease, box-shadow .2s ease, border-color .2s ease, background-color .2s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 14px 30px -18px rgba(11,31,58,0.25)',
                    borderColor: 'rgba(201,169,110,0.6)',
                    '& .label': { color: '#c9a96e' },
                  },
                }}
              >
                <Box sx={{ color: '#0b1f3a', mb: 1.5 }}>
                  <Icon fontSize="medium" />
                </Box>
                <Typography
                  className="label"
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    lineHeight: 1.35,
                    color: 'text.primary',
                    transition: 'color .2s ease',
                  }}
                >
                  {i.shortLabel}
                </Typography>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Section>
  );
}
