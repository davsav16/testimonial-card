export interface Testimonial {
  firstName: string;
  lastName: string;
  userName: string;
  content: string;
  avatarUrl: string;
  id: string;
}

export interface Testimonials {
  testimonials: Testimonial[];
  total: number;
  hasMore: boolean;
}
