"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { List, ArrowRight, Rocket, Paintbrush, MonitorSmartphone, Code, ShieldCheck, Sparkles, Twitter, Github, Navigation } from "lucide-react";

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
    <div className="min-h-screen">
      {/* Background blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? "bg-background/80 backdrop-blur-md border-[var(--glass-border)]" : "border-transparent"}`}>
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-xl font-bold">
            <span className="text-[#3b82f6]">◈</span> NexGen
          </a>
          <button className="md:hidden text-foreground">
            <List size={28} />
          </button>
          
          <div className="hidden md:flex gap-8 font-medium">
            <a href="#features" className="text-secondary-foreground/70 hover:text-foreground transition-colors">Features</a>
            <a href="#testimonials" className="text-secondary-foreground/70 hover:text-foreground transition-colors">Testimonials</a>
            <a href="#pricing" className="text-secondary-foreground/70 hover:text-foreground transition-colors">Pricing</a>
          </div>
          
          <div className="hidden md:flex gap-3">
            <Button variant="outline" className="border-[var(--glass-border)] bg-transparent hover:bg-white/5 rounded-xl">Log in</Button>
            <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-xl hover:-translate-y-0.5 transition-transform">Start Free</Button>
          </div>
        </div>
      </nav>

      <main>
        {/* Navigation spacer built into hero */}
        <section className="pt-44 pb-24 text-center px-6">
          <div className="container mx-auto flex flex-col items-center">
            
            <div className="inline-flex items-center gap-3 pr-4 pl-1 py-1 rounded-full glass-card mb-8 border-[var(--glass-border)] text-sm font-medium">
              <span className="bg-[#3b82f6]/20 text-[#60a5fa] border border-[#3b82f6]/30 px-3 py-1 rounded-full">New</span>
              <span>Shadcn UI & Tailwind Starter 1.0</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl">
              Fast, responsive pages in the <span className="text-gradient">framework you prefer.</span>
            </h1>

            <p className="text-xl text-secondary-foreground/70 max-w-2xl mb-12">
              Build beautiful, conversion-optimized landing pages with unparalleled speed leveraging Radix primitives and Tailwind styling.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-xl px-8 h-14 text-lg hover:-translate-y-0.5 transition-transform">
                Get Started <ArrowRight className="ml-2 w-5 h-5"/>
              </Button>
              <Button size="lg" variant="outline" className="glass-card hover:bg-white/10 rounded-xl px-8 h-14 text-lg border-[var(--glass-border)]">
                Explore Features
              </Button>
            </div>

            {/* Code Mockup */}
            <div className="w-full max-w-3xl glass-card text-left overflow-hidden shadow-2xl border-none">
              <div className="flex gap-2 px-4 py-3 border-b border-[var(--glass-border)] bg-white/5">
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
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Designed for excellence</h2>
              <p className="text-xl text-secondary-foreground/70">Everything you need to showcase your product perfectly.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Rocket, title: "Lightning Fast", desc: "Built with Next.js App Router for optimal rendering and caching performance." },
                { icon: Paintbrush, title: "Premium Aesthetics", desc: "Tailwind CSS allows for exquisite utility-first designs exactly as intended." },
                { icon: MonitorSmartphone, title: "Fully Responsive", desc: "Responsive layout breakpoints executed flawlessly across all devices." },
                { icon: Code, title: "Clean Code", desc: "Modular Shadcn UI React components make it incredibly easy to maintain." },
                { icon: ShieldCheck, title: "SEO Optimized", desc: "Next.js metadata API provides robust options to maximize search visibility." },
                { icon: Sparkles, title: "Micro-interactions", desc: "Framemer Motion or CSS animations delight users on every interaction." }
              ].map((ft, i) => (
                <div key={i} className="glass-card hover-lift p-8 border-none h-full text-left">
                  <div className="w-12 h-12 rounded-xl bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center text-[#60a5fa] mb-6">
                    <ft.icon />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{ft.title}</h3>
                  <p className="text-secondary-foreground/70">{ft.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="cta-box-gradient glass-card text-center py-20 px-8 border-none">
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-4">Ready to launch your next project?</h2>
                <p className="text-xl text-secondary-foreground/70 mb-10">Start building with our premium landing page kit today.</p>
                <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 rounded-xl px-10 h-14 text-lg hover:-translate-y-0.5 transition-transform">
                  Get Full Access
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="pt-16 pb-8 border-t border-[var(--glass-border)] bg-black/20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            <div className="lg:col-span-2">
              <a href="#" className="flex items-center gap-2 text-xl font-bold mb-4">
                <span className="text-[#3b82f6]">◈</span> NexGen
              </a>
              <p className="text-secondary-foreground/70 max-w-xs">Building the future of the web, one component at a time.</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-5">Product</h4>
              <ul className="space-y-3 text-secondary-foreground/70">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-5">Company</h4>
              <ul className="space-y-3 text-secondary-foreground/70">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-5">Legal</h4>
              <ul className="space-y-3 text-secondary-foreground/70">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--glass-border)] text-secondary-foreground/70">
            <p className="mb-4 md:mb-0">&copy; 2026 NexGen Starter Kit. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-foreground transition-colors"><Twitter size={20}/></a>
              <a href="#" className="hover:text-foreground transition-colors"><Github size={20}/></a>
              <a href="#" className="hover:text-foreground transition-colors"><Navigation size={20}/></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
