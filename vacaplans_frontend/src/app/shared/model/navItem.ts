export interface NavItem {
    label: string;
    link: string;
    hasDropdown?: boolean;
    dropdownItems?: NavItem[];
  }