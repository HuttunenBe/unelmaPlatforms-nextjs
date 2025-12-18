export type NavLinkId = 'home' | 'products' | 'blog' | 'about' | 'contact';

export type NavLink = {
  id: NavLinkId;
  name: string;
  path: string;
};

export interface NavProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
  mobileView?: boolean;
  isHome: boolean;
  locale?: string;
  totalItems?: number;
}

export interface HeaderProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
}
