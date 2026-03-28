import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSponsorBlock,
  renderSponsorBlock,
  renderSponsorBlocks
} from '../src/index.js';

test('createSponsorBlock normalizes sponsor input', () => {
  const sponsor = createSponsorBlock({ name: 'Example Sponsor' });
  assert.equal(sponsor.label, 'Sponsor');
  assert.equal(sponsor.ctaText, 'Learn more');
  assert.equal(sponsor.name, 'Example Sponsor');
});

test('renderSponsorBlock renders expected HTML', () => {
  const html = renderSponsorBlock({
    name: 'Example Sponsor',
    description: 'Useful tool',
    url: 'https://example.com',
    disclosure: 'Sponsored placement'
  });

  assert.match(html, /<section class="sponsor-block">/);
  assert.match(html, /Example Sponsor/);
  assert.match(html, /Useful tool/);
  assert.match(html, /Sponsored placement/);
  assert.match(html, /rel="sponsored noopener noreferrer"/);
});

test('renderSponsorBlocks renders multiple blocks', () => {
  const html = renderSponsorBlocks([
    { name: 'Sponsor A', url: 'https://example.com' },
    { name: 'Sponsor B', url: 'https://example.org' }
  ]);

  assert.match(html, /Sponsor A/);
  assert.match(html, /Sponsor B/);
});

test('renderSponsorBlock throws for missing name', () => {
  assert.throws(() => renderSponsorBlock({}), /Sponsor name is required/);
});

test('renderSponsorBlock throws for invalid url', () => {
  assert.throws(
    () => renderSponsorBlock({ name: 'Example', url: 'example.com' }),
    /Sponsor url must start/
  );
});

test('renderSponsorBlock escapes HTML content', () => {
  const html = renderSponsorBlock({
    name: '<Unsafe>',
    description: 'Use <b>carefully</b>'
  });

  assert.match(html, /&lt;Unsafe&gt;/);
  assert.match(html, /Use &lt;b&gt;carefully&lt;\/b&gt;/);
});
