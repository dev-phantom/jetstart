import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import LiveHero from '../components/Home/LiveHero';
import SaveKey from '../components/Home/SaveKey';
import PostList from '../components/PostList';
import { usePosts } from '../components/usePosts';

const SETUP = [
  ['npm install -g @jetstart/cli', 'Works next to any editor. You don’t need Android Studio.'],
  ['jetstart create my-app', 'A Kotlin and Compose project, ready to run.'],
  ['jetstart dev', 'Shows a QR code. Scan it with the JetStart app on your phone.'],
];

const CHANGES: [string, boolean][] = [
  ['A composable, a function or any other Kotlin code', true],
  ['Text, colours, sizes and layout written in Compose', true],
  ['A new import from a library you already use', true],
  ['An XML file, such as strings.xml', false],
  ['build.gradle, or a new dependency', false],
];

function Command({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="cmd"
      aria-label={`Copy ${text}`}
      onClick={() =>
        navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        })
      }
    >
      <code>{text}</code>
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

export default function Home() {
  const posts = usePosts().slice(0, 3);

  return (
    <Layout wrapperClassName="home" title="Hot reload for Jetpack Compose" description="Save a Kotlin file and the app changes on your phone while it's still running. Works over Wi-Fi, with any editor.">
      <LiveHero />
      <main>
        <SaveKey />

        <section className="wrap two">
          <div>
            <h2>Set it up</h2>
            <p>Your phone and computer need to be on the same Wi-Fi, or on a hotspot.</p>
            <Link className="more" to="/docs/getting-started/quick-start">Get the Android app</Link>
          </div>
          <ul className="setup">
            {SETUP.map(([cmd, what]) => (
              <li key={cmd}>
                <Command text={cmd} />
                <p>{what}</p>
              </li>
            ))}
            <li>
              <p>
                No phone to hand? Add <code>--emulator</code> or <code>--web</code> to the last one.
              </p>
            </li>
          </ul>
        </section>

        <section className="wrap two">
          <div>
            <h2>What reloads, and what rebuilds</h2>
            <p>JetStart compiles only the Kotlin file you changed. Some changes still need Gradle, so it runs a full build and installs the app again.</p>
            <Link className="more" to="/docs/guides/hot-reload-explained">How hot reload works</Link>
          </div>
          <table className="changes">
            <thead>
              <tr><th scope="col">You change</th><th scope="col">JetStart</th></tr>
            </thead>
            <tbody>
              {CHANGES.map(([what, hot]) => (
                <tr key={what} className={hot ? 'hot' : ''}>
                  <td>{what}</td>
                  <td>{hot ? 'Reloads' : 'Rebuilds'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="wrap">
          <h2>From the blog</h2>
          <PostList posts={posts} />
        </section>
      </main>
    </Layout>
  );
}
