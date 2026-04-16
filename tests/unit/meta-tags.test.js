const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const ROOT = path.join(__dirname, '../../');

function loadPage(filePath) {
  const content = fs.readFileSync(path.join(ROOT, filePath), 'utf8');
  return cheerio.load(content);
}

const projects = [
  {
    file: 'project/experience-measurement.html',
    ogTitle: 'CSAT Implementation | Muri',
    descriptionContains: 'experience metrics system',
    imageContains: 'thumb_CSAT',
  },
  {
    file: 'project/design-principles.html',
    ogTitle: 'Design Principles | Muri',
    descriptionContains: 'Product Design Principles',
    imageContains: 'thumb_DesignPrinciples',
  },
  {
    file: 'project/credit-card-product.html',
    ogTitle: 'Credit Card Product | Muri',
    descriptionContains: 'redesign',
    imageContains: 'thumb_WillRedesign',
  },
];

projects.forEach(({ file, ogTitle, descriptionContains, imageContains }) => {
  describe(`Meta tags — ${file}`, () => {
    let $;
    beforeAll(() => {
      $ = loadPage(file);
    });

    test('og:title correto', () => {
      expect($('meta[property="og:title"]').attr('content')).toBe(ogTitle);
    });

    test('description preenchida', () => {
      const desc = $('meta[name="description"]').attr('content');
      expect(desc).toBeTruthy();
      expect(desc.toLowerCase()).toContain(descriptionContains.toLowerCase());
    });

    test('og:description preenchida', () => {
      const ogDesc = $('meta[property="og:description"]').attr('content');
      expect(ogDesc).toBeTruthy();
      expect(ogDesc.length).toBeGreaterThan(10);
    });

    test('og:image aponta para thumbnail correta', () => {
      const ogImage = $('meta[property="og:image"]').attr('content');
      expect(ogImage).toBeTruthy();
      expect(ogImage).toContain(imageContains);
    });
  });
});
