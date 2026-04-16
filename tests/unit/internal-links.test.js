const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const ROOT = path.join(__dirname, '../../');

function loadPage(filePath) {
  const content = fs.readFileSync(path.join(ROOT, filePath), 'utf8');
  return cheerio.load(content);
}

describe('Links dos project items — index.html e cases.html', () => {
  ['index.html', 'cases.html'].forEach((file) => {
    describe(file, () => {
      let $;
      beforeAll(() => { $ = loadPage(file); });

      test('nenhum link de projeto aponta para "#" ou vazio', () => {
        $('.project-collection-item a[href]').each((i, el) => {
          const href = $(el).attr('href');
          expect(href).toBeTruthy();
          expect(href).not.toBe('#');
        });
      });

      test('todos os arquivos de projeto existem no disco', () => {
        $('.project-collection-item a[href]').each((i, el) => {
          const href = $(el).attr('href');
          if (!href.startsWith('http')) {
            expect(fs.existsSync(path.join(ROOT, href))).toBe(true);
          }
        });
      });

      test('todos os 3 projetos tem links corretos', () => {
        const hrefs = $('.project-collection-item a').toArray().map((el) => $(el).attr('href'));
        expect(hrefs).toContain('project/experience-measurement.html');
        expect(hrefs).toContain('project/design-principles.html');
        expect(hrefs).toContain('project/credit-card-product.html');
      });
    });
  });
});

describe('Link "All Projects" nas paginas de projeto', () => {
  [
    'project/experience-measurement.html',
    'project/design-principles.html',
    'project/credit-card-product.html',
  ].forEach((file) => {
    test(file, () => {
      const $ = loadPage(file);
      const link = $('a:contains("All Projects")');
      expect(link.length).toBeGreaterThan(0);
      expect(link.attr('href')).toBe('../cases.html');
    });
  });
});

describe('Links de "Other Projects" existem no disco', () => {
  [
    'project/experience-measurement.html',
    'project/design-principles.html',
    'project/credit-card-product.html',
  ].forEach((file) => {
    test(file, () => {
      const $ = loadPage(file);
      const lastList = $('[role="list"].project-collection-list').last();
      lastList.find('.project-collection-item a[href]').each((i, el) => {
        const href = $(el).attr('href');
        const dir = path.dirname(path.join(ROOT, file));
        expect(fs.existsSync(path.join(dir, href))).toBe(true);
      });
    });
  });
});
