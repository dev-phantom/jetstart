import React from 'react';
import Link from '@docusaurus/Link';
import { urlFor } from '../services/sanity/imageUrl';

export interface Post {
  title: string;
  href: string;
  description?: string;
  publishedAt: string;
  mainImage?: any;
  author?: { name: string };
}

export const longDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.href}>
          <Link to={p.href}>
            {p.mainImage && <img src={urlFor(p.mainImage)} alt="" loading="lazy" />}
            <span>
              <b>{p.title}</b>
              {p.description && <em>{p.description}</em>}
              {longDate(p.publishedAt)}
              {p.author && `, ${p.author.name}`}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
