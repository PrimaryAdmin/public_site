import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Logo from '../common/Logo';
import { services } from '../../data/services';
import { industries } from '../../data/industries';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menu, setMenu] = useState<{ key: 'services' | 'industries'; el: HTMLElement } | null>(null);
  const onHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenu(null);
    setDrawerOpen(false);
  }, [location.pathname]);

  const transparent = onHome && !scrolled;
  const fg = transparent ? '#ffffff' : '#0b1f3a';

  const openMenu = (key: 'services' | 'industries') => (e: React.MouseEvent<HTMLElement>) =>
    setMenu({ key, el: e.currentTarget });
  const closeMenu = () => setMenu(null);

  type DropdownItem = { label: string; key: 'services' | 'industries'; items: { label: string; to: string }[] };
  type LinkItem = { label: string; to: string };
  const navItems: (DropdownItem | LinkItem)[] = [
    { label: 'Services', key: 'services', items: services.map((s) => ({ label: s.title, to: `/services/${s.slug}` })) },
    { label: 'Industries', key: 'industries', items: industries.map((i) => ({ label: i.title, to: `/industries/${i.slug}` })) },
    { label: 'Approach', to: '/approach' },
    { label: 'About', to: '/about' },
  ];

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: transparent ? 'transparent' : 'rgba(255,255,255,0.96)',
          backdropFilter: transparent ? 'none' : 'saturate(180%) blur(8px)',
          borderBottom: transparent ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(11,31,58,0.08)',
          transition: 'background-color .25s ease, border-color .25s ease',
          color: fg,
        }}
      >
        <Container>
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 80 }, gap: 2 }}>
            <Logo light={transparent} />
            <Box sx={{ flex: 1 }} />
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              {navItems.map((item) =>
                'items' in item ? (
                  <Button
                    key={item.key}
                    onClick={openMenu(item.key)}
                    endIcon={<KeyboardArrowDownIcon />}
                    sx={{ color: fg, '&:hover': { color: '#c9a96e', backgroundColor: 'transparent' } }}
                  >
                    {item.label}
                  </Button>
                ) : (
                  <Button
                    key={item.label}
                    component={RouterLink}
                    to={item.to}
                    sx={{
                      color: fg,
                      '&:hover': { color: '#c9a96e', backgroundColor: 'transparent' },
                      ...(location.pathname.startsWith(item.to) && item.to !== '/' ? { color: '#c9a96e' } : {}),
                    }}
                  >
                    {item.label}
                  </Button>
                ),
              )}
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate('/contact')}
                sx={{
                  ml: 2,
                  ...(transparent
                    ? { backgroundColor: '#c9a96e', color: '#0b1f3a', '&:hover': { backgroundColor: '#e0c590' } }
                    : {}),
                }}
              >
                Contact
              </Button>
            </Box>
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' }, color: fg }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Menu
        anchorEl={menu?.el}
        open={Boolean(menu)}
        onClose={closeMenu}
        slotProps={{
          list: { sx: { py: 1, minWidth: 280 } },
          paper: { sx: { mt: 1, borderRadius: 1, border: '1px solid rgba(11,31,58,0.08)' } },
        }}
      >
        {(menu?.key === 'services' ? services : industries).map((entry) => (
          <MenuItem
            key={entry.slug}
            component={RouterLink}
            to={`/${menu?.key}/${entry.slug}`}
            sx={{ py: 1.25, px: 2.5, '&:hover': { backgroundColor: 'rgba(11,31,58,0.04)', color: '#c9a96e' } }}
          >
            <ListItemText
              primary={entry.title}
              slotProps={{ primary: { sx: { fontWeight: 600 } } }}
            />
          </MenuItem>
        ))}
      </Menu>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{ paper: { sx: { width: 320 } } }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Logo />
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close menu"><CloseIcon /></IconButton>
        </Box>
        <List sx={{ px: 1 }}>
          <ListItemButton component={RouterLink} to="/"><ListItemText primary="Home" /></ListItemButton>
          <ListItemButton component={RouterLink} to="/services"><ListItemText primary="Services" /></ListItemButton>
          {services.map((s) => (
            <ListItemButton key={s.slug} component={RouterLink} to={`/services/${s.slug}`} sx={{ pl: 4 }}>
              <ListItemText primary={s.title} slotProps={{ primary: { variant: 'body2' } }} />
            </ListItemButton>
          ))}
          <ListItemButton component={RouterLink} to="/industries"><ListItemText primary="Industries" /></ListItemButton>
          {industries.map((i) => (
            <ListItemButton key={i.slug} component={RouterLink} to={`/industries/${i.slug}`} sx={{ pl: 4 }}>
              <ListItemText primary={i.title} slotProps={{ primary: { variant: 'body2' } }} />
            </ListItemButton>
          ))}
          <ListItemButton component={RouterLink} to="/approach"><ListItemText primary="Approach" /></ListItemButton>
          <ListItemButton component={RouterLink} to="/about"><ListItemText primary="About" /></ListItemButton>
        </List>
        <Box sx={{ p: 2, mt: 'auto' }}>
          <Button fullWidth variant="contained" component={RouterLink} to="/contact">
            Contact
          </Button>
          <Typography variant="caption" sx={{ display: 'block', mt: 2, color: 'text.secondary' }}>
            Outbridge Global — Market Entry for Sustainable Technologies
          </Typography>
        </Box>
      </Drawer>
    </>
  );
}
