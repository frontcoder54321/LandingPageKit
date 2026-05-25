"use client";

import { useEffect, useState } from "react";
import { ChakraProvider, extendTheme, Box, Flex, Text, Button, Container, Grid, Badge, SimpleGrid } from "@chakra-ui/react";
import { Rocket, Paintbrush, MonitorSmartphone, Code, ShieldCheck, Sparkles, Twitter, Github, Navigation, Menu, ArrowRight } from "lucide-react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  colors: {
    brand: {
      500: "#3b82f6",
      600: "#2563eb",
    },
    glass: {
      border: "rgba(255, 255, 255, 0.08)",
      bg: "rgba(255, 255, 255, 0.03)",
    }
  },
  fonts: {
    heading: `'Inter', sans-serif`,
    body: `'Inter', sans-serif`,
  },
  styles: {
    global: {
      body: {
        bg: "transparent",
        color: "#f8fafc",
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
    <ChakraProvider theme={theme}>
      <Box minH="100vh">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>

        {/* Navbar */}
        <Box 
          as="nav" 
          position="fixed" 
          top="0" 
          w="full" 
          zIndex="50" 
          transition="all 0.3s" 
          borderBottom="1px solid"
          borderColor={scrolled ? "glass.border" : "transparent"}
          bg={scrolled ? "rgba(8,10,15,0.8)" : "transparent"}
          backdropFilter={scrolled ? "blur(16px)" : "none"}
        >
          <Container maxW="container.xl" display="flex" alignItems="center" justifyContent="space-between" h="20" px={6}>
            <Flex align="center" gap={2} fontSize="xl" fontWeight="bold">
              <Text color="brand.500">◈</Text> NexGen
            </Flex>
            <Box display={{ base: "block", md: "none" }}>
              <Menu size={28} />
            </Box>
            
            <Flex display={{ base: "none", md: "flex" }} gap={8} fontWeight="medium" color="whiteAlpha.700">
              <Text as="a" href="#features" _hover={{ color: "white" }} transition="color 0.2s">Features</Text>
              <Text as="a" href="#testimonials" _hover={{ color: "white" }} transition="color 0.2s">Testimonials</Text>
              <Text as="a" href="#pricing" _hover={{ color: "white" }} transition="color 0.2s">Pricing</Text>
            </Flex>
            
            <Flex display={{ base: "none", md: "flex" }} gap={3}>
              <Button variant="outline" borderColor="glass.border" _hover={{ bg: "whiteAlpha.100" }} borderRadius="xl">Log in</Button>
              <Button bg="white" color="gray.900" _hover={{ bg: "whiteAlpha.900", transform: "translateY(-2px)" }} borderRadius="xl" transition="all 0.2s">Start Free</Button>
            </Flex>
          </Container>
        </Box>

        <Box as="main">
          {/* Hero section */}
          <Box pt="44" pb="24" textAlign="center" px={6}>
            <Container maxW="container.xl" display="flex" flexDir="column" alignItems="center">
              
              <Flex align="center" gap={3} pr={4} pl={1} py={1} borderRadius="full" className="glass-card" mb={8} fontSize="sm" fontWeight="medium">
                <Badge bg="brand.500" color="white" px={2} py={1} borderRadius="full" _light={{ bg: "brand.100", color: "brand.600" }}>New</Badge>
                <Text>Chakra UI Next.js Starter 1.0</Text>
              </Flex>

              <Text as="h1" fontSize={{ base: "5xl", md: "7xl" }} fontWeight="bold" letterSpacing="-0.02em" mb={6} maxW="4xl">
                Fast, responsive pages in the <span className="text-gradient">framework you prefer.</span>
              </Text>

              <Text fontSize="xl" color="whiteAlpha.700" maxW="2xl" mb={12}>
                Build beautiful, conversion-optimized landing pages with unparalleled speed leveraging highly-customizable Chakra components.
              </Text>

              <Flex flexDir={{ base: "column", sm: "row" }} gap={4} mb={20} w={{ base: "full", sm: "auto" }}>
                <Button size="lg" bg="white" color="gray.900" _hover={{ bg: "whiteAlpha.900", transform: "translateY(-2px)" }} borderRadius="xl" px={8} h={14} fontSize="lg" transition="all 0.2s" rightIcon={<ArrowRight size={20} />}>
                  Get Started
                </Button>
                <Button size="lg" variant="outline" className="glass-card" _hover={{ bg: "whiteAlpha.100" }} borderRadius="xl" px={8} h={14} fontSize="lg" borderColor="glass.border">
                  Explore Features
                </Button>
              </Flex>

              {/* Code Mockup */}
              <Box w="full" maxW="3xl" className="glass-card" textAlign="left" overflow="hidden" shadow="2xl" border="none">
                <Flex gap={2} px={4} py={3} borderBottom="1px solid" borderColor="glass.border" bg="whiteAlpha.100">
                  <Box w={3} h={3} borderRadius="full" bg="#ff5f56" />
                  <Box w={3} h={3} borderRadius="full" bg="#ffbd2e" />
                  <Box w={3} h={3} borderRadius="full" bg="#27c93f" />
                </Flex>
                <Box p={0} lineHeight="0">
                  <img src="/assets/hero_app_mockup.png" alt="Hero Mockup" style={{ width: "100%", height: "auto", display: "block" }} />
                </Box>
              </Box>

            </Container>
          </Box>

          {/* Features */}
          <Box py={24} id="features">
            <Container maxW="container.xl" px={6}>
              <Box textAlign="center" mb={16}>
                <Text as="h2" fontSize="4xl" fontWeight="bold" mb={4}>Designed for excellence</Text>
                <Text fontSize="xl" color="whiteAlpha.700">Everything you need to showcase your product perfectly.</Text>
              </Box>

              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                {[
                  { icon: Rocket, title: "Lightning Fast", desc: "Built with Next.js App Router for optimal rendering and caching performance." },
                  { icon: Paintbrush, title: "Premium Aesthetics", desc: "Chakra theme customization allows for exquisite designs exactly as intended." },
                  { icon: MonitorSmartphone, title: "Fully Responsive", desc: "Responsive layout breakpoints executed flawlessly across all devices." },
                  { icon: Code, title: "Clean Code", desc: "Modular Chakra React components make it incredibly easy to maintain and scale." },
                  { icon: ShieldCheck, title: "SEO Optimized", desc: "Next.js metadata API provides robust options to maximize search visibility." },
                  { icon: Sparkles, title: "Micro-interactions", desc: "Framer Motion built-in integrations delight users on every interaction." }
                ].map((ft, i) => (
                  <Box key={i} className="glass-card hover-lift" p={8} border="none" h="full" textAlign="left">
                    <Flex w={12} h={12} borderRadius="xl" bg="rgba(59, 130, 246, 0.1)" opacity={0.8} align="center" justify="center" color="#60a5fa" mb={6} border="1px solid" borderColor="rgba(59, 130, 246, 0.2)">
                      <ft.icon />
                    </Flex>
                    <Text as="h3" fontSize="xl" fontWeight="bold" mb={3}>{ft.title}</Text>
                    <Text color="whiteAlpha.700">{ft.desc}</Text>
                  </Box>
                ))}
              </SimpleGrid>
            </Container>
          </Box>

          {/* CTA */}
          <Box py={24}>
            <Container maxW="container.xl" px={6}>
              <Box className="cta-box-gradient glass-card" textAlign="center" py={20} px={8} border="none">
                <Box position="relative" zIndex={10}>
                  <Text as="h2" fontSize="4xl" fontWeight="bold" mb={4}>Ready to launch your next project?</Text>
                  <Text fontSize="xl" color="whiteAlpha.700" mb={10}>Start building with our premium landing page kit today.</Text>
                  <Button size="lg" bg="white" color="gray.900" _hover={{ bg: "whiteAlpha.900" }} borderRadius="xl" px={10} h={14} fontSize="lg">
                    Get Full Access
                  </Button>
                </Box>
              </Box>
            </Container>
          </Box>
        </Box>

        {/* Footer */}
        <Box as="footer" pt={16} pb={8} borderTop="1px solid" borderColor="glass.border" bg="blackAlpha.400">
          <Container maxW="container.xl" px={6}>
            <Grid templateColumns={{ base: "1fr", md: "2fr 1fr 1fr 1fr" }} gap={12} mb={16}>
              <Box>
                <Flex align="center" gap={2} fontSize="xl" fontWeight="bold" mb={4}>
                  <Text color="brand.500">◈</Text> NexGen
                </Flex>
                <Text color="whiteAlpha.700" maxW="xs">Building the future of the web, one component at a time.</Text>
              </Box>
              
              <Box>
                <Text fontWeight="bold" mb={5}>Product</Text>
                <Flex flexDir="column" gap={3} color="whiteAlpha.700">
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">Features</Text>
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">Pricing</Text>
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">Changelog</Text>
                </Flex>
              </Box>
              <Box>
                <Text fontWeight="bold" mb={5}>Company</Text>
                <Flex flexDir="column" gap={3} color="whiteAlpha.700">
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">About</Text>
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">Blog</Text>
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">Contact</Text>
                </Flex>
              </Box>
              <Box>
                <Text fontWeight="bold" mb={5}>Legal</Text>
                <Flex flexDir="column" gap={3} color="whiteAlpha.700">
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">Privacy Policy</Text>
                  <Text as="a" href="#" _hover={{ color: "white" }} transition="color 0.2s">Terms of Service</Text>
                </Flex>
              </Box>
            </Grid>
            
            <Flex flexDir={{ base: "column", md: "row" }} justify="space-between" align="center" pt={8} borderTop="1px solid" borderColor="glass.border" color="whiteAlpha.700">
              <Text mb={{ base: 4, md: 0 }}>&copy; 2026 NexGen Starter Kit. All rights reserved.</Text>
              <Flex gap={4}>
                <Text as="a" href="#" _hover={{ color: "white" }}><Twitter size={20}/></Text>
                <Text as="a" href="#" _hover={{ color: "white" }}><Github size={20}/></Text>
                <Text as="a" href="#" _hover={{ color: "white" }}><Navigation size={20}/></Text>
              </Flex>
            </Flex>
          </Container>
        </Box>
      </Box>
    </ChakraProvider>
  );
}
