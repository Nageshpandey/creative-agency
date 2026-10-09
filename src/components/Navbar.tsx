'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import BookingModal from '@/components/BookingModal';

const navItems = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'SERVICES', href: '/services' },
  { label: 'SOLUTIONS', href: '/solutions' },
  { label: 'WORK', href: '/work' },
  { label: 'LATEST BLOG', href: '/blogs/latest' },
  { label: 'BLOGS', href: '/blogs' },
  { label: 'FAQ', href: '/faq' },
  { label: 'CONTACT', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1.5 }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: '#D02020',
                  border: '3px solid #121212',
                  boxShadow: '3px 3px 0px #121212',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box sx={{ width: 14, height: 14, backgroundColor: '#F0C020', border: '2px solid #121212' }} />
              </Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  textTransform: 'uppercase',
                  color: '#121212',
                }}
              >
                CODE MINERALS
              </Typography>
            </Box>
          </Link>

          {/* Desktop Navigation Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.label} href={item.href} style={{ textDecoration: 'none' }}>
                  <Button
                    sx={{
                      color: '#121212',
                      fontWeight: 700,
                      fontSize: { md: '0.78rem', lg: '0.85rem' },
                      letterSpacing: '0.04em',
                      px: { md: 1.2, lg: 1.8 },
                      py: 0.8,
                      border: isActive ? '3px solid #121212' : '3px solid transparent',
                      backgroundColor: isActive ? '#F0C020' : 'transparent',
                      boxShadow: isActive ? '3px 3px 0px #121212' : 'none',
                      '&:hover': {
                        backgroundColor: '#E0E0E0',
                        border: '3px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </Box>

          {/* Primary CTA & Mobile Menu Toggle */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                color="primary"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  px: 3,
                  py: 1.2,
                  fontSize: '0.85rem',
                }}
              >
                START A PROJECT
              </Button>
            </Link>

            <IconButton
              color="inherit"
              aria-label="open mobile navigation menu"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                display: { md: 'none' },
                border: '3px solid #121212',
                backgroundColor: '#F0C020',
                boxShadow: '3px 3px 0px #121212',
                borderRadius: 0,
                p: 1,
              }}
            >
              <MenuIcon sx={{ color: '#121212' }} />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          paper: {
            sx: {
              width: 300,
              backgroundColor: '#F0F0F0',
              borderLeft: '4px solid #121212',
              p: 3,
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 900 }}>
            CODE MINERALS
          </Typography>
          <IconButton
            onClick={handleDrawerToggle}
            sx={{ border: '3px solid #121212', backgroundColor: '#ffffff', borderRadius: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <Link href={item.href} style={{ textDecoration: 'none', width: '100%' }} onClick={handleDrawerToggle}>
                <ListItemButton
                  sx={{
                    border: '3px solid #121212',
                    backgroundColor: pathname === item.href ? '#D02020' : '#ffffff',
                    color: pathname === item.href ? '#ffffff' : '#121212',
                    boxShadow: '4px 4px 0px #121212',
                    py: 1.5,
                  }}
                >
                  <Typography sx={{ fontWeight: 900, fontSize: '1rem', letterSpacing: '0.05em' }}>
                    {item.label}
                  </Typography>
                </ListItemButton>
              </Link>
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: 4 }}>
          <Link href="/contact" style={{ textDecoration: 'none' }} onClick={handleDrawerToggle}>
            <Button variant="contained" color="warning" fullWidth endIcon={<ArrowForwardIcon />}>
              START A PROJECT
            </Button>
          </Link>
        </Box>
      </Drawer>
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </AppBar>
  );
}
