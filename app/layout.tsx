import type {Metadata, Viewport} from 'next';
import './globals.css';
import {Footer} from '@/components/footer';
import {Header} from '@/components/site';
import {siteUrl, companyName} from '@/lib/site-config';
export const metadata:Metadata={
  title:{default:'OrbisNest Technologies | Software, Web & AI Development',template:'%s | OrbisNest Technologies'},
  description:'Build custom software, websites, mobile apps, CRM systems and AI automation with OrbisNest Technologies.',
  applicationName:companyName,
  authors:[{name:companyName}],creator:companyName,publisher:companyName,
  category:'Technology',
  robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},
  icons:{
    icon:[
      {url:'/favicon.ico',type:'image/x-icon',sizes:'16x16 32x32 48x48'},
      {url:'/brand-icon.png',type:'image/png',sizes:'192x192'},
    ],
    apple:{url:'/apple-touch-icon.png',type:'image/png',sizes:'180x180'},
  },
  verification:{
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?{google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION}:{}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?{other:{'msvalidate.01':process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION}}:{}),
  },
  ...(siteUrl?{metadataBase:new URL(siteUrl)}:{}),
};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#071D49'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" data-scroll-behavior="smooth"><head><link rel="preload" href="/parkinsans-4.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/></body></html>}
