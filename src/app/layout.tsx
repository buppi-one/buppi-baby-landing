import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted variable fonts (latin subset, from @fontsource-variable, OFL) so
// the build does not depend on fetching Google Fonts at build time.
const outfit = localFont({
  src: "./fonts/outfit-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-outfit",
  display: "swap",
});

const quicksand = localFont({
  src: "./fonts/quicksand-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-quicksand",
  display: "swap",
  // Only referenced through --font-rounded, which no element uses yet.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://buppi.baby"),
  // iOS Safari Smart App Banner: native one-tap "View in App Store" strip.
  // Keeps ad traffic (which must land on the site) one tap from the store.
  itunes: { appId: "6759115928" },
  title: "Buppi Baby - Cuidado Completo para o seu Bebê",
  description:
    "Registre sono, amamentação, fraldas e marcos do desenvolvimento do seu bebê. Simples, bonito e gratuito.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    title: "Buppi Baby",
    description:
      "O melhor app para acompanhar a rotina do seu bebê. Amamentação, sono, fraldas e marcos em um só lugar.",
    images: [{ url: "/og/home-pt-BR.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buppi Baby",
    description:
      "O melhor app para acompanhar a rotina do seu bebê. Amamentação, sono, fraldas e marcos em um só lugar.",
    images: ["/og/home-pt-BR.jpg"],
  },
};

// Auto-redirect to the user's stored locale on first paint. Skips blog
// article and category pages because their slugs differ per locale — those
// are handled by the per-article RedirectScript which has the slug map.
const localeInit = `(function(){try{var p=location.pathname;if(/^\\/(en|es|fr)(\\/|$)/.test(p))return;if(/^\\/blog\\/[^\\/]/.test(p))return;var supported=['en','es','fr'];var stored=localStorage.getItem('locale');if(!stored||supported.indexOf(stored)===-1)return;var stripped=p==='/'?'':p.replace(/\\/$/,'');location.replace('/'+stored+stripped+'/'+location.search+location.hash);}catch(e){}})();`;
const themeInit = `(function(){try{var t=localStorage.getItem('theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

// GA4 — "Buppi Baby Web" stream on the app's Firebase-linked property.
// Captures UTM parameters from paid traffic (Meta ads) natively.
const GA_ID = "G-HMTMN5BRLT";
// Google Ads — same gtag.js library, second config target. Conversion actions
// are imported from GA4 key events (app_store_click) in the Ads UI.
const ADS_ID = "AW-18440989814";
// Blog CTAs link to /#baixar, not to the stores, so a click there is a
// separate funnel step: links carrying data-cta fire cta_click (cta_id +
// page_path) and stash "path|cta" in sessionStorage; the eventual store
// click reports it as cta_from, tying the store conversion back to the
// article that produced it.
// scroll_depth fires once per page at 25/50/75/90% of the scrollable height,
// so a campaign's drop-off down the page is visible (GA's own scroll event
// only reports 90%).
// app_store_click is registered as a GA4 key event (conversion) — delegated
// listener so every store badge/CTA on the site reports without per-component
// wiring. Scheme navigations (itms/extbrowser) tear the IG webview down so
// fast the GA beacon was being lost — hence the 300ms grace before leaving
// (found on day 3 of the campaign: store clicks flatlined while signups kept
// arriving).
// The Instagram/Facebook iOS in-app browser silently swallows apps.apple.com
// navigations (and, in current IG builds, itms-apps:// too). In the Instagram
// webview the primary path is instagram://extbrowser (reopens the store URL
// in Safari, instant); itms-apps:// is the timed fallback and the primary for
// the Facebook webview, where the extbrowser scheme doesn't exist.
const gaInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');gtag('config','${ADS_ID}');try{var bbu=new URLSearchParams(location.search).get('utm_content');if(bbu)sessionStorage.setItem('bb_utm',bbu);}catch(e){}(function(){var marks=[25,50,75,90],sent={};var check=function(){var d=document.documentElement;var total=d.scrollHeight-window.innerHeight;if(total<=0)return;var pct=(window.scrollY/total)*100;for(var i=0;i<marks.length;i++){var m=marks[i];if(pct>=m&&!sent[m]){sent[m]=true;gtag('event','scroll_depth',{percent:m,page_path:location.pathname});}}};window.addEventListener('scroll',check,{passive:true});})();document.addEventListener('click',function(e){var t=e.target;var a=t&&t.closest?t.closest('a[href]'):null;if(!a)return;var h=a.href||'';var cid=a.getAttribute('data-cta');if(cid){try{sessionStorage.setItem('bb_cta_from',location.pathname+'|'+cid);}catch(e2){}gtag('event','cta_click',{cta_id:cid,page_path:location.pathname});return;}var s=h.indexOf('apps.apple.com')>-1?'app_store':h.indexOf('play.google.com')>-1?'play_store':null;if(!s)return;var from='(none)';try{from=sessionStorage.getItem('bb_cta_from')||'(none)';}catch(e3){}var ua=navigator.userAgent||'';var iOS=/iPhone|iPad|iPod/.test(ua);var isIG=/Instagram/.test(ua);var isFB=/FBAN|FBAV|FB_IAB/.test(ua);var cr=null;try{cr=new URLSearchParams(location.search).get('utm_content')||sessionStorage.getItem('bb_utm');}catch(e){}var via=s;if(s==='app_store'&&iOS&&(isIG||isFB)){via=isIG?'app_store_extbrowser':'app_store_itms';e.preventDefault();}gtag('event','app_store_click',{store:s,link_url:h,via:via,creative:cr||'(none)',cta_from:from});if(via==='app_store_extbrowser'){var went=false;var go=function(){if(went)return;went=true;location.href='instagram://extbrowser/?url='+encodeURIComponent(h);};setTimeout(go,300);setTimeout(function(){if(!document.hidden){gtag('event','app_store_click',{store:s,link_url:h,via:'app_store_itms_fallback',creative:cr||'(none)',cta_from:from});setTimeout(function(){location.href=h.replace('https://apps.apple.com','itms-apps://apps.apple.com');},300);}},1500);}else if(via==='app_store_itms'){setTimeout(function(){location.href=h.replace('https://apps.apple.com','itms-apps://apps.apple.com');},300);}});`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${outfit.variable} ${quicksand.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeInit }} />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: gaInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
