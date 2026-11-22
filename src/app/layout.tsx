import type {Metadata,Viewport} from "next";
import {StoreChrome} from "@/components/StoreChrome";
import {loadStore} from "@/lib/live-store";
import {seoMeta} from "@/lib/seo";
import "./globals.css";
import "./festival.css";
import "./visual-upgrade.css";
import "./product-theme-polish.css";
import "./engagement.css";
import "./luxury-home.css";
import "./atelier-v2.css";
import "./atelier-v3-polish.css";
import "./atelier-v4.css";
import "./atelier-v5-space.css";
import "./atelier-v6-categories.css";
export async function generateMetadata():Promise<Metadata>{
 const store=await loadStore();
 const base=seoMeta(store,"/",{title:store.settings.seoTitle||store.settings.storeName,
  description:store.settings.seoDescription||store.settings.description});
 // Child routes override noindex explicitly after checking published content.
 return {...base,alternates:undefined,robots:{index:false,follow:false}};
}
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#071b33"};
export const dynamic="force-dynamic";
export default async function RootLayout({children}:{children:React.ReactNode}){const store=await loadStore();return <html lang="fa" dir="rtl"><head>
<link rel="preload" as="image" href="/images/atelier-v4-hero-mobile.webp" media="(max-width:760px)" fetchPriority="high"/>
<link rel="preload" as="image" href="/images/atelier-v4-hero-desktop.webp" media="(min-width:761px)" fetchPriority="high"/>
<script dangerouslySetInnerHTML={{__html:"try{var u=navigator.userAgent;var legacy=/iP(?:hone|ad|od)/.test(u)&&/OS (?:[0-9]|1[0-5])_/.test(u);if(legacy)document.documentElement.classList.add('atelier-legacy-device')}catch(e){}"}}/>
<style>{".atelier-legacy-device .atelier-intro{display:none!important}"}</style>
</head><body><StoreChrome store={store}>{children}</StoreChrome></body></html>}
