import { PROOF_IMAGES } from '../data/assets';

export default function ProofWall() {
  return (
    <section>
      <div className="rh-container">
        <h2 className="rh-headline">
          <span className="rh-red">And Here's What</span>
          <span className="rh-white"> The Rest Have To Say</span>
        </h2>
      </div>

      <div className="proof-wall">
        <div className="proof-masonry">
          {PROOF_IMAGES.map((src, i) => (
            <div className="proof-item" key={i}>
              <img src={src} alt={`Testimonial ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
