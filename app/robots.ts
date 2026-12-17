import type {MetadataRoute} from 'next';
import {siteUrl} from '@/lib/content';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots{return {
  rules:['*','Googlebot','Bingbot','OAI-SearchBot','PerplexityBot'].map(userAgent => ({
    userAgent, allow:'/', disallow:'/api/',
  })),
  ...(siteUrl?{sitemap:new URL('/sitemap.xml',siteUrl).href}:{}),
};}
