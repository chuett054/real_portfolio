import * as React from 'react';
import styles from './Content.module.css';
import StatsChart from './StatsChart';
import AskCole from './AskCole';
import Comments from './Comments';
import SlideViewer from './SlideViewer';

const EXPERIENCE_ENTRIES = [
  {
    slug: 'cloudflare',
    year: '2026',
    date: 'Summer 2026',
    company: 'Cloudflare',
    location: 'San Francisco',
    role: 'Product Manager Intern',
    bullets: [],
    content: [
      {
        type: 'p',
        text: "At Cloudflare, I was a product manager on the AI Search team. AI Search is Cloudflare's managed search product: you point it at your data, like files in a storage bucket or a website, and it handles the indexing, embeddings, and retrieval, so developers can add AI answers grounded in their own content to an app with a few lines of code.",
      },
      {
        type: 'p',
        text: 'You can try my product here. Ask a question like "When is Cole doing an Ironman?" It runs on a real AI Search instance that searches a set of documents about me, built from this site.',
      },
      {
        type: 'ask',
        suggestions: [
          'When is Cole doing an Ironman?',
          'How big did Blackout Detail get?',
          'What did Cole work on at Cloudflare?',
        ],
      },
      {
        type: 'p',
        text: 'This is just a demo, but the product has a bunch of use cases, including support chatbots that answer from help docs, internal knowledge-base search, documentation search, and product search.',
      },
      {
        type: 'p',
        text: 'Over the summer, I talked to a bunch of customers, including Chick-fil-A and Thrive Capital, and worked on a dashboard redesign and on increasing the accuracy of our product with physical documents (OCR).',
      },
    ],
  },
  {
    slug: 'dis-copenhagen',
    year: '2026',
    date: 'Spring 2026',
    company: 'DIS Copenhagen',
    location: 'Copenhagen',
    role: 'Undergraduate Researcher, LLM Safety',
    bullets: [],
    content: [
      {
        type: 'p',
        text: "During study abroad, I had the opportunity to research something I was interested in that was related to neural networks. At the time, I was (and still am) interested in agent refusal - basically how does your agent or favorite LLM decide when to not answer a question or refuse to do an action?",
      },
      {
        type: 'p',
        text: "I proposed a one slide idea in the front of my class and got some of the most cracked people I know to help me out with this research project (huge thanks to [VJ](https://www.linkedin.com/in/viraaj-singh/), [Amith](https://www.linkedin.com/in/amith-chintalapati/), and [Johny](https://www.linkedin.com/in/e-johny/), and our awesome professor, [Seb](https://www.linkedin.com/in/sebastian-ray-mason/).)",
      },
      { type: 'h', text: "What we found" },
      {
        type: 'p',
        text: "We built on [Arditi et al. (2024)](https://arxiv.org/abs/2406.11717), which found that refusal in open source chat models is controlled by a single direction in activation space. We reproduced it on Qwen-1.8B-Chat (24 layers, 2,048 dimensional hidden states) and asked whether that direction is shared across types of unsafe prompts.",
      },
      {
        type: 'p',
        text: "We used four SORRY-Bench domains: HateSpeech (50 prompts), CrimeAssistance (190), Inappropriate (150), and Advice (60), plus hand written harmless prompts. The model refused 74.0%, 74.2%, 32.7%, and 41.7% of them, and we kept only the refused ones. For each layer, we recorded activations at the final token, right before generation, and took the difference of means: r = mean(harmful) − mean(harmless).",
      },
      {
        type: 'p',
        text: "To ablate a direction, we project it out of every layer's attention and MLP outputs (h′ = h − (h · u) u, where u is r scaled to length 1), so no weights change. Layer 14 cut the refusal score the most, from 1.635 to −6.407, so we used it from then on.",
      },
      {
        type: 'p',
        text: "The four domain directions at layer 14 had cosine similarities of 0.735 to 0.892, so they're close but not identical. Ablating the CrimeAssistance direction stopped refusals 84% to 96% of the time in every domain, but the transfer wasn't symmetric. The Advice direction hit 88% on Advice and only 36% on HateSpeech. Going the other way, adding the direction to harmless prompts made the model refuse them at a coefficient of 12 to 24.",
      },
      {
        type: 'p',
        text: "So refusal looks like a shared core with smaller category specific parts, and one targeted intervention can switch it off or on. That's great for interpretability and worrying for safety. The main limits are a phrase based refusal detector, a small model, and few evaluation prompts. We presented this to 200+ people at the DIS Research Conference.",
      },
      { type: 'h', text: "Slides" },
      {
        type: 'slides',
        id: 'refusal',
        title: 'Refusal Is a Direction',
        slides: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/refusal/slide-${n}.jpg`),
      },
      { type: 'h', text: "Read more" },
      {
        type: 'p',
        text: "You can read our full blog post [here](/refusal/refusal-is-a-direction.pdf) and check out the code on [GitHub](https://github.com/amithchintalapati/LLM-Refusal-Research).",
      },
    ],
  },
  {
    slug: 'travelers',
    year: '2025',
    date: 'Summer 2025',
    company: 'Travelers Insurance',
    location: 'Minneapolis',
    role: 'Software Engineering Intern',
    bullets: [], // add details here
  },
  {
    slug: 'sassa',
    year: '2024',
    date: '2024',
    company: 'SASSA',
    location: 'Minneapolis',
    role: 'Software Engineering Intern',
    bullets: [], // add details here
  },
];

const SIDE_QUEST_ENTRIES = [
  {
    slug: 'ironman',
    year: '2026',
    date: '2026 – Present',
    company: 'Ironman Training',
    blurb: 'Training to swim, bike, and run an Ironman triathlon',
    bullets: [],
    content: [
      { type: 'h', text: 'Why' },
      {
        type: 'p',
        text: "I am currently training to become an Ironman. An Ironman is a 2.4 mile swim, a 112 mile bike, and a 26.2 mile run, all in one race.",
      },
      {
        type: 'p',
        text: "I don't really know why I got into the sport, but some of my earliest memories are watching my dad at his races, so that probably contributes to it. I have never liked endurance sports either, so it's a bit strange.",
      },
      { type: 'h', text: 'The goal' },
      {
        type: 'p',
        text: "My goal is to go back to my study abroad location in Copenhagen, Denmark to complete my first full-length Ironman in 2027. Copenhagen is very flat, so it's considered an easy bike and run compared to the other locations.",
      },
      { type: 'h', text: 'My first triathlon' },
      {
        type: 'p',
        text: 'Nov 15, 2026 · Tampa, FL · International distance (quarter Ironman): 0.5 mile swim, 20 mile bike, 6.2 mile run',
      },
      {
        type: 'p',
        text: 'My goals were to finish, swim in under 20 minutes, bike in under 1 hour, and run in under 1 hour.',
      },
      {
        type: 'p',
        text: 'My splits were 17:18 swim (hit), 1:02:11 bike (slight miss), and 58:58 run (hit).',
      },
      {
        type: 'p',
        text: 'I finished 2nd/8 participants in my age group, which hurts even more because first place was only 6 minutes faster.',
      },
      {
        type: 'gallery',
        items: [
          {
            src: '/ironman-lagoon-podium.jpg',
            alt: 'Cole on the second-place podium step holding a medal at the Lagoon Triathlon',
          },
          {
            src: '/ironman-lagoon-results.jpg',
            alt: 'Results for Male 20–24: Cole Huetten in 2nd place out of 8',
          },
        ],
      },
      { type: 'h', text: 'Upcoming' },
      {
        type: 'list',
        items: [
          'Apr 4, 2027 · IRONMAN 70.3 Oceanside, CA (half Ironman): 1.2 mile swim, 56 mile bike, 13.1 mile run',
          '2027 · IRONMAN Copenhagen, Denmark (full Ironman): 2.4 mile swim, 112 mile bike, 26.2 mile run',
        ],
      },
      {
        type: 'figure',
        src: '/ironman-gear.jpg',
        alt: 'A red Trek road bike on a Wahoo indoor trainer, with a pair of running shoes on the floor',
        caption: 'My gear: a Trek Madone 6 and ASICS Novablast 6.',
        narrow: true,
      },
    ],
  },
  {
    slug: 'boom-supersonic',
    year: '2026',
    date: '2026 – Present',
    company: 'Boom Supersonic Challenge',
    blurb: 'Building a small jet to fly supersonic',
    bullets: [],
    // Intro, then weekly updates (newest first). Copy an update's blocks to add the next one.
    content: [
      {
        type: 'p',
        text: 'Boom Supersonic is the company building a supersonic passenger jet. They put up an $800,000 prize for the first amateur to fly a homemade remote control jet faster than the speed of sound.',
      },
      {
        type: 'p',
        text: 'The plane has to weigh 55 pounds or less with fuel, it has to use a jet engine (no rockets), and it has to stay supersonic for at least five seconds, and then do it again the same day. The contest runs until the end of 2030.',
      },
      {
        type: 'p',
        text: "Most of the competition is students and hobbyists. The fastest so far is a Georgia Tech student whose jet reportedly hit 491 mph.",
      },
      { type: 'h', text: 'Update #1' },
      { type: 'meta', text: 'November 20, 2026' },
      {
        type: 'p',
        text: "I spent a while reading instead of building, which was a mistake. My first update is a Python bench logger. I'm doing this first because it felt like a logical first step before buying any hardware. I'm not really in the mood to spend money.",
      },
      {
        type: 'p',
        text: "It reads the sensor, saves every reading to a CSV with a timestamp, and plots it. The part I like most is that data doesn't get lost. If the sensor disconnects in the middle of a test, everything recorded before that stays saved.",
      },
    ],
  },
  {
    slug: 'de-googling',
    year: '2026',
    company: 'De-Googling',
    blurb: "I replaced most Google apps with private, self-hosted versions",
    bullets: [],
    // A list of services, not a project itself: comments go on each service's page.
    noComments: true,
    content: [
      // Add more services by adding entries to SUB_ENTRIES and their slugs here.
      { type: 'links', slugs: ['google-drive'] },
    ],
  },
  {
    slug: 'blackout-detail',
    year: '2022',
    date: '2022 – Present',
    company: 'Blackout Detail',
    blurb: "I started and ran a company that cleaned cars at the customer's home",
    bullets: [],
    // Longer write-up, in order. Block types: h, meta, p, img, figure, gallery, stats, ask, links, slides, list.
    content: [
      { type: 'h', text: 'Why I started' },
      {
        type: 'p',
        text: 'I founded Blackout Detail during high school in order to pay for college.',
      },
      { type: 'h', text: 'The timing' },
      {
        type: 'p',
        text: 'I started the company in 2022 (the red arrow seen below) before mobile detailing took off in popularity around the beginning of 2026, as you can see by the spike in internet traffic searching for mobile detailing.',
      },
      {
        type: 'img',
        src: '/blackout-trends.png',
        alt: 'Google Trends chart of US search interest in "mobile detailing" from 2004 to now, with a red arrow at 2022 and a large spike in early 2026',
      },
      { type: 'h', text: 'Growing it' },
      {
        type: 'p',
        text: 'At the business peak, I employed 6 people and owned a fleet of 3 vans/trailers and generated profit well into 6 figures in just under 3 years.',
      },
      {
        type: 'p',
        text: 'I also attempted to lease a shop, which entailed hours upon hours of cold emailing (who would ever let a minor do that). In hindsight, it was a great choice not to do that.',
      },
      { type: 'h', text: 'Today' },
      {
        type: 'p',
        text: "I hardly run the business anymore (I'll detail friends' and family's cars from time to time), but I still get a bunch of calls and website clicks from people who find it on Google. The chart below shows the numbers from my business's Google Business Profile analytics.",
      },
      {
        type: 'stats',
        tabs: [
          {
            key: 'calls',
            label: 'Calls',
            unit: 'calls',
            caption: 'Calls from my Google Business Profile, Jun – Nov 2026',
            data: [
              { label: 'Jun', fullLabel: 'Jun 2026', value: 47 },
              { label: 'Jul', fullLabel: 'Jul 2026', value: 70 },
              { label: 'Aug', fullLabel: 'Aug 2026', value: 72 },
              { label: 'Sep', fullLabel: 'Sep 2026', value: 50 },
              { label: 'Oct', fullLabel: 'Oct 2026', value: 59 },
              { label: 'Nov', fullLabel: 'Nov 2026', value: 9, partial: true },
            ],
          },
          {
            key: 'clicks',
            label: 'Website clicks',
            unit: 'clicks',
            caption: 'Website clicks from my Google Business Profile, Jun – Nov 2026',
            data: [
              { label: 'Jun', fullLabel: 'Jun 2026', value: 13 },
              { label: 'Jul', fullLabel: 'Jul 2026', value: 13 },
              { label: 'Aug', fullLabel: 'Aug 2026', value: 18 },
              { label: 'Sep', fullLabel: 'Sep 2026', value: 13 },
              { label: 'Oct', fullLabel: 'Oct 2026', value: 7 },
              { label: 'Nov', fullLabel: 'Nov 2026', value: 0, partial: true },
            ],
          },
        ],
      },
      { type: 'h', text: 'Other cool/funny things' },
      {
        type: 'list',
        items: [
          'I detailed 2 cars over $300,000 USD',
          'I once crashed a car that I was detailing',
          'I had a partnership with the Minnesota Vikings',
          "My Google business page got shut down multiple times because I wouldn't respond to enough people fast enough",
        ],
      },
    ],
  },
];

const EDUCATION_ENTRIES = [
  {
    year: '2027',
    school: 'University of Minnesota',
    degree: 'B.A. in Computer Science, Minor in Economics',
    location: 'Minneapolis',
    date: 'Expected May 2027',
  },
  {
    year: '2026',
    school: 'DIS Copenhagen',
    degree: 'Study Abroad',
    location: 'Copenhagen, Denmark',
    date: 'Jan 2026 – May 2026',
  },
];

// Pages that open from another page (not listed on the home page).
// "parent" is the slug that the Back button returns to.
const SUB_ENTRIES = [
  {
    slug: 'google-drive',
    parent: 'de-googling',
    year: '2026',
    date: 'December 2026',
    company: 'Google Drive',
    role: 'A private Google Drive',
    blurb: 'A private drive on an old Dell laptop',
    bullets: [],
    content: [
      { type: 'h', text: "Why" },
      {
        type: 'p',
        text: "As privacy gets more and more important, I wanted my own Google Drive, but private. With Google Drive, your files live on Google's computers. I wanted mine on a computer I own. The goal was to have one place for my files that I actually control, and that I can open from my iPhone and my Mac. I had an old Dell XPS 15 sitting around, so that became the server (a computer that stays on and hands files to my other devices).",
      },
      {
        type: 'figure',
        src: '/drive-desk.jpg',
        alt: "Desk with the Dell XPS 15 running the server on the left, a monitor in the middle, and a MacBook on the right",
        caption: "The Dell (left) is the server. My Mac is on the right.",
      },
      {
        type: 'p',
        text: "My first idea was way way bigger. I wanted to build a private search engine for all my documents and photos (my own UI, my own ranking code, the whole thing). I scaled it back so I'd have something I could actually use right away. The files live in a normal folder, so I can still build the search part later.",
      },
      { type: 'h', text: "How it works" },
      {
        type: 'p',
        text: "I decided that I didn't want to wipe Windows from the Dell, so I ran Ubuntu (a free version of Linux) inside it with WSL (a Windows feature that runs Linux right next to Windows), so no USB installer and no new operating system on the Dell. Basically this means that the computer can still act like a normal PC while we do all of this extra stuff on it.",
      },
      {
        type: 'p',
        text: "For the drive itself, I used File Browser Quantum, a free, open source file manager you use in a web browser. It gives me a Google Drive style page to upload, download, and organize my files. I locked it to one folder, turned off sign ups, and made the password at least 14 characters for maximum security.",
      },
      {
        type: 'p',
        text: "The one catch with this is that File Browser only listens on the Dell itself, so nothing else can reach it (like iPhones or my Mac, like how you would visit Google Drive from all your devices). Tailscale is an app I found that fixes that. It makes a private network between just my devices, and Tailscale Serve gives the drive a private HTTPS (encrypted) address on that network. So my phone talks to Tailscale, Tailscale talks to the Dell, and the Dell hands it to File Browser. This means I get to keep this setup even more secure because I didn't open any ports on my router (openings that would let anyone on the internet try to connect).",
      },
      {
        type: 'gallery',
        // phone and Mac screenshots end up the same height
        columns: '1fr 4.25fr',
        columnsMobile: '1fr 2.4fr',
        items: [
          { src: '/drive-iphone.jpg', alt: 'The drive open in a browser on an iPhone, showing one file', caption: 'On my iPhone' },
          { src: '/drive-mac.jpg', alt: 'The same drive open in File Browser Quantum on a Mac', caption: 'Same drive on my Mac' },
        ],
      },
      {
        type: 'figure',
        src: '/drive-tailscale.jpg',
        alt: "Tailscale dashboard listing three connected machines: a MacBook Pro, the Dell, and an iPhone",
        caption: "My Mac, the Dell, and my iPhone on one private network",
      },
      { type: 'h', text: "What went wrong" },
      {
        type: 'p',
        text: "Basically every step took longer than I thought. The Ubuntu install needed admin permission, and then the download just failed. A different download option fixed it. Copy and paste from my Mac to the Dell didn't work either (the terminal literally printed ^V), so I sent every step as a script file and ran it from the Downloads folder, which was absurd. That's what I get for working with an old Dell lol.",
      },
      { type: 'h', text: "What's next" },
      {
        type: 'p',
        text: "There's still some problems with this setup because there's no backup stored anywhere, which means I'm hesitant to put all my files in here. The PC also has to always stay on, which is annoying. A big part of the project was to have my own RAG pipeline (an AI search that can answer questions about my files) and I just haven't gotten to it yet, but coming soon!",
      },
    ],
  },
];

const PROJECT_SLUGS = new Set(
  [...SIDE_QUEST_ENTRIES, ...SUB_ENTRIES].map((entry) => entry.slug),
);

const ENTRY_BY_SLUG = [
  ...EXPERIENCE_ENTRIES,
  ...SIDE_QUEST_ENTRIES,
  ...SUB_ENTRIES,
].reduce(
  (map, entry) => {
    map[entry.slug] = entry;
    return map;
  },
  {},
);

function getRouteFromHash(hash) {
  if (!hash) {
    return null;
  }

  const normalizedHash = hash.replace(/^#\/?/, '');
  const [route, slug] = normalizedHash.split('/');

  if (route === 'experience' && slug && ENTRY_BY_SLUG[slug]?.bullets) {
    return { type: 'experience', slug };
  }

  return null;
}

const HOME_SCROLL_STORAGE_KEY = 'home-scroll-y';

function getCurrentScrollY() {
  return (
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0
  );
}

function rememberHomeScrollDepth() {
  try {
    sessionStorage.setItem(HOME_SCROLL_STORAGE_KEY, String(getCurrentScrollY()));
  } catch {
    // No-op if storage is unavailable.
  }
}

function restoreHomeScrollDepth() {
  let storedValue = null;

  try {
    storedValue = sessionStorage.getItem(HOME_SCROLL_STORAGE_KEY);
  } catch {
    return;
  }

  if (storedValue === null) {
    return;
  }

  const targetScroll = Number(storedValue);
  if (!Number.isFinite(targetScroll)) {
    try {
      sessionStorage.removeItem(HOME_SCROLL_STORAGE_KEY);
    } catch {
      // No-op if storage is unavailable.
    }
    return;
  }

  // The home page's scroll height is recalculated a few frames after the
  // route changes (see App.js), so a single scrollTo gets clamped near the
  // top. Keep re-applying until the position sticks, for up to ~1.5s.
  const target = Math.max(targetScroll, 0);
  const startedAt = performance.now();

  const tryScroll = () => {
    window.scrollTo(0, target);
    const reached = Math.abs(getCurrentScrollY() - target) < 2;
    if (!reached && performance.now() - startedAt < 1500) {
      window.requestAnimationFrame(tryScroll);
    }
  };

  window.requestAnimationFrame(tryScroll);

  try {
    sessionStorage.removeItem(HOME_SCROLL_STORAGE_KEY);
  } catch {
    // No-op if storage is unavailable.
  }
}

// Inline formatting inside paragraph text:
//   [label](url)  -> link (site paths starting with / or http(s) URLs only), opens in a new tab
//   **text**      -> bold
const INLINE = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)|\*\*([^*]+)\*\*/g;

function renderInline(text) {
  const parts = [];
  let last = 0;
  let match;
  INLINE.lastIndex = 0;
  while ((match = INLINE.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[3]) {
      parts.push(
        <strong key={match.index} className={styles.inlineBold}>
          {match[3]}
        </strong>,
      );
    } else {
      parts.push(
        <a
          key={match.index}
          className={styles.inlineLink}
          href={match[2]}
          target="_blank"
          rel="noopener noreferrer"
        >
          {match[1]}
        </a>,
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length ? parts : text;
}

function DetailContent({ blocks }) {
  return (
    <div className={styles.detailBody}>
      {blocks.map((block, index) => {
        if (block.type === 'img') {
          return (
            <figure key={index} className={styles.detailFigure}>
              <img src={block.src} alt={block.alt} loading="lazy" />
            </figure>
          );
        }

        if (block.type === 'h') {
          return (
            <h2 key={index} className={styles.detailHeading}>
              {block.text}
            </h2>
          );
        }

        if (block.type === 'ask') {
          return <AskCole key={index} suggestions={block.suggestions} />;
        }

        if (block.type === 'meta') {
          return (
            <p key={index} className={styles.detailUpdateDate}>
              {block.text}
            </p>
          );
        }

        if (block.type === 'links') {
          return (
            <ul key={index} className={styles.rowList}>
              {block.slugs
                .map((slug) => ENTRY_BY_SLUG[slug])
                .filter(Boolean)
                .map((entry) => (
                  <EntryRow
                    key={entry.slug}
                    entry={{ ...entry, role: undefined, year: undefined, blurb: undefined }}
                  />
                ))}
            </ul>
          );
        }

        if (block.type === 'figure') {
          return (
            <figure
              key={index}
              className={`${styles.detailFigure} ${block.narrow ? styles.figureNarrow : ''}`}
            >
              <img src={block.src} alt={block.alt} loading="lazy" />
              {block.caption ? (
                <figcaption className={styles.figCaption}>{block.caption}</figcaption>
              ) : null}
            </figure>
          );
        }

        if (block.type === 'slides') {
          return (
            <SlideViewer key={index} id={block.id} title={block.title} slides={block.slides} />
          );
        }

        if (block.type === 'gallery') {
          return (
            <div
              key={index}
              className={styles.gallery}
              style={{ '--cols': block.columns, '--cols-mobile': block.columnsMobile }}
            >
              {block.items.map((photo) => (
                <figure key={photo.src} className={styles.galleryItem}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  {photo.caption ? (
                    <figcaption className={styles.figCaption}>{photo.caption}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          );
        }

        if (block.type === 'stats') {
          return <StatsChart key={index} tabs={block.tabs} />;
        }

        if (block.type === 'list') {
          return (
            <div key={index}>
              {block.title ? (
                <p className={styles.detailListTitle}>{block.title}</p>
              ) : null}
              <ul className={styles.detailBodyList}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }

        return <p key={index}>{renderInline(block.text)}</p>;
      })}
    </div>
  );
}

function EntryDetail({ entry, onBack }) {
  // Projects (side quests and their sub-pages) don't show dates.
  const meta = PROJECT_SLUGS.has(entry.slug)
    ? [entry.location].filter(Boolean)
    : [entry.date || entry.year, entry.location].filter(Boolean);

  return (
    <article className={styles.detailPage}>
      <button type="button" className={styles.backButton} onClick={onBack}>
        <span className={styles.backArrow} aria-hidden="true">
          ←
        </span>
        Back
      </button>

      <header className={styles.detailHeader}>
        {meta.length ? (
          <p className={styles.detailMeta}>{meta.join(' · ')}</p>
        ) : null}
        <h1 className={styles.detailTitle}>{entry.company}</h1>
        {entry.role ? <p className={styles.detailRole}>{entry.role}</p> : null}
      </header>

      {entry.bullets.length ? (
        <ul className={styles.detailList}>
          {entry.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}

      {entry.content ? <DetailContent blocks={entry.content} /> : null}

      {entry.noComments ? null : <Comments slug={entry.slug} />}
    </article>
  );
}

function EntryRow({ entry, onClick, plain }) {
  const body = (
    <>
      <span className={styles.rowText}>
        <sup>{entry.year}</sup>
        <span className={styles.rowTitle}>{entry.company}</span>
        {entry.blurb ? (
          <span className={styles.rowBlurb}>{entry.blurb}</span>
        ) : null}
        {entry.location ? `, ${entry.location}` : null}
        {entry.role ? (
          <>
            {' '}
            — <i>{entry.role}</i>
          </>
        ) : null}
      </span>
      {entry.bullets ? (
        <span className={styles.rowArrow} aria-hidden="true">
          →
        </span>
      ) : null}
    </>
  );

  // Entries without bullets have no detail page, so they render as a static card.
  return (
    <li className={styles.rowItem}>
      {entry.bullets ? (
        <a
          href={`#/experience/${entry.slug}`}
          className={`${styles.row} ${styles.rowLink}`}
          onClick={onClick}
        >
          {body}
        </a>
      ) : (
        <div className={`${styles.row} ${plain ? styles.rowPlain : ''}`}>
          {body}
        </div>
      )}
    </li>
  );
}

function Face() {
  const [activeRoute, setActiveRoute] = React.useState(() =>
    getRouteFromHash(window.location.hash),
  );

  const activeEntry = activeRoute ? ENTRY_BY_SLUG[activeRoute.slug] : null;

  React.useEffect(() => {
    function handleHashChange() {
      const route = getRouteFromHash(window.location.hash);
      setActiveRoute(route);

      if (route) {
        window.scrollTo(0, 0);
        return;
      }

      restoreHomeScrollDepth();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  function handleDetailLinkClick() {
    rememberHomeScrollDepth();
  }

  function handleBackArrowClick() {
    window.location.hash =
      activeEntry && activeEntry.parent ? `/experience/${activeEntry.parent}` : '/';
  }

  if (activeEntry) {
    return (
      <main className={styles.printPage}>
        <img
          className={styles.printBackgroundImage}
          src="/cube.svg"
          alt="Printable website"
          aria-hidden="true"
        />
        <div className={styles.printContent}>
          <EntryDetail entry={activeEntry} onBack={handleBackArrowClick} />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.printPage}>
      <img
        className={styles.printBackgroundImage}
        src="/cube.svg"
        alt="Printable website"
        aria-hidden="true"
      />
      <div className={styles.printContent}>
        <header>
          <div className={styles.headerIntro}>
            <div className={styles.nameRow}>
              <h1 className={styles.nameHeading}>Cole Huetten</h1>
            </div>
          </div>
        </header>

        <div className={styles.container}>
          <article>
            <p className={styles.tagline}>
              Student — trying a bunch of things
            </p>
            <ul className={styles.contactList}>
              <li>huett054@umn.edu</li>
              <li>
                <a
                  href="https://x.com/ColeHuetten"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  x.com/colehuetten
                </a>
                <a
                  href="https://www.linkedin.com/in/colehuetten/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </article>

          <section>
            <h2>Work Experience</h2>
            <hr />
            <ul className={styles.rowList}>
              {EXPERIENCE_ENTRIES.map((entry) => (
                <EntryRow
                  key={entry.slug}
                  entry={entry}
                  onClick={handleDetailLinkClick}
                />
              ))}
            </ul>
          </section>

          <section>
            <h2>Side Quests / Projects</h2>
            <hr />
            <ul className={styles.rowList}>
              {SIDE_QUEST_ENTRIES.map((entry) => (
                <EntryRow
                  key={entry.slug}
                  entry={{ ...entry, year: undefined }}
                  onClick={handleDetailLinkClick}
                />
              ))}
            </ul>
          </section>

          <section>
            <h2>Education</h2>
            <hr />
            <ul className={styles.rowList}>
              {EDUCATION_ENTRIES.map((entry) => (
                <EntryRow
                  key={entry.school}
                  plain
                  entry={{
                    year: entry.year,
                    company: entry.school,
                    role: entry.degree,
                    location: entry.location,
                  }}
                />
              ))}
            </ul>
          </section>

          <section>
            <h2>Things I'm Interested In</h2>
            <hr />

            <article>
              <div>
                <p className={styles.likesText}>
                  Getting rid of unregulated casinos contributing to youth
                  gambling habits, expanding rail across the United States,
                  aerospace, Formula 1, individualism, punishment for crime.
                </p>
              </div>
            </article>
          </section>

          <footer className={styles.footer}>
            <p>
              <a href="mailto:huett054@umn.edu">Email</a>{' '}
              <a
                href="https://www.linkedin.com/in/colehuetten/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default Face;
