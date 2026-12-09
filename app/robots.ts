import type {MetadataRoute} from 'next';
import {siteUrl} from '@/lib/content';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots{return {
  rules:[{userAgent:'*',allow:'/'},{userAgent:'OAI-SearchBot',allow:'/'},{userAgent:'PerplexityBot',allow:'/'}],
  ...(siteUrl?{sitemap:new URL('/sitemap.xml',siteUrl).href}:{}),
};}
