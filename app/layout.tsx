import type {Metadata, Viewport} from 'next';
import './globals.css';
import {Header,Footer} from '@/components/site';
import {siteUrl, companyName} from '@/lib/site-config';
export const metadata:Metadata={
  title:{default:'OrbisNexa Technologies | Software, Web & AI Development',template:'%s | OrbisNexa Technologies'},
  description:'Build custom software, websites, mobile apps, CRM systems and AI automation with OrbisNexa Technologies.',
  applicationName:companyName,
  authors:[{name:companyName}],creator:companyName,publisher:companyName,
  category:'Technology',
  robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},
  icons:{icon:{url:'/logo.png',type:'image/png'}},
  verification:{
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?{google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION}:{}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?{other:{'msvalidate.01':process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION}}:{}),
  },
  ...(siteUrl?{metadataBase:new URL(siteUrl)}:{}),
};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#061f46'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
