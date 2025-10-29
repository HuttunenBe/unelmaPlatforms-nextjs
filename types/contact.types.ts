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

export type FormValues = {
  name: string;
  email: string;
  phone?: string;
  message?: string;
};
