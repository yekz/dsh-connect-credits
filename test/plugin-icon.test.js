// 插件图标守卫：积分插件必须有自己的鸡蛋图标，不与 pocket 的几何 P 重复。
//
// 回归背景：
// 2026-12-02 两仓 icon.svg 曾逐字相同，插件管理器里两个插件显示同一枚图标。
// 2026-12-03 图标改为鸡蛋主题：鸡蛋 + 积分币，替代原来的蓝色积分卡。
// 2026-12-09 市场索引的 icon 指向 docs/assets/app-icon.png，但该文件曾是
// dsh-pocket/app/app-icon.png 的逐字副本，市场卡片因此显示 pocket 的几何 P。
// 现从本仓 icon.svg 渲染生成，必须与 pocket 的 PNG 区分。
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('icon.svg 是 36×36 的自包含鸡蛋图标', () => {
  const svg = read('icon.svg');
  assert.match(svg, /width="36"\s+height="36"\s+viewBox="0 0 36 36"/, '图标画幅是 36×36');
  assert.match(svg, /eggBody/, '鸡蛋本体用独立渐变');
  assert.match(svg, /#FBEBCB/, '蛋壳用暖米色');
  assert.match(svg, /#E08635/, '积分币用品牌橙');
  assert.match(svg, /<path d="M17\.6/, '主体是蛋形路径，不是矩形卡片');
})

test('icon.svg 不再借用 pocket 的品牌字形配色', () => {
  const svg = read('icon.svg');
  assert.doesNotMatch(svg, /#121211/, '不应含 pocket 的深色 P');
  assert.doesNotMatch(svg, /#D2341F/, '不应含 pocket 的红点');
})

test('manifest 仍导出图标并把它打进包', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.exports['./icon'], './icon.svg', '导出 ./icon');
  assert.ok(pkg.files.includes('icon.svg'), 'files 含 icon.svg');
})

test('市场索引使用的 app-icon.png 是本插件的鸡蛋图标', () => {
  const png = readFileSync(new URL('../docs/assets/app-icon.png', import.meta.url));
  // PNG IHDR：1024×1024 RGBA。
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', '是合法 PNG');
  assert.equal(png.readUInt32BE(16), 1024, '宽度 1024');
  assert.equal(png.readUInt32BE(20), 1024, '高度 1024');
  assert.equal(png.subarray(25, 29).toString('hex'), '06000000', 'RGBA 色彩类型 6');
  // 不再与 dsh-pocket 的 app-icon.png 逐字相同（历史副本 sha256）。
  const hash = crypto.createHash('sha256').update(png).digest('hex');
  assert.notEqual(
    hash,
    '0a610aa534827fa593c651a1955a8d1b197cfbd78af762e9898caa3feaad3e11',
    '不能是 dsh-pocket 的 app-icon.png 副本',
  );
})
