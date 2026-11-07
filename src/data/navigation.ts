export interface NavItem {
  title: string;
  href: string;
}

export const mainNavItems: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Courses", href: "/courses" },
  { title: "About", href: "/about" },
  { title: "FAQ", href: "/faq" },
  { title: "Contact", href: "/contact" },
];

export const headerCta = {
  title: "Book Free Trial",
  href: "/free-trial",
};

export const footerQuickLinks: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "All Courses", href: "/courses" },
  { title: "About Us", href: "/about" },
  { title: "Frequently Asked Questions", href: "/faq" },
  { title: "Contact Us", href: "/contact" },
  { title: "Book a Free Trial", href: "/free-trial" },
];

export const legalLinks: NavItem[] = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Terms of Service", href: "/terms" },
];
