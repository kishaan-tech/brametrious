import { useEffect, useRef, useState } from 'react';

const TF_LIVE_ID = '01KRVPX7RX16AXYJ458P089CVF';
const TF_SCRIPT_SRC = 'https://embed.typeform.com/next/embed.js';

function FallbackForm() {
  return (
    <div className="tf-fallback" aria-label="Application form">
      <div className="tf-fallback-logo">HT Inner Circle</div>
      <div className="tf-fallback-question">
        <span className="tf-fallback-q-number">1</span>
        <span>You ready to start?<span style={{ color: '#1e40af' }}>*</span></span>
      </div>
      <div className="tf-fallback-options">
        <button className="tf-fallback-option" type="button">
          <span className="tf-fallback-letter">A</span>
          <span>Yes</span>
        </button>
        <button className="tf-fallback-option" type="button">
          <span className="tf-fallback-letter">B</span>
          <span>No</span>
        </button>
      </div>
      <button className="tf-fallback-ok" type="button">OK</button>
    </div>
  );
}

export default function ApplicationForm() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (document.querySelector(`script[src="${TF_SCRIPT_SRC}"]`)) return;
    const s = document.createElement('script');
    s.src = TF_SCRIPT_SRC;
    s.async = true;
    s.onerror = () => setFailed(true);
    document.body.appendChild(s);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const iframe = mountRef.current?.querySelector('iframe');
      if (!iframe) setFailed(true);
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="application-form" className="tf-wrap">
      {!failed ? (
        <div ref={mountRef} className="tf-frame">
          <div data-tf-live={TF_LIVE_ID} />
        </div>
      ) : (
        <FallbackForm />
      )}
      <p className="tf-instruction">
        (Watch The Full Video So You Have An Understanding Before Applying)
      </p>
    </section>
  );
}
