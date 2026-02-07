import { Shield, Lock, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/95 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 blur-lg rounded-full" />
            <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground tracking-tight">PrivacyScore</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Privacy-First Credit</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <NavItem label="Dashboard" active />
          <NavItem label="How It Works" />
          <NavItem label="Privacy Policy" />
          <NavItem label="About" />
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
            <Lock className="w-3.5 h-3.5 text-success" />
            <span className="text-xs font-medium text-success">Encrypted</span>
          </div>
          
          <Button variant="default" size="sm" className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground shadow-md">
            Get Started
          </Button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-xl">
          <nav className="container py-4 flex flex-col gap-1">
            <MobileNavItem label="Dashboard" active />
            <MobileNavItem label="How It Works" />
            <MobileNavItem label="Privacy Policy" />
            <MobileNavItem label="About" />
            <Button className="mt-3 w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              Get Started
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

const NavItem = ({ label, active }: { label: string; active?: boolean }) => (
  <button
    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
      active 
        ? 'text-accent bg-accent/10' 
        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
    }`}
  >
    {label}
  </button>
);

const MobileNavItem = ({ label, active }: { label: string; active?: boolean }) => (
  <button
    className={`px-4 py-3 text-sm font-medium rounded-lg text-left transition-all duration-200 ${
      active 
        ? 'text-accent bg-accent/10' 
        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
    }`}
  >
    {label}
  </button>
);

export default Header;
