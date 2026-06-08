/** Mirrors the backend ApiResponse / PageResponse envelopes. */
export interface ApiResponse<T> {
  success: boolean;
  code: string;
  message: string;
  data: T;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface Project {
  seq: number;
  slug: string;
  featured: boolean;
  sortOrder: number;
  titleEn: string;
  titleMn?: string;
  summaryEn?: string;
  summaryMn?: string;
  bodyEn?: string;
  bodyMn?: string;
  url?: string;
  repoUrl?: string;
  thumbnail?: string;
  domain?: string;
  stack?: string; // comma-separated
  projectYear?: number;
}

export interface ServiceItem {
  seq: number;
  sortOrder: number;
  icon?: string;
  titleEn: string;
  titleMn?: string;
  descEn?: string;
  descMn?: string;
}

export interface ContactInput {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  message: string;
  locale: string;
}
