// Keep the intrinsic dimensions consistent in HTML, social cards and responsive sources.
export function projectImage(name: string, card = false) {
  const [width, height] = name === 'sgnnl' ? [1600, 1067] : [1536, 1024];
  const src = '/portfolio/' + name + '.webp';
  const intermediate = name === 'laborbis' || name === 'aamstar' ? '/responsive/' + name + '-960.webp 960w, ' : '';
  return {
    src, width, height,
    srcSet: `/responsive/${name}-720.webp 720w, ${intermediate}${src} ${width}w`,
    sizes: card ? '(max-width: 760px) 94vw, (max-width: 1100px) 46vw, 425px'
      : '(max-width: 820px) 94vw, (max-width: 1440px) 48vw, 710px',
  };
}
