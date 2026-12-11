(() => {
  const posts = [...document.querySelectorAll('details.post[id]')];
  const openLinkedArticle = () => {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const post = posts.find(item => item.id === id);
    if (!post) return;
    post.open = true;
    requestAnimationFrame(() => post.scrollIntoView({ block: 'start' }));
  };

  posts.forEach(post => {
    const link = post.querySelector('.article-link');
    const button = post.querySelector('.copy-article-link');
    const status = post.querySelector('.copy-status');
    button.hidden = false;
    button.setAttribute('aria-label', `Copy link to ${post.querySelector('.post-title').textContent}`);
    let timer;
    button.addEventListener('click', async () => {
      const url = new URL(link.href);
      url.search = '';
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent = 'Link copied';
      } catch {
        status.textContent = 'Use Article link to open or copy the URL.';
      }
      timer = setTimeout(() => { status.textContent = ''; }, 5000);
    });
    post.addEventListener('toggle', () => {
      if (post.open) history.replaceState(null, '', `#${post.id}`);
      else if (location.hash === `#${post.id}`) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    });
  });
  window.addEventListener('hashchange', openLinkedArticle);
  openLinkedArticle();
})();
