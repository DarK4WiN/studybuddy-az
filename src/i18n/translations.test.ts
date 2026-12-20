import assert from 'node:assert/strict';
import test from 'node:test';
import { TRANSLATIONS, translateCategory, translateDayFull, translateDayShort } from './translations.ts';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

test('az, en, and ru translation dictionaries share identical keys', () => {
  const azKeys = collectKeys(TRANSLATIONS.az as unknown as Record<string, unknown>);
  const enKeys = collectKeys(TRANSLATIONS.en as unknown as Record<string, unknown>);
  const ruKeys = collectKeys(TRANSLATIONS.ru as unknown as Record<string, unknown>);
  assert.deepEqual(enKeys, azKeys);
  assert.deepEqual(ruKeys, azKeys);
});

test('no PDF or exam archive claims exist in any language', () => {
  for (const lang of ['az', 'en', 'ru'] as const) {
    const serialized = JSON.stringify(TRANSLATIONS[lang]).toLowerCase();
    assert.equal(serialized.includes('pdf'), false, `${lang} must not mention pdf`);
    assert.equal(serialized.includes('imtahan sualları arxivi'), false, `${lang} must not mention archive`);
  }
});

test('day and category helpers localize correctly across az, en, ru', () => {
  assert.equal(translateDayFull('Çərşənbə', 'en'), 'Wednesday');
  assert.equal(translateDayFull('Çərşənbə', 'ru'), 'Среда');
  assert.equal(translateDayShort('Ş.', 'en'), 'Sat');
  assert.equal(translateDayShort('Ş.', 'ru'), 'Сб');
  assert.equal(translateCategory('İqtisadiyyat & Maliyyə', 'en'), 'Economics & Finance');
  assert.equal(translateCategory('İqtisadiyyat & Maliyyə', 'ru'), 'Экономика и финансы');
});

test('pricing details match 10 AZN Premium and 5% Standard mutual support in all languages', () => {
  assert.ok(TRANSLATIONS.az.faq.items.find((i) => i.id === 'f3')?.answer.includes('10 AZN'));
  assert.ok(TRANSLATIONS.en.faq.items.find((i) => i.id === 'f3')?.answer.includes('10 AZN'));
  assert.ok(TRANSLATIONS.ru.faq.items.find((i) => i.id === 'f3')?.answer.includes('10 AZN'));
  assert.ok(TRANSLATIONS.az.faq.items.find((i) => i.id === 'f2')?.answer.includes('5%'));
  assert.ok(TRANSLATIONS.en.faq.items.find((i) => i.id === 'f2')?.answer.includes('5%'));
  assert.ok(TRANSLATIONS.ru.faq.items.find((i) => i.id === 'f2')?.answer.includes('5%'));
});
