export default function Hero() {
  return (
    <section>
      <img
        src="/assets/Black__Blue_Minimalist_Modern_Initial_Font_Logo_2.png"
        alt="HT Inner Circle"
        className="hero-logo"
      />

      <div className="desk-headline-wrap">
        <h1 className="desk-headline">
          How To Make <span className="red-text">$15K/Month</span> With The{' '}
          <span className="hl-red-box">One</span> Skill Every Online Business Is
          Already Paying For...
        </h1>
      </div>

      <div className="mob-headline-wrap">
        <h1 className="mob-headline">
          How To Make <span className="red-text">$15K/Month</span> With The{' '}
          <span className="hl-red-box">One</span> Skill Every Online Business Is
          Already Paying For...
        </h1>
      </div>

      <p className="hero-subheadline">
        ...It's not dropshipping or trading or a complex business model
      </p>

      <div className="main-vertical-video">
        <video
          src="/assets/Latest%20VSL%20.mp4"
          controls
          playsInline
          preload="metadata"
        >
          Drop <code>vsl.mp4</code> into <code>public/assets/</code> to enable the video.
        </video>
      </div>
    </section>
  );
}
