import { test, expect, type Page } from '@playwright/test';

async function shadowText(page: Page): Promise<string> {
  return page.locator('open-firenet-card').evaluate(
    (el) => el.shadowRoot?.textContent ?? '',
  );
}

test('Open Firenet card bundle loads, registers the custom element and logs its version', async ({
  page,
}) => {
  // Listen for any page errors (failed script load, runtime exceptions, etc.)
  const errors: string[] = [];
  const info: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
    if (msg.type() === 'info') info.push(msg.text());
  });

  await page.goto('/tests/e2e/index.html');
  const pkg = (await (await page.request.get('/package.json')).json()) as { version: string };

  // The custom element should be defined by the bundle
  const result = page.locator('#result');
  await expect(result).toHaveText('custom element defined: OK');

  // The console banner matches package.json (and therefore src/const.ts)
  expect(
    info.some(
      (message) => message.includes('OPEN-FIRENET-CARD') && message.includes(pkg.version),
    ),
  ).toBe(true);

  // No script/runtime errors should have occurred
  expect(errors).toHaveLength(0);
});

test('card renders the demo stove and hides fan presets in read-only mode', async ({ page }) => {
  await page.goto('/demo/index.html');
  await expect.poll(() => shadowText(page)).toContain('En chauffe');
  await expect.poll(() => shadowText(page)).toContain('RIKA DOMO');

  await page.locator('open-firenet-card').evaluate((el) => {
    el.setConfig({
      type: 'custom:open-firenet-card',
      entity: 'climate.open_firenet',
      show_controls: false,
      sections: ['status', 'fans'],
      expanded_sections: ['fans'],
    });
  });

  await expect
    .poll(() =>
      page.locator('open-firenet-card').evaluate(
        (el) => el.shadowRoot?.querySelectorAll('.fan button').length ?? -1,
      ),
    )
    .toBe(0);
  expect(
    await page.locator('open-firenet-card').evaluate(
      (el) => el.shadowRoot?.querySelectorAll('.fan input').length ?? -1,
    ),
  ).toBe(0);

  const fanText = await page.locator('open-firenet-card').evaluate(
    (el) => el.shadowRoot?.querySelector('.fan')?.textContent ?? '',
  );
  expect(fanText).toContain('MultiAir 1');
  expect(fanText).toContain('3');
});

test('a failed service call shows an error banner without hiding the card content', async ({
  page,
}) => {
  await page.goto('/demo/index.html');
  await expect.poll(() => shadowText(page)).toContain('En chauffe');

  const clicked = await page.locator('open-firenet-card').evaluate((el) => {
    el.hass = {
      ...el.hass,
      callService: () => Promise.reject(new Error('service failed')),
    };
    const button = Array.from(el.shadowRoot?.querySelectorAll('button') ?? []).find((b) =>
      b.textContent?.includes('Arrêter'),
    );
    button?.click();
    return Boolean(button);
  });
  expect(clicked).toBe(true);

  await expect.poll(() => shadowText(page)).toContain('service failed');
  const text = await shadowText(page);
  expect(text).toContain('En chauffe');
  expect(text).toContain('Chauffage');
});

test('editor renders role pickers and does not expose a bridge password field', async ({
  page,
}) => {
  await page.goto('/demo/editor.html');
  const editor = page.locator('open-firenet-card-editor');
  await expect
    .poll(() =>
      editor.evaluate((el) => el.shadowRoot?.querySelectorAll('ha-entity-picker').length ?? 0),
    )
    .toBeGreaterThan(0);

  const snapshot = await editor.evaluate((el) => ({
    hasPassword: Boolean(el.shadowRoot?.querySelector('input[type=password]')),
    text: el.shadowRoot?.textContent ?? '',
  }));
  expect(snapshot.hasPassword).toBe(false);
  expect(snapshot.text.toLowerCase()).not.toContain('mot de passe');
});
