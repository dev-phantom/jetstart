import type { Post } from './PostList';

/** The posts in docs/blog, newest first. Posts from the same day go by file name. */
const files = (require as any).context('@site/blog', false, /^\.\/\d{4}-.*\.mdx?$/);

export const localPosts: Post[] = files
  .keys()
  .sort()
  .reverse()
  .map((name: string) => {
    const { title, description, slug } = files(name).frontMatter;
    return { title, description, href: `/blogs/${slug}`, publishedAt: name.slice(2, 12) };
  });
