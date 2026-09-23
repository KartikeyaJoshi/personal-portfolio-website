export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const navigationItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const sectionIds = navigationItems.map((item) => item.id);
