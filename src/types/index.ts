export interface TravelEntry {
  id: string;
  title: string;
  location: string;
  date: string;
  headline: string;
  story: string;
  images: string[];
  tags: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
  author: User;
  likes: number;
  comments: Comment[];
  shares: number;
  isLiked?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  username: string;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  date: string;
  likes: number;
}