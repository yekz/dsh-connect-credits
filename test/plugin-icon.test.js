// 插件图标守卫：积分插件必须有自己的鸡蛋图标，不与 pocket 的几何 P 重复。
//
// 回归背景：
// 2026-12-02 两仓 icon.svg 曾逐字相同，插件管理器里两个插件显示同一枚图标。
// 2026-12-03 图标改为鸡蛋主题：鸡蛋 + 积分币，替代原来的蓝色积分卡。
import assert from 'node:assert/strict';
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
