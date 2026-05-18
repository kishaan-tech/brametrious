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
        <div style={{ padding: '75% 0 0 0', position: 'relative' }}>
          <iframe
            src="https://player.vimeo.com/video/1193093689?badge=0&autopause=0&player_id=0&app_id=58479"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
            title="Latest VSL"
          />
        </div>
      </div>
    </section>
  );
}
