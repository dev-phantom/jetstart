import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import MDXContent from '@theme/MDXContent';
import { longDate } from './PostList';

/** One post from docs/blog. */
export default function LocalPost({ content: Content }: { content: any }) {
  const { title, description, date } = Content.metadata;
  return (
    <Layout title={title} description={description}>
      <main className="wrap article">
        <h1>{title}</h1>
        <p className="byline">{longDate(date)}</p>
        <article className="markdown">
          <MDXContent><Content /></MDXContent>
        </article>
        <Link className="more" to="/blogs">All posts</Link>
      </main>
    </Layout>
  );
}
