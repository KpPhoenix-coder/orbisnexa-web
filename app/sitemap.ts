import type {MetadataRoute} from 'next';
import {services,industries,posts,siteUrl} from '@/lib/content';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{if(!siteUrl)return [];return ['', 'about','services','industries','portfolio','blog','contact','privacy-policy','terms',...services.map(s=>'services/'+s.slug),...industries.map(s=>'industries/'+s.slug),...posts.map(s=>'blog/'+s.slug)].map(p=>({url:new URL('/'+(p?p+'/':''),siteUrl).href}));}
