export interface NavLink {
  name: string;
  path: string;
}

export interface NavProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
}

export interface HeaderProps {
  navLinks: NavLink[];
  isUserLoggedIn: boolean;
}
