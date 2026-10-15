export interface NavItem {
  title: string;
  href?: string;
  description?: string;
}

export interface NavItemWithChildren extends NavItem {
  card?: NavItemWithChildren[];
  menu?: NavItemWithChildren[];
}

export type MainNavItem = NavItemWithChildren;

export type NavItemOrg = NavItem;

type Image = {
  id: number;
  path: string;
};

// for home screen
export type Product = {
  id: string;
  name: string;
  description: string;
  images: Image[];
  categoryId: string;
  price: number;
  discount: number;
  rating: number;
  inventory: number;
  status: string;
  isFavourite?: boolean;
};

type author = {
  fullName: string;
};

export type Post = {
  id: string;
  author: author;
  title: string;
  content: string;
  image: string;
  body: string;
  updatedAt: string;
  tags: string[];
};

export type postProps = {
  posts: Post[];
};

// for product
export type Category = {
  id: string;
  name: string;
};

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  imageUrl: string;
};

export type CartImg = {
  id: string;
  name: string;
  url: string;
};

export type Cart = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: CartImg;
  category: string;
  subcategory: string;
};
