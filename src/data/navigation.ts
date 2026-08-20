export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export const navigationItems: NavigationItem[] = [
  { id: "models", label: "Models", href: "#models" },
  { id: "design", label: "Design", href: "#design" },
  { id: "performance", label: "Performance", href: "#performance" },
  { id: "story", label: "Story", href: "#story" },
];

export const contactAction: NavigationItem = {
  id: "contact",
  label: "Contact",
  href: "#contact",
};

export interface FooterColumn {
  id: string;
  title: string;
  links: { id: string; label: string; href: string }[];
}

export const footerColumns: FooterColumn[] = [
  {
    id: "range",
    title: "Range",
    links: [
      { id: "gt", label: "Apex GT", href: "#models" },
      { id: "rs", label: "Apex RS", href: "#models" },
      { id: "touring", label: "Apex Touring", href: "#models" },
    ],
  },
  {
    id: "marque",
    title: "Marque",
    links: [
      { id: "story", label: "Philosophy", href: "#story" },
      { id: "design", label: "Design", href: "#design" },
      { id: "performance", label: "Performance", href: "#performance" },
    ],
  },
  {
    id: "atelier",
    title: "Atelier",
    links: [
      { id: "commission", label: "Commission", href: "#contact" },
      { id: "press", label: "Press", href: "#contact" },
      { id: "careers", label: "Careers", href: "#contact" },
    ],
  },
];
