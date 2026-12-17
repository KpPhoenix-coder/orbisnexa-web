'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Clock3, Search, SearchX, X} from 'lucide-react';
import {archivePath, archivePageCount, articlesPerPage, filterArticles, pageItems, type ArticleCard} from '@/lib/blog';

function Pagination({page, total}: {page: number; total: number}) {
  const last = archivePageCount(total);
  if (last <= 1) return null;
  const pages = [...new Set([1, page - 1, page, page + 1, last])].filter(n => n > 0 && n <= last);
  return <nav aria-label="Blog pages" className="journal-pages">
    {page > 1 && <Link href={archivePath(page - 1)} rel="prev" aria-label="Previous page"><ArrowLeft size={17}/></Link>}
    {pages.map((n, i) => <span key={n}>
      {i > 0 && pages[i - 1] < n - 1 && <span aria-hidden>…</span>}
      {page === n ? <span aria-current="page">{n}</span> : <Link href={archivePath(n)} aria-label={'Page ' + n}>{n}</Link>}
    </span>)}
    {page < last && <Link href={archivePath(page + 1)} rel="next" aria-label="Next page"><ArrowRight size={17}/></Link>}
  </nav>;
}

export function BlogLibrary({cards, page}: {cards: ArticleCard[]; page: number}) {
  const [topic, setTopic] = useState('');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(articlesPerPage);
  const search = useRef<HTMLInputElement>(null);
  const topics = [...new Set(cards.map(item => item.category))];
  const filtering = Boolean(topic || query.trim());
  const matches = filterArticles(cards, topic, query);
  const visible = filtering ? matches.slice(0, limit) : pageItems(cards, page);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('topic');
    if (category && cards.some(item => item.category === category)) setTopic(category);
    setQuery(params.get('q') || '');
  }, [cards]);

  function update(category: string, text: string) {
    setTopic(category);
    setQuery(text);
    setLimit(articlesPerPage);
    const url = new URL(location.href);
    if (category) url.searchParams.set('topic', category);
    else url.searchParams.delete('topic');
    if (text.trim()) url.searchParams.set('q', text.trim());
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url);
  }

  return <>
    <div className="journal-tools">
      {topics.length <= 5 && <div className="journal-tabs" role="group" aria-label="Filter by topic">
        {['', ...topics].map(category => <button key={category} type="button" aria-pressed={topic === category}
          onClick={() => update(category, query)}>{category || 'All articles'}</button>)}
      </div>}
      <label className="journal-select">
        <select aria-label="Filter by topic" value={topic} onChange={event => update(event.target.value, query)}>
          <option value="">All articles</option>
          {topics.map(category => <option key={category}>{category}</option>)}
        </select>
        <ChevronDown size={16} aria-hidden/>
      </label>
      <div className="journal-search">
        <Search size={18} aria-hidden/>
        <input ref={search} type="search" aria-label="Search articles" placeholder="Search articles"
          value={query} onChange={event => update(topic, event.target.value)}/>
        {query && <button type="button" aria-label="Clear search" onClick={() => {update(topic, ''); search.current?.focus()}}>
          <X size={16} aria-hidden/>
        </button>}
      </div>
    </div>
    <div className={filtering ? 'journal-result' : 'sr-only'} role="status">
      {matches.length} {matches.length === 1 ? 'article' : 'articles'}{topic && ' in ' + topic}
      {filtering && <button type="button" onClick={() => update('', '')}>Clear filters</button>}
    </div>
    <div className="journal-grid">
      {visible.map((item, i) => (
        <article className="journal-entry" key={item.href}>
          <Link href={item.href} aria-label={item.title}>
            <div className="journal-photo">
              <img src={item.image} alt={item.alt} width={1440} height={item.height} srcSet={item.thumbnail + ' 640w, ' + item.image + ' 1440w'}
                sizes="(max-width: 620px) 100vw, (max-width: 980px) 47vw, (max-width: 1400px) 31vw, 420px"
                loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async"/>
            </div>
            <div className="journal-info">
              <div className="guide-meta">
                <span>{item.category}</span><span><Clock3 size={14} aria-hidden/>{item.minutes} min read</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              <span className="journal-read">Read article <ArrowUpRight aria-hidden size={17}/></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
    {!matches.length && <div className="journal-empty">
      <SearchX size={30} aria-hidden/>
      <h2>No matching articles</h2>
      <p>Try a shorter search or choose another topic.</p>
    </div>}
    {filtering ? visible.length < matches.length &&
      <button className="journal-more" type="button" onClick={() => setLimit(limit + articlesPerPage)}>Show more articles <ChevronDown size={16}/></button>
      : <Pagination page={page} total={cards.length}/>}
  </>;
}
