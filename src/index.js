function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function attrsToString(attrs = {}) {
  return Object.entries(attrs)
    .filter(([, value]) => value !== undefined && value !== null && value !== false)
    .map(([key, value]) => {
      if (value === true) return ` ${key}`;
      return ` ${key}="${escapeHtml(value)}"`;
    })
    .join('');
}

function normalizeSponsor(input = {}) {
  const sponsor = {
    label: input.label ?? 'Sponsor',
    name: input.name ?? null,
    description: input.description ?? null,
    url: input.url ?? null,
    ctaText: input.ctaText ?? 'Learn more',
    imageUrl: input.imageUrl ?? null,
    imageAlt: input.imageAlt ?? input.name ?? 'Sponsor image',
    disclosure: input.disclosure ?? null,
    meta: input.meta ?? null
  };

  if (!sponsor.name) {
    throw new Error('Sponsor name is required.');
  }

  if (sponsor.url && !/^https?:\/\//i.test(sponsor.url)) {
    throw new Error('Sponsor url must start with http:// or https://');
  }

  return sponsor;
}

export function createSponsorBlock(input = {}) {
  return normalizeSponsor(input);
}

export function renderSponsorBlock(input = {}, options = {}) {
  const sponsor = normalizeSponsor(input);
  const {
    className = 'sponsor-block',
    headingLevel = 2,
    openInNewTab = true,
    rel = 'sponsored noopener noreferrer',
    wrapperTag = 'section'
  } = options;

  if (!Number.isInteger(headingLevel) || headingLevel < 1 || headingLevel > 6) {
    throw new Error('headingLevel must be an integer between 1 and 6.');
  }

  const headingTag = `h${headingLevel}`;
  const linkAttrs = sponsor.url
    ? attrsToString({
        href: sponsor.url,
        target: openInNewTab ? '_blank' : undefined,
        rel: sponsor.url ? rel : undefined
      })
    : '';

  const imageHtml = sponsor.imageUrl
    ? `<div class="${escapeHtml(className)}__media"><img src="${escapeHtml(sponsor.imageUrl)}" alt="${escapeHtml(sponsor.imageAlt)}"></div>`
    : '';

  const descriptionHtml = sponsor.description
    ? `<p class="${escapeHtml(className)}__description">${escapeHtml(sponsor.description)}</p>`
    : '';

  const disclosureHtml = sponsor.disclosure
    ? `<p class="${escapeHtml(className)}__disclosure">${escapeHtml(sponsor.disclosure)}</p>`
    : '';

  const ctaHtml = sponsor.url
    ? `<p class="${escapeHtml(className)}__cta"><a${linkAttrs}>${escapeHtml(sponsor.ctaText)}</a></p>`
    : '';

  return [
    `<${wrapperTag} class="${escapeHtml(className)}">`,
    `  <p class="${escapeHtml(className)}__label">${escapeHtml(sponsor.label)}</p>`,
    `  <${headingTag} class="${escapeHtml(className)}__title">${escapeHtml(sponsor.name)}</${headingTag}>`,
    imageHtml ? `  ${imageHtml}` : '',
    descriptionHtml ? `  ${descriptionHtml}` : '',
    disclosureHtml ? `  ${disclosureHtml}` : '',
    ctaHtml ? `  ${ctaHtml}` : '',
    `</${wrapperTag}>`
  ].filter(Boolean).join('\n');
}

export function renderSponsorBlocks(items = [], options = {}) {
  if (!Array.isArray(items)) {
    throw new Error('items must be an array.');
  }

  return items.map((item) => renderSponsorBlock(item, options)).join('\n\n');
}
