const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const ROOT = path.join(__dirname, '../../');

function loadPage(filePath) {
  const content = fs.readFileSync(path.join(ROOT, filePath), 'utf8');
  return cheerio.load(content);
}

describe('Page Titles', () => {
  test('index.html', () => {
    const $ = loadPage('index.html');
    expect($('title').text()).toBe('Muri | Experience Led Growth');
  });

  test('cases.html', () => {
    const $ = loadPage('cases.html');
    expect($('title').text()).toBe('Muri | Experience Led Growth');
  });

  test('experience-measurement.html', () => {
    const $ = loadPage('project/experience-measurement.html');
    expect($('title').text()).toBe('CSAT Implementation | Muri');
  });

  test('design-principles.html', () => {
    const $ = loadPage('project/design-principles.html');
    expect($('title').text()).toBe('Design Principles | Muri');
  });

  test('credit-card-product.html', () => {
    const $ = loadPage('project/credit-card-product.html');
    expect($('title').text()).toBe('Credit Card Product | Muri');
  });
});

describe('Lang attribute', () => {
  const pages = [
    'index.html',
    'cases.html',
    'about.html',
    'contact.html',
    'project/experience-measurement.html',
    'project/design-principles.html',
    'project/credit-card-product.html',
  ];

  pages.forEach((page) => {
    test(page, () => {
      const $ = loadPage(page);
      expect($('html').attr('lang')).toBe('en');
    });
  });
});
