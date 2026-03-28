import { renderSponsorBlock, renderSponsorBlocks } from '../src/index.js';

const single = renderSponsorBlock({
  label: 'Sponsor',
  name: 'Example Sponsor',
  description: 'A thoughtful tool for creators and publishers.',
  url: 'https://example.com',
  ctaText: 'Visit sponsor',
  disclosure: 'Sponsored placement'
});

console.log(single);
console.log('\n---\n');

const multiple = renderSponsorBlocks([
  {
    name: 'Example Sponsor',
    description: 'A thoughtful tool for creators and publishers.',
    url: 'https://example.com'
  },
  {
    name: 'Second Sponsor',
    description: 'A second sponsor block for rotation.',
    url: 'https://example.org',
    ctaText: 'See details'
  }
]);

console.log(multiple);
