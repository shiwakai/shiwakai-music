export interface Song {
  id: string;
  title: string;
  url: string;
  duration?: string; // Optional display string
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  iconPath: string; // SVG path data
  color: string; // Brand color for hover effects
}
