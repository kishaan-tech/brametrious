import { useEffect } from 'react';

const VIDALYTICS_EMBED_ID = 'vidalytics_embed_QjGUkiJ_8R38ZVRX';
const VIDALYTICS_BASE = 'https://fast.vidalytics.com/embeds/eYve78jU/QjGUkiJ_8R38ZVRX/';

function VidalyticsPlayer() {
  useEffect(() => {
    if (document.getElementById('vidalytics-loader')) return;
    const s = document.createElement('script');
    s.id = 'vidalytics-loader';
    s.type = 'text/javascript';
    s.text = `(function (v, i, d, a, l, y, t, c, s) {
  y='_'+d.toLowerCase();c=d+'L';if(!v[d]){v[d]={};}if(!v[c]){v[c]={};}if(!v[y]){v[y]={};}var vl='Loader',vli=v[y][vl],vsl=v[c][vl + 'Script'],vlf=v[c][vl + 'Loaded'],ve='Embed';
  if (!vsl){vsl=function(u,cb){
    if(t){cb();return;}s=i.createElement("script");s.type="text/javascript";s.async=1;s.src=u;
    if(s.readyState){s.onreadystatechange=function(){if(s.readyState==="loaded"||s.readyState=="complete"){s.onreadystatechange=null;vlf=1;cb();}};}else{s.onload=function(){vlf=1;cb();};}
    i.getElementsByTagName("head")[0].appendChild(s);
  };}
  vsl(l+'loader.min.js',function(){if(!vli){var vlc=v[c][vl];vli=new vlc();}vli.loadScript(l+'player.min.js',function(){var vec=v[d][ve];t=new vec();t.run(a);});});
})(window, document, 'Vidalytics', '${VIDALYTICS_EMBED_ID}', '${VIDALYTICS_BASE}');`;
    document.body.appendChild(s);
  }, []);

  return (
    <div
      id={VIDALYTICS_EMBED_ID}
      style={{ width: '100%', position: 'relative', paddingTop: '56.25%' }}
    />
  );
}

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
        <VidalyticsPlayer />
      </div>
    </section>
  );
}
