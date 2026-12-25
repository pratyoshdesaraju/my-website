// src/pages/Eli.jsx
import { PageHead } from '../components/ui';
import './Eli.css';

const ELI_URL = 'https://eli-shiru.pratyosh-desaraju.workers.dev/';

export default function Eli() {
  return (
    <div className="screen">
      <PageHead
        eyebrow="ELI"
        title="ELI-Shiru"
        lead="A study companion that explains any topic at the level you choose. Try it below."
      />
      <div className="eli-frame-wrap">
        <iframe
          className="eli-frame"
          src={ELI_URL}
          title="ELI-Shiru study companion"
          loading="lazy"
          allow="clipboard-write"
        />
      </div>
      <p className="muted small eli-note">
        Hosted on free tiers, so the first answer can take up to a minute while the server wakes up.{' '}
        <a href={ELI_URL} target="_blank" rel="noopener noreferrer">
          Open in a new tab
        </a>
      </p>
    </div>
  );
}
