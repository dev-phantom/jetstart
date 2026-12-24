import { useEffect, useState } from 'react';
import { client } from '../services/sanity/sanityClient';
import { localPosts } from './localPosts';
import type { Post } from './PostList';

/** Posts from docs/blog straight away, joined by any from Sanity once they load. */
export function usePosts(): Post[] {
  const [posts, setPosts] = useState(localPosts);
  useEffect(() => {
    client
      .fetch(`*[_type=="post"]{title,"href":"/blog/"+slug.current,publishedAt,mainImage,author->{name}}`)
      .then((more: Post[]) => more.length && setPosts([...localPosts, ...more].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))))
      .catch(() => {}); // the local posts are already on the page
  }, []);
  return posts;
}
