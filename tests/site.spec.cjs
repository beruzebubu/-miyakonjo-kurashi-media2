const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    return url.origin === 'http://127.0.0.1:39417' && !url.searchParams.has('contact')
      ? route.continue()
      : route.abort();
  });
});

test('キーワード検索が地域の絞り込みとリセットに反映される', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const jobs = page.locator('.job-card');
  const initialCount = await jobs.count();
  expect(initialCount).toBeGreaterThan(1);

  const heroSearch = page.locator('#heroSearch');
  const keyword = page.locator('#heroKeyword');
  await keyword.fill('該当しないテスト用の検索語');
  await heroSearch.getByRole('button').click();
  await expect(page.locator('#emptyJobs')).toBeVisible();
  await expect(jobs).toHaveCount(0);

  await keyword.fill('居酒屋');
  await heroSearch.getByRole('button').click();
  await expect(jobs).toHaveCount(1);
  await expect(jobs.first()).toContainText('居酒屋スタッフ');

  await page.locator('#areaFilter').selectOption('三股町');
  await expect(jobs).toHaveCount(0);
  await page.locator('#resetFilters').click();
  await expect(jobs).toHaveCount(initialCount);
  await expect(keyword).toHaveValue('');
  await expect(page.locator('.apply-link[href^="mailto:"]')).toHaveCount(initialCount);

  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(390);
});

test('希望条件をページのURLに載せずメールの下書きへ引き継ぐ', async ({ page, context }) => {
  await page.goto('/');
  const form = page.locator('#wishForm');
  await expect(form).toHaveAttribute('action', /^mailto:/);
  await expect(form).toHaveAttribute('method', 'post');
  await form.locator('[name=job]').fill('ダミーの希望職種');
  await form.locator('[name=name]').fill('ダミーの氏名');
  await form.locator('[name=contact]').fill('dummy@example.test');
  await form.getByRole('checkbox', { name: '都城市' }).check();
  await form.getByRole('checkbox', { name: '三股町' }).check();

  const session = await context.newCDPSession(page);
  await session.send('Page.enable');
  const documentRequests = [];
  page.on('request', request => {
    if (request.resourceType() === 'document' && /^https?:/.test(request.url())) {
      documentRequests.push(new URL(request.url()).pathname);
    }
  });
  const requested = new Promise(resolve => session.once('Page.frameRequestedNavigation', resolve));
  await form.getByRole('button', { name: 'メールアプリを開く' }).click();
  const navigation = await requested;
  const draft = new URL(navigation.url);

  expect(draft.protocol).toBe('mailto:');
  expect(draft.searchParams.get('subject')).toContain('希望条件');
  expect(draft.searchParams.get('body')).toContain('希望エリア：都城市、三股町');
  expect(draft.searchParams.get('body')).toContain('連絡先：dummy@example.test');
  expect(documentRequests).toEqual([]);
});
