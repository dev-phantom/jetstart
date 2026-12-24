import React from 'react';
import Layout from '@theme/Layout';
import PostList from './PostList';
import { usePosts } from './usePosts';

export default function BlogList() {
  return (
    <Layout title="Blog" description="How JetStart works, and how to get more out of it.">
      <main className="wrap blog">
        <h1>Blog</h1>
        <PostList posts={usePosts()} />
      </main>
    </Layout>
  );
}
