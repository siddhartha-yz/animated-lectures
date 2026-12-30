// Offline integration test. Only open a reader.html you built yourself.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {pathToFileURL} = require('node:url');
const {firefox} = require('playwright-core');

function reviews(id) {
  const path = join(__dirname, '..', id, 'timeline.json');
  return JSON.parse(readFileSync(path, 'utf8')).review.map(([frame]) => frame);
}

async function compareWhilePlaying(page) {
  await page.click('#play');
  await page.waitForFunction(() => {
    const v = document.getElementById('film');
    return !v.paused && !v.seeking && !v.muted && v.readyState >= 3;
  });
  for (const id of ['film', 'dry']) {
    if (id === 'dry') await page.keyboard.press('d');
    await page.waitForFunction(id => {
      const m = document.getElementById(id);
      return !m.paused && !m.seeking && !m.muted && m.readyState >= 3;
    }, id);
    await page.evaluate(id => {
      const m = document.getElementById(id);
      window.interruptions = [];
      for (const event of ['seeking', 'pause', 'waiting', 'error']) {
        m.addEventListener(event, () => {
          if (!m.muted) window.interruptions.push(event);
        }, {once:true});
      }
    }, id);
    await page.keyboard.press('b');
    await page.waitForFunction(id => {
      const m = document.getElementById(id);
      const camera = document.getElementById('camera');
      return !m.paused && !m.muted && !camera.paused && camera.muted &&
        camera.classList.contains('current') && Math.abs(m.currentTime - camera.currentTime) < 0.12;
    }, id);
    await page.keyboard.press('b');
    assert.deepEqual(await page.evaluate(() => window.interruptions), []);
  }
  await page.keyboard.press('d');
  await page.click('#play');
  console.log('OK, camera switched on each playing track');
}

async function test(page, url, all) {
  const errors = [];
  page.on('request', r => { if (!r.url().startsWith('file:')) errors.push('non-file request'); });
  page.on('pageerror', e => errors.push(e.name));
  const press = k => page.keyboard.press(k);
  const ready = (id, frame) => page.waitForFunction(([id, f]) => {
    const v = document.getElementById('film');
    return document.getElementById('ep').textContent === id && v.paused && !v.seeking &&
      v.readyState >= 2 && !v.error && Math.abs(v.currentTime * 60 - f) < 0.55;
  }, [id, frame]);
  await page.goto(url);
  const data = await page.evaluate(() => JSON.parse(document.getElementById('catalog').textContent)
    .lectures.map(o => ({id:o.id, chapters:o.chapters.map(([f]) => f),
      pairs:o.cues.length, source:!!o.source, dry:!!o.dry})));
  const first = data[0];
  await ready(first.id, 0);
  await page.click('#lectures');
  assert.equal(await page.locator('.course').count(), data.length);
  await press('Escape');
  const second = first.chapters[1];
  await page.locator('#list .entry').nth(1).click();
  await ready(first.id, second);
  await press('s');
  await page.reload();
  await ready(first.id, second);
  await page.click('[data-tab=saved]');
  assert.equal(await page.locator('.pinrow').count(), 1);
  await page.click('.pinrow .square');
  assert.equal(await page.locator('.pinrow').count(), 0);
  await page.click('[data-tab=chapters]');
  await press(']');
  await ready(first.id, first.chapters[2]);
  await press('[');
  await ready(first.id, second);
  await press('.');
  await ready(first.id, second + 1);
  await press(',');
  await ready(first.id, second);
  const term = await page.locator('#list .entry span').first().textContent();
  await page.fill('#q', term);
  await page.waitForSelector('#results:visible');
  await page.locator('#list .entry').first().click();
  await ready(first.id, 0);
  await press('Escape');
  await page.waitForSelector('#tabs:visible');
  for (const width of [320, 360, 390, 530, 635, 636, 640, 890, 891, 1280]) {
    await page.setViewportSize({width, height:800});
    const clipped = await page.evaluate(() =>
      ['body', 'header', '#console', '#list', '#below', '#tabs', 'aside'].filter(s => {
        const a = document.querySelector(s);
        return a.scrollWidth > a.clientWidth + 1;
      }));
    assert.deepEqual(clipped, [], 'overflow at ' + width + 'px');
  }

  let checked = 0, worst = 0;
  for (const o of data) {
    const frames = reviews(o.id);
    for (const f of all ? frames : frames.slice(-1)) {
      console.log(o.id, f);
      await page.goto(url + '#' + o.id + '@' + f / 60, {waitUntil:'domcontentloaded'});
      await ready(o.id, f);
      assert.equal(await page.locator('#list .entry').count(), o.chapters.length);
      assert.equal(await page.locator('#source').isVisible(), o.source);
      assert.equal(await page.locator('#music').isVisible(), o.dry);
      assert.equal(await page.locator('[data-tab=cues]').isVisible(), !!o.pairs);
      if (o.pairs && f === frames.at(-1)) {
        await page.click('[data-tab=cues]');
        assert.equal(await page.locator('#list .entry').count(), o.pairs);
        await page.click('[data-tab=chapters]');
      }
      await press('b');
      await press('d');
      const difference = await page.waitForFunction(([o, f]) => {
        const [v, b, d] = ['film', 'camera', 'dry'].map(k => document.getElementById(k));
        if (o.source !== b.classList.contains('current') || !b.muted || v.muted !== o.dry ||
            d.muted === o.dry || (!o.source && b.hasAttribute('src')) ||
            (!o.dry && d.hasAttribute('src'))) return false;
        const media = [v, o.source && b, o.dry && d].filter(Boolean);
        if (!media.every(m => m.paused && !m.seeking && !m.error && m.readyState >= 2)) return false;
        const error = Math.max(...media.map(m => Math.abs(m.currentTime - f / 60)));
        return error < 0.05 && {error};
      }, [o, f]);
      worst = Math.max(worst, (await difference.jsonValue()).error);
      checked++;
      await press('b');
      await press('d');
    }
  }
  const dual = data.filter(o => o.source && o.dry);
  if (all && dual.length) {
    const o = dual.find(o => o.id === 'L14') || dual[0];
    const f = reviews(o.id).at(-1);
    await page.goto(url + '#' + o.id + '@' + f / 60);
    await ready(o.id, f);
    await compareWhilePlaying(page);
  }
  assert.deepEqual(errors, []);
  console.log('OK', data.length, 'lectures,', checked, 'positions, max error', worst.toFixed(6), 's');
}

async function main() {
  const [path, flag] = process.argv.slice(2);
  if (!path || (flag && flag !== '--all')) throw Error('check.cjs <reader.html> [--all]');
  const browser = await firefox.launch({
    headless:true,
    firefoxUserPrefs:{
      'media.volume_scale':'0', 'media.hardware-video-decoding.enabled':false,
      'media.gmp-manager.updateEnabled':false, 'media.gmp-provider.enabled':false,
      'media.gmp-manager.url':'', 'extensions.systemAddon.update.url':'',
      'app.update.auto':false, 'app.update.enabled':false,
      'app.update.background.scheduling.enabled':false,
      'app.update.interval':86400, 'app.update.initialDelay':86400,
      // Some Firefox builds still check for updates outside the page. Keep that
      // hostname on loopback in this throwaway test profile.
      'network.dns.localDomains':'aus5.mozilla.org',
    },
  });
  try {
    const page = await browser.newPage({offline:true, locale:'zh-CN'});
    await test(page, pathToFileURL(path).href, flag === '--all');
  } finally {
    await browser.close();
  }
}

main().catch(e => { console.error(e); process.exitCode = 1; });
