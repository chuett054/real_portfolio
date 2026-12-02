import * as React from 'react';
import styles from './Comments.module.css';

const MAX_NAME = 40;
const MAX_COMMENT = 500;

// The site renders each page three times (for the folded-paper effect in
// App.js), so comment state lives in one shared store per page and every
// copy shows the same thing. It also means each page is fetched only once.
const stores = {};

function getStore(slug) {
  if (!stores[slug]) {
    stores[slug] = {
      state: {
        status: 'idle', // idle | loading | ready | error
        comments: [],
        name: '',
        body: '',
        posting: false,
        message: '',
      },
      listeners: new Set(),
    };
  }
  return stores[slug];
}

function update(slug, patch) {
  const store = getStore(slug);
  store.state = { ...store.state, ...patch };
  store.listeners.forEach((listener) => listener(store.state));
}

async function load(slug) {
  const store = getStore(slug);
  if (store.state.status !== 'idle') return;
  update(slug, { status: 'loading' });

  try {
    const response = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    update(slug, { status: 'ready', comments: data.comments || [] });
  } catch {
    update(slug, { status: 'error' });
  }
}

async function post(slug, website) {
  const { name, body, posting } = getStore(slug).state;
  if (posting || !name.trim() || !body.trim()) return;
  update(slug, { posting: true, message: '' });

  try {
    const response = await fetch('/api/comments', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ slug, name, body, website }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Something went wrong. Try again.');

    const { comments } = getStore(slug).state;
    update(slug, {
      posting: false,
      body: '',
      comments: data.comment ? [...comments, data.comment] : comments,
      message: 'Thanks for commenting!',
    });
  } catch (error) {
    update(slug, {
      posting: false,
      message:
        error instanceof TypeError
          ? "Couldn't post. Check your connection and try again."
          : error.message,
    });
  }
}

function useStore(slug) {
  const [state, setState] = React.useState(() => getStore(slug).state);

  React.useEffect(() => {
    const store = getStore(slug);
    store.listeners.add(setState);
    setState(store.state);
    load(slug);
    return () => store.listeners.delete(setState);
  }, [slug]);

  return state;
}

function formatDate(ms) {
  return new Date(ms).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/** Minimal comments section shown at the bottom of every detail page. */
function Comments({ slug }) {
  const { status, comments, name, body, posting, message } = useStore(slug);
  const honeypot = React.useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    post(slug, honeypot.current ? honeypot.current.value : '');
  }

  const empty = status === 'ready' && comments.length === 0;

  return (
    <section className={styles.comments} aria-label="Comments">
      <h2 className={styles.title}>
        Comments{comments.length ? <span className={styles.count}>{comments.length}</span> : null}
      </h2>

      {status === 'loading' ? <p className={styles.muted}>Loading comments…</p> : null}
      {status === 'error' ? (
        <p className={styles.muted}>Comments couldn't load right now.</p>
      ) : null}

      {comments.length ? (
        <ol className={styles.list}>
          {comments.map((comment, index) => (
            <li key={comment.id} className={styles.comment}>
              <div className={styles.meta}>
                <span className={styles.name}>{comment.name}</span>
                {index === 0 ? <span className={styles.firstBadge}>First comment</span> : null}
                <span className={styles.date}>{formatDate(comment.created_at)}</span>
              </div>
              <p className={styles.body}>{comment.body}</p>
            </li>
          ))}
        </ol>
      ) : null}

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          value={name}
          maxLength={MAX_NAME}
          placeholder="Your name"
          aria-label="Your name"
          onChange={(event) => update(slug, { name: event.target.value })}
        />
        <textarea
          className={styles.textarea}
          value={body}
          maxLength={MAX_COMMENT}
          rows={3}
          placeholder={empty ? 'Be the first to comment…' : 'Leave a comment…'}
          aria-label="Your comment"
          onChange={(event) => update(slug, { body: event.target.value })}
        />
        {/* Hidden from people; bots that fill it in get ignored. */}
        <input
          ref={honeypot}
          className={styles.honeypot}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div className={styles.actions}>
          {message ? <span className={styles.message}>{message}</span> : <span />}
          <button
            className={styles.button}
            type="submit"
            disabled={posting || !name.trim() || !body.trim()}
          >
            {posting ? 'Posting…' : 'Post'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default Comments;
