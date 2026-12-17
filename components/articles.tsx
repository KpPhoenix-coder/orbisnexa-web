import Link from 'next/link';
import {ArrowRight, ArrowUpRight, Check, ChevronRight, Clock3, ExternalLink} from 'lucide-react';
import {guideProject} from '@/lib/related-work';
import {projectPath} from '@/lib/portfolio-content';
import {BlogLibrary} from './blog-library';
import {ArticleContents} from './article-contents';
import {articleCard, articlePath, articlePhoto, posts, readingMinutes, relatedPosts, type Article} from '@/lib/articles';
import {archiveCopy, archiveStructuredData, articleStructuredData, serializeJsonLd} from '@/lib/seo';
import {industryContent} from '@/lib/industry-content';
import './articles.css';
import './blog.css';

function Photo({post, sizes, priority = false}: {post: Article; sizes: string; priority?: boolean}) {
  return <img
    src={articlePhoto(post)}
    srcSet={articlePhoto(post, 320) + ' 320w, ' + articlePhoto(post, 640) + ' 640w, ' + articlePhoto(post) + ' 1440w'}
    sizes={sizes} width={1440} height={post.photo.height} alt={post.photo.alt}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async"
  />;
}

function ArticleMeta({post}: {post: Article}) {
  return <div className="guide-meta">
    <span>{post.category}</span>
    <span><Clock3 size={14} aria-hidden/>{readingMinutes(post)} min read</span>
  </div>;
}

export function ArticleDirectory() {
  const articles = posts.slice(0, 3);
  return <section className="guide-directory" id="insights" aria-labelledby="guides-title">
    <div className="wrap guide-layout">
      <div className="guide-heading">
        <p className="nx-eyebrow">From the blog</p>
        <h2 id="guides-title">Software development <span>guides.</span></h2>
      </div>
      <Link href="/blog/" className="guide-index-link">View all articles <ArrowUpRight size={17} aria-hidden/></Link>
      <div className="guide-grid">
        {articles.map((post, i) => (
          <article key={post.slug} className={i === 0 ? 'guide-lead' : 'guide-story'}>
            <Link className="guide-card" href={articlePath(post)} aria-labelledby={'guide-' + post.slug}>
              <div className="guide-frame">
                <Photo post={post} sizes={i === 0
                  ? '(max-width: 900px) 100vw, (max-width: 1400px) 50vw, 666px'
                  : '(max-width: 620px) 36vw, (max-width: 900px) 46vw, 220px'}/>
              </div>
              <div className="guide-copy">
                <ArticleMeta post={post}/>
                <h3 id={'guide-' + post.slug}>{post.title}</h3>
                <p>{post.summary}</p>
                <span className="guide-read">Read article <ArrowRight size={16} aria-hidden/></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  </section>;
}

export function BlogArchive({page}: {page: number}) {
  return <section className="journal" id="insights" aria-labelledby="guides-title">
    <script type="application/ld+json" id="blog-schema" dangerouslySetInnerHTML={{__html:serializeJsonLd(archiveStructuredData(posts, page))}}/>
    <div className="wrap">
      <nav className="guide-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><ChevronRight size={14} aria-hidden/>
        {page === 1 ? <span aria-current="page">Blog</span> : <>
          <Link href="/blog/">Blog</Link><ChevronRight size={14} aria-hidden/>
          <span aria-current="page">Page {page}</span>
        </>}
      </nav>
      <header className="journal-heading">
        <h1 id="guides-title">Software development <span>&amp; AI insights{page > 1 ? ' – Page ' + page : '.'}</span></h1>
        <p>{page === 1 ? 'Explore software guides by industry or service, from clinic scheduling to CRM and AI automation.' : archiveCopy(page).description}</p>
      </header>
      <BlogLibrary key={page} cards={posts.map(articleCard)} page={page}/>
      <div className="journal-contact">
        <div><h2>Planning a software project?</h2><p>Talk through your requirements with OrbisNest.</p></div>
        <Link href="/contact/">Discuss your project <ArrowUpRight size={17} aria-hidden/></Link>
      </div>
    </div>
  </section>;
}

export function ArticlePage({post}: {post: Article}) {
  const related = relatedPosts(post);
  const project = guideProject(post);
  const updated = new Date(post.updated).toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'});
  return <article className="guide-page">
    <script type="application/ld+json" id="article-schema" dangerouslySetInnerHTML={{__html:serializeJsonLd(articleStructuredData(post))}}/>
    <header className="guide-intro wrap">
      <nav className="guide-crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><ChevronRight size={14} aria-hidden/>
        <Link href="/blog/">Blog</Link><ChevronRight size={14} aria-hidden/>
        <span aria-current="page">{post.title}</span>
      </nav>
      <div className="guide-hero">
        <div className="guide-headline">
          <ArticleMeta post={post}/>
          <h1>{post.title}</h1>
          <p>{post.intro}</p>
          <div className="guide-byline">
            <img src="/brand-icon.png" alt="" width={30} height={30}/>
            <div><Link href="/about/">OrbisNest Technologies</Link>
              <time dateTime={post.updated}>Updated {updated}</time>
            </div>
          </div>
        </div>
        <figure>
          <Photo post={post} priority sizes="(max-width: 760px) 100vw, (max-width: 1400px) 46vw, 620px"/>
        </figure>
      </div>
    </header>
    <div className="wrap guide-body">
      <div className="guide-side">
        <div>
          <ArticleContents links={post.sections.map(({id, title}) => ({id, title}))}/>
          {post.industry && <Link className="guide-service guide-industry" href={'/industries/' + post.industry + '/'}>
            {industryContent[post.industry].title} <ArrowUpRight size={16} aria-hidden/>
          </Link>}
          <Link className="guide-service" href={'/services/' + post.service.slug + '/'}>{post.service.name} <ArrowUpRight size={16} aria-hidden/></Link>
          {project && <Link className="guide-service" href={projectPath(project)}>
            {project.short} project <ArrowUpRight size={16} aria-hidden/>
          </Link>}
        </div>
      </div>
      <div className="guide-prose">
        {post.sections.map(section => (
          <section key={section.id} id={section.id} tabIndex={-1}>
            <h2>{section.title}</h2>
            {section.paragraphs.map(text => <p key={text}>{text}</p>)}
            {section.checklist && <ul>{section.checklist.map(text =>
              <li key={text}><Check size={18} strokeWidth={2.5} aria-hidden/>{text}</li>
            )}</ul>}
            {section.example && <div className="guide-example">
              <h3>{section.example.title}</h3>
              {section.example.figures && <dl>{section.example.figures.map(([label, value]) =>
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              )}</dl>}
              <p>{section.example.text}</p>
            </div>}
            {section.reference && <a className="guide-source" href={section.reference.href} target="_blank" rel="noopener noreferrer">
              <ExternalLink aria-hidden size={15}/>{section.reference.title}
            </a>}
          </section>
        ))}
      </div>
    </div>
    {related.length > 0 && <footer className="guide-related">
      <div className="wrap">
        <div className="guide-related-heading">
          <h2>More <span>articles.</span></h2>
          <Link href="/blog/">All articles <ArrowUpRight size={16} aria-hidden/></Link>
        </div>
        <div className="guide-related-grid">
          {related.map(item => <Link key={item.slug} className="guide-next" href={articlePath(item)}>
            <Photo post={item} sizes="135px"/>
            <div><span className="eyebrow">{item.category}</span><h3>{item.title}</h3></div>
            <ArrowRight size={20} aria-hidden/>
          </Link>)}
        </div>
      </div>
    </footer>}
  </article>;
}
