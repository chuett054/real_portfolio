import * as React from 'react';
import styles from './SlideViewer.module.css';

// The site renders each page three times (folded-paper effect in App.js),
// so the current slide lives in a shared store and every copy stays in sync.
const stores = {};

function getStore(id) {
  if (!stores[id]) stores[id] = { index: 0, listeners: new Set() };
  return stores[id];
}

function setIndex(id, index) {
  const store = getStore(id);
  store.index = index;
  store.listeners.forEach((listener) => listener(index));
}

function useIndex(id) {
  const [index, setLocal] = React.useState(() => getStore(id).index);
  React.useEffect(() => {
    const store = getStore(id);
    store.listeners.add(setLocal);
    setLocal(store.index);
    return () => store.listeners.delete(setLocal);
  }, [id]);
  return index;
}

/** Minimal slide viewer: one slide at a time with previous/next controls. */
function SlideViewer({ id, slides, title }) {
  const index = useIndex(id);
  const count = slides.length;
  const go = (next) => setIndex(id, (next + count) % count);

  // Preload the next slide so clicking forward feels instant.
  React.useEffect(() => {
    const next = slides[(index + 1) % count];
    if (next) {
      const img = new Image();
      img.src = next;
    }
  }, [index, slides, count]);

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    }
  }

  return (
    <div
      className={styles.viewer}
      tabIndex={0}
      role="region"
      aria-roledescription="slide viewer"
      aria-label={title}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className={styles.frame}
        onClick={() => go(index + 1)}
        aria-label="Next slide"
      >
        <img
          src={slides[index]}
          alt={`${title}, slide ${index + 1} of ${count}`}
          className={styles.slide}
        />
      </button>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
        >
          ←
        </button>
        <span className={styles.counter} aria-live="polite">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(index + 1)}
          aria-label="Next slide"
        >
          →
        </button>
      </div>
    </div>
  );
}

export default SlideViewer;
