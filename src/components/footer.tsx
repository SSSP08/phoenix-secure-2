import { Shield, Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50 mt-16">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">PrivacyScore</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Pioneering privacy-first credit assessment for the modern era. 
              Your data, your control, your credit future.
            </p>
            <div className="flex items-center gap-3">
              <SocialLink icon={Twitter} href="#" label="Twitter" />
              <SocialLink icon={Linkedin} href="#" label="LinkedIn" />
              <SocialLink icon={Github} href="#" label="GitHub" />
              <SocialLink icon={Mail} href="#" label="Email" />
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2">
              <FooterLink label="How It Works" />
              <FooterLink label="Features" />
              <FooterLink label="Pricing" />
              <FooterLink label="API" />
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              <FooterLink label="Privacy Policy" />
              <FooterLink label="Terms of Service" />
              <FooterLink label="Cookie Policy" />
              <FooterLink label="GDPR Compliance" />
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2024 PrivacyScore. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-4 h-4 text-destructive" /> for privacy advocates
          </p>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ icon: Icon, href, label }: { icon: typeof Twitter; href: string; label: string }) => (
  <a
    href={href}
    aria-label={label}
    className="p-2 rounded-lg bg-muted hover:bg-accent/10 hover:text-accent transition-colors"
  >
    <Icon className="w-4 h-4" />
  </a>
);

const FooterLink = ({ label }: { label: string }) => (
  <li>
    <a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">
      {label}
    </a>
  </li>
);

export default Footer;
