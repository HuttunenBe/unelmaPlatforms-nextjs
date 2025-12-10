export type NavLinkId =
  | 'home'
  | 'products'
  | 'blog'
  | 'about'
  | 'contact';

export type NavLink = {
  id: NavLinkId;   // translation key
  name: string;    // legacy / fallback
  path: string;
};

export interface NavProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
  mobileView?: boolean;
  isHome: boolean;
}

export interface HeaderProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
}
