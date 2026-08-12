export interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FormField {
  name: string;
  label: string;
  type: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
}
