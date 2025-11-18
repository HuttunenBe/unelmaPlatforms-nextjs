export interface NavLink {
  name: string;
  path: string;
}

export interface NavProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
  mobileView?: boolean;
}

export interface HeaderProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
}