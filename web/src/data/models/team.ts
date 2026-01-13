export interface Team {
  id: number;
  name: string;
  subdomain: string;
  branding?: TeamBranding;
}

export interface TeamBranding {
  id: number;
  primaryColor?: string;
  secondaryColor?: string;
  logoUrl?: string;
  heroImageUrl?: string;
  heroTitle?: string;
  heroSubtitle?: string;
}
