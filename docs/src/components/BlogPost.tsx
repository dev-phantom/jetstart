import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
// @ts-ignore
import { useParams } from 'react-router-dom';
import { client } from '../services/sanity/sanityClient';
import { urlFor } from '../services/sanity/imageUrl';
import { PortableText } from '@portabletext/react';
import Link from '@docusaurus/Link';
import { longDate } from './PostList';

export default function BlogPost() {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  // Fallback for static routes where slug param is not captured by router but present in URL
  const slug = paramSlug || (typeof window !== 'undefined' ? window.location.pathname.replace(/\/$/, '').split('/').pop() : '');
  const [post, setPost] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    client
      .fetch(
        `*[_type == "post" && slug.current == $slug][0]{
            title,
            publishedAt,
            mainImage,
            author->{name, image},
            body
          }`,
        { slug }
      )
      .then((data) => {
        if (!data) {
          setError('Post not found');
        } else {
          setPost(data);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to load post');
        setIsLoading(false);
      });
  }, [slug]);

  const components = {
    types: {
      image: ({ value }: any) => {
        if (!value?.asset?._ref) {
          return null;
        }
        return (
          <div className="text--center margin-vert--md">
            <img
              src={urlFor(value)}
              alt={value.alt || ''}
              style={{ maxWidth: '100%', borderRadius: '16px' }}
            />
          </div>
        );
      },
    },
  };

  return (
    <Layout title={post?.title || 'Blog'} description={post ? `${post.title}, from the JetStart blog` : 'JetStart blog'}>
      <main className="wrap article">
        {isLoading ? (
          <p>Loading</p>
        ) : error ? (
          <>
            <h1>{error}</h1>
            <Link className="more" to="/blogs">All posts</Link>
          </>
        ) : (
          <>
            <h1>{post.title}</h1>
            <p className="byline">
              {longDate(post.publishedAt)}
              {post.author && `, ${post.author.name}`}
            </p>
            {post.mainImage && <img className="cover" src={urlFor(post.mainImage)} alt="" />}
            <article className="markdown">
              <PortableText value={post.body} components={components} />
            </article>
            <Link className="more" to="/blogs">All posts</Link>
          </>
        )}
      </main>
    </Layout>
  );
}
