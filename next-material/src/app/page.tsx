"use client";

import { useEffect, useState } from "react";
import { Button, ThemeProvider, createTheme, Box, Typography, Container, Grid, Card, CardContent } from "@mui/material";
import { RocketLaunch, Brush, Smartphone, Code, VerifiedUser, AutoAwesome, Twitter, GitHub, Navigation, Menu, ArrowForward } from "@mui/icons-material";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#3b82f6",
    },
    background: {
      default: "transparent",
      paper: "transparent",
    },
    text: {
      primary: "#f8fafc",
      secondary: "#94a3b8",
    }
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: 'none',
      fontWeight: 500,
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        }
      }
    }
  }
});

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <ThemeProvider theme={darkTheme}>
      <div className="min-h-screen">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>

        {/* Navbar */}
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-solid ${scrolled ? "bg-[#080a0f]/80 backdrop-blur-md border-[var(--glass-border)]" : "border-transparent"}`}>
          <div className="container mx-auto px-6 h-20 flex items-center justify-between">
            <a href="#" className="flex items-center gap-2 text-xl font-bold text-white no-underline">
              <span className="text-[#3b82f6]">◈</span> NexGen
            </a>
            <button className="md:hidden text-white bg-transparent border-none">
              <Menu fontSize="large" />
            </button>
            
            <div className="hidden md:flex gap-8 font-medium text-white">
              <a href="#features" className="text-white/70 hover:text-white transition-colors no-underline">Features</a>
              <a href="#testimonials" className="text-white/70 hover:text-white transition-colors no-underline">Testimonials</a>
              <a href="#pricing" className="text-white/70 hover:text-white transition-colors no-underline">Pricing</a>
            </div>
            
            <div className="hidden md:flex gap-3">
              <Button variant="outlined" sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.2)', py: 1, px: 3 }} className="rounded-xl hover:bg-white/5">Log in</Button>
              <Button variant="contained" sx={{ bgcolor: 'white', color: '#080a0f', py: 1, px: 3, '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }} className="rounded-xl hover:-translate-y-0.5 transition-transform" disableElevation>Start Free</Button>
            </div>
          </div>
        </nav>

        <main>
          <section className="pt-44 pb-24 text-center px-6">
            <div className="container mx-auto flex flex-col items-center">
              
              <div className="inline-flex items-center gap-3 pr-4 pl-1 py-1 rounded-full glass-card mb-8 text-sm font-medium">
                <span className="bg-[#3b82f6]/20 text-[#60a5fa] border border-[#3b82f6]/30 px-3 py-1 rounded-full">New</span>
                <span>Material UI Next.js Starter 1.0</span>
              </div>

              <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, fontWeight: 700, letterSpacing: '-0.02em', mb: 3, maxWidth: 800 }}>
                Fast, responsive pages in the <span className="text-gradient">framework you prefer.</span>
              </Typography>

              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mb: 6, fontWeight: 400 }}>
                Build beautiful, conversion-optimized landing pages with unparalleled speed leveraging customizable Material UI components.
              </Typography>

              <div className="flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto">
                <Button variant="contained" endIcon={<ArrowForward />} sx={{ bgcolor: 'white', color: '#080a0f', py: 1.5, px: 4, fontSize: '1.125rem', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }} className="rounded-xl hover:-translate-y-0.5 transition-transform" disableElevation>
                  Get Started
                </Button>
                <Button variant="outlined" sx={{ color: 'white', borderColor: 'var(--glass-border)', py: 1.5, px: 4, fontSize: '1.125rem' }} className="glass-card hover:bg-white/10 rounded-xl">
                  Explore Features
                </Button>
              </div>

              {/* Code Mockup */}
              <div className="w-full max-w-3xl glass-card text-left overflow-hidden shadow-2xl border-none">
                <div className="flex gap-2 px-4 py-3 border-b border-solid border-[var(--glass-border)] bg-white/5">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                </div>
                <div className="p-0 leading-none">
                  <img src="/assets/hero_app_mockup.png" alt="Hero Mockup" className="w-full h-auto block" />
                </div>
              </div>

            </div>
          </section>

          {/* Features */}
          <section className="py-24" id="features">
            <Container>
              <Box textAlign="center" mb={8}>
                <Typography variant="h3" fontWeight={700} mb={2}>Designed for excellence</Typography>
                <Typography variant="h6" color="text.secondary">Everything you need to showcase your product perfectly.</Typography>
              </Box>

              <Grid container spacing={4}>
                {[
                  { icon: RocketLaunch, title: "Lightning Fast", desc: "Built with Next.js App Router for optimal rendering and caching performance." },
                  { icon: Brush, title: "Premium Aesthetics", desc: "Material UI themes overridden to deliver exquisite, premium look." },
                  { icon: Smartphone, title: "Fully Responsive", desc: "Responsive layout breakpoints executed flawlessly across all devices." },
                  { icon: Code, title: "Clean Code", desc: "Highly structured Material UI React components make maintenance simple." },
                  { icon: VerifiedUser, title: "SEO Optimized", desc: "Next.js metadata API provides robust options to maximize search visibility." },
                  { icon: AutoAwesome, title: "Micro-interactions", desc: "Built-in MUI ripple effects and transition animations delight users." }
                ].map((ft, i) => (
                  <Grid item xs={12} md={6} lg={4} key={i}>
                    <Card sx={{ height: '100%' }} className="glass-card hover-lift shadow-none bg-transparent text-white text-left p-2 border-0">
                      <CardContent>
                        <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', mb: 3 }}>
                          <ft.icon sx={{ color: '#60a5fa' }} />
                        </Box>
                        <Typography variant="h6" fontWeight={700} mb={1.5}>{ft.title}</Typography>
                        <Typography color="text.secondary">{ft.desc}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Container>
          </section>

          {/* CTA */}
          <section className="py-24">
            <Container>
              <div className="cta-box-gradient glass-card text-center py-20 px-8 border-none">
                <div className="relative z-10">
                  <Typography variant="h3" fontWeight={700} mb={2}>Ready to launch your next project?</Typography>
                  <Typography variant="h6" color="text.secondary" mb={5}>Start building with our premium landing page kit today.</Typography>
                  <Button variant="contained" size="large" sx={{ bgcolor: 'white', color: '#080a0f', py: 1.5, px: 5, fontSize: '1.125rem', borderRadius: 3, '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }} className="hover:-translate-y-0.5 transition-transform" disableElevation>
                    Get Full Access
                  </Button>
                </div>
              </div>
            </Container>
          </section>
        </main>

        {/* Footer */}
        <footer className="pt-16 pb-8 border-t border-solid border-[var(--glass-border)] bg-black/20">
          <Container>
            <Grid container spacing={6} mb={8}>
              <Grid item xs={12} lg={4}>
                <a href="#" className="flex items-center gap-2 text-xl font-bold mb-4 text-white no-underline">
                  <span className="text-[#3b82f6]">◈</span> NexGen
                </a>
                <Typography color="text.secondary" sx={{ maxWidth: 300 }}>Building the future of the web, one component at a time.</Typography>
              </Grid>
              
              <Grid item xs={6} sm={4} lg={2}>
                <Typography fontWeight={700} mb={3}>Product</Typography>
                <div className="flex flex-col gap-3">
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">Features</a>
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">Pricing</a>
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">Changelog</a>
                </div>
              </Grid>
              <Grid item xs={6} sm={4} lg={2}>
                <Typography fontWeight={700} mb={3}>Company</Typography>
                <div className="flex flex-col gap-3">
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">About</a>
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">Blog</a>
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">Contact</a>
                </div>
              </Grid>
              <Grid item xs={6} sm={4} lg={2}>
                <Typography fontWeight={700} mb={3}>Legal</Typography>
                <div className="flex flex-col gap-3">
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">Privacy Policy</a>
                  <a href="#" className="text-white/70 hover:text-white transition-colors no-underline">Terms of Service</a>
                </div>
              </Grid>
            </Grid>
            
            <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" pt={4} borderTop={1} borderColor="var(--glass-border)">
              <Typography color="text.secondary" mb={{ xs: 2, md: 0 }}>&copy; 2026 NexGen Starter Kit. All rights reserved.</Typography>
              <div className="flex gap-4 text-white/70">
                <a href="#" className="text-white/70 hover:text-white"><Twitter /></a>
                <a href="#" className="text-white/70 hover:text-white"><GitHub /></a>
                <a href="#" className="text-white/70 hover:text-white"><Navigation /></a>
              </div>
            </Box>
          </Container>
        </footer>
      </div>
    </ThemeProvider>
  );
}
