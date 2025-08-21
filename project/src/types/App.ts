export interface AppData {
  id: string;
  title: string;
  description: string;
  apkUrl: string;
  websiteUrl?: string;
  logoUrl: string;
  screenshotUrls: string[];
  downloads: number;
  createdAt: Date;
  updatedAt: Date;
  addedBy: string;
}

export interface User {
  uid: string;
  email: string;
  isAdmin: boolean;
}