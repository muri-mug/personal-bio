const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const ROOT = path.join(__dirname, '../../');

function loadPage(filePath) {
  const content = fs.readFileSync(path.join(ROOT, filePath), 'utf8');
  return cheerio.load(content);
}

function getBgColor(style) {
  const match = (style || '').match(/background-color:\s*([^;]+)/);
  return match ? match[1].trim() : null;
}

describe('Background colors — index.html e cases.html', () => {
  const expected = [
    'rgb(188, 252, 104)',
    'rgba(255, 132, 0, 0.8)',
    'rgb(255, 200, 0)',
  ];

  ['index.html', 'cases.html'].forEach((file) => {
    describe(file, () => {
      let $;
      beforeAll(() => { $ = loadPage(file); });

      test('tem 3 project-bg-color', () => {
        expect($('.project-bg-color').length).toBe(3);
      });

      test('todos tem background-color no style inline', () => {
        $('.project-bg-color').each((i, el) => {
          expect($(el).attr('style')).toContain('background-color');
        });
      });

      test('todos tem opacity: 0 inicial', () => {
        $('.project-bg-color').each((i, el) => {
          expect($(el).attr('style')).toContain('opacity: 0');
        });
      });

      test('cores na ordem correta', () => {
        const colors = $('.project-bg-color')
          .toArray()
          .map((el) => getBgColor($(el).attr('style')));
        expect(colors).toEqual(expected);
      });
    });
  });
});

describe('Other Projects — paginas de projeto', () => {
  const cases = [
    {
      file: 'project/experience-measurement.html',
      self: 'CSAT Implementation',
      others: ['Design Principles', 'Credit Card Product'],
      otherColors: ['rgba(255, 132, 0, 0.8)', 'rgb(255, 200, 0)'],
    },
    {
      file: 'project/design-principles.html',
      self: 'Design Principles',
      others: ['CSAT Implementation', 'Credit Card Product'],
      otherColors: ['rgb(188, 252, 104)', 'rgb(255, 200, 0)'],
    },
    {
      file: 'project/credit-card-product.html',
      self: 'Credit Card Product',
      others: ['CSAT Implementation', 'Design Principles'],
      otherColors: ['rgb(188, 252, 104)', 'rgba(255, 132, 0, 0.8)'],
    },
  ];

  cases.forEach(({ file, self, others, otherColors }) => {
    describe(file, () => {
      let $;
      beforeAll(() => { $ = loadPage(file); });

      test('secao "Other Projects" existe', () => {
        const found = $('h2').toArray().some((el) => $(el).text().trim() === 'Other Projects');
        expect(found).toBe(true);
      });

      test('mostra exatamente 2 outros projetos', () => {
        const lastList = $('[role="list"].project-collection-list').last();
        expect(lastList.find('.project-collection-item').length).toBe(2);
      });

      test('nao lista o proprio projeto', () => {
        const lastList = $('[role="list"].project-collection-list').last();
        const titles = lastList.find('h3.project-item-title').toArray().map((el) => $(el).text().trim());
        expect(titles).not.toContain(self);
      });

      test('lista os outros 2 projetos corretos', () => {
        const lastList = $('[role="list"].project-collection-list').last();
        const titles = lastList.find('h3.project-item-title').toArray().map((el) => $(el).text().trim());
        others.forEach((other) => expect(titles).toContain(other));
      });

      test('cores de hover dos outros projetos estao corretas', () => {
        const lastList = $('[role="list"].project-collection-list').last();
        const colors = lastList.find('.project-bg-color').toArray().map((el) => getBgColor($(el).attr('style')));
        expect(colors).toEqual(otherColors);
      });
    });
  });
});
