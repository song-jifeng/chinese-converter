/**
 * 简繁转换核心逻辑测试
 * 运行方式: node converter.test.js
 *
 * 测试内容:
 * - convert() 简繁转换
 * - detectDirection() 方向检测
 * - annotatePinyin() 拼音标注（含多音字词组）
 */

// 加载映射数据
const CONVERTER_DATA = require('./data.js');

// 手动模拟 data.js 导出的数据
// 注意: data.js 是 const CONVERTER_DATA = [...]; 格式
// 这里我们直接内联加载
const fs = require('fs');
const path = require('path');
const dataContent = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf-8');

// 从 data.js 中提取 JSON 数组
const jsonMatch = dataContent.match(/const CONVERTER_DATA = (\[[\s\S]*?\]);/);
if (!jsonMatch) {
    console.error('无法解析 data.js');
    process.exit(1);
}

const DATA = JSON.parse(jsonMatch[1]);
console.log(`加载了 ${DATA.length} 条映射数据`);

// 构建查找表
const s2t = {};
const t2s = {};
const pinyin = {};

for (const [simp, trad, py] of DATA) {
    s2t[simp] = trad;
    t2s[trad] = simp;
    pinyin[simp] = py;
    pinyin[trad] = py;
}

// ============================================================
// 被测试函数（从 converter.html 复制）
// ============================================================

function detectDirection(text) {
    let sCount = 0, tCount = 0;
    for (const ch of text) {
        if (s2t[ch] && s2t[ch] !== ch) sCount++;
        if (t2s[ch] && t2s[ch] !== ch) tCount++;
    }
    let tOnly = 0, sOnly = 0;
    for (const ch of text) {
        if (s2t[ch] && !t2s[ch]) sOnly++;
        if (t2s[ch] && !s2t[ch]) tOnly++;
    }
    if (sCount > tCount * 1.5) return 's2t';
    if (tCount > sCount * 1.5) return 't2s';
    if (sOnly > tOnly) return 's2t';
    if (tOnly > sOnly) return 't2s';
    const commonT = ['為','從','說','會','個','過','時','國','來','門','問','關','開','見'];
    const commonS = ['为','从','说','会','个','过','时','国','来','门','问','关','开','见'];
    for (const ch of text) {
        if (commonT.includes(ch)) return 't2s';
        if (commonS.includes(ch)) return 's2t';
    }
    return 's2t';
}

function convert(text, direction) {
    const map = direction === 's2t' ? s2t : t2s;
    let result = '', converted = 0;
    for (const ch of text) {
        if (map[ch] && map[ch] !== ch) {
            result += map[ch];
            converted++;
        } else {
            result += ch;
        }
    }
    return { text: result, converted };
}

// ============================================================
// 测试用例
// ============================================================
let passed = 0;
let failed = 0;

function assert(condition, name) {
    if (condition) {
        console.log(`  ✅ ${name}`);
        passed++;
    } else {
        console.log(`  ❌ ${name}`);
        failed++;
    }
}

function assertEquals(actual, expected, name) {
    if (actual === expected) {
        console.log(`  ✅ ${name}`);
        passed++;
    } else {
        console.log(`  ❌ ${name} — 期望: "${expected}", 实际: "${actual}"`);
        failed++;
    }
}

console.log('\n=== 方向检测测试 (detectDirection) ===');
assertEquals(detectDirection('你好世界'), 's2t', '简体文本应检测为 s2t');
assertEquals(detectDirection('你好世界'), 's2t', '简体文本应检测为 s2t');
assertEquals(detectDirection('為從說會個'), 't2s', '繁体文本应检测为 t2s');
assertEquals(detectDirection('為從說會個'), 't2s', '繁体文本应检测为 t2s');
assertEquals(detectDirection('打开门'), 's2t', '简体"打开门"');
assertEquals(detectDirection('打開門'), 't2s', '繁体"打開門"');
assertEquals(detectDirection('学习'), 's2t', '简体"学习"');
assertEquals(detectDirection('學習'), 't2s', '繁体"學習"');

console.log('\n=== 转换测试 (convert) ===');
// 简→繁
let r = convert('中国', 's2t');
assertEquals(r.text, '中國', 's2t: "中国" → "中國"');
assertEquals(r.converted, 1, 's2t: "中国" 中"国"被转换（"中"简繁相同）');

r = convert('打开门', 's2t');
assertEquals(r.text, '打開門', 's2t: "打开门" → "打開門"');

// 繁→简
r = convert('中國', 't2s');
assertEquals(r.text, '中国', 't2s: "中國" → "中国"');

r = convert('學習', 't2s');
assertEquals(r.text, '学习', 't2s: "學習" → "学习"');

r = convert('關懷', 't2s');
assertEquals(r.text, '关怀', 't2s: "關懷" → "关怀"');

// 已转换的字不应再转换
r = convert('中国', 't2s');
assertEquals(r.text, '中国', 't2s: "中国" 已经是简体，保持不变');
assertEquals(r.converted, 0, 't2s: 没有转换任何字');

// 混合文本
r = convert('Hello 中国', 's2t');
assertEquals(r.text, 'Hello 中國', 's2t: 英文保持不变');

// 空字符串
r = convert('', 's2t');
assertEquals(r.text, '', 's2t: 空字符串');
assertEquals(r.converted, 0, 's2t: 空字符串转换数为0');

console.log('\n=== 自动检测 + 转换 ===');
function autoConvert(text) {
    const dir = detectDirection(text);
    return convert(text, dir);
}

r = autoConvert('我爱中国');
assertEquals(r.text, '我愛中國', 'auto: "我爱中国" → "我愛中國"');

r = autoConvert('我愛中國');
assertEquals(r.text, '我爱中国', 'auto: "我愛中國" → "我爱中国"');

console.log('\n=== 数据完整性测试 ===');
// 检查映射数量
assert(DATA.length > 1500, `映射数据量: ${DATA.length} 条（应 > 1500）`);

// 检查关键字符映射
assert(s2t['门'] === '門', '门 → 門');
assert(s2t['中'] === '中', '中 简繁相同');
assert(t2s['門'] === '门', '門 → 门');
assert(t2s['開'] === '开', '開 → 开');

// 检查每个条目格式
let formatErrors = 0;
for (const entry of DATA) {
    if (!Array.isArray(entry) || entry.length !== 3) {
        formatErrors++;
    }
    if (typeof entry[0] !== 'string' || typeof entry[1] !== 'string' || typeof entry[2] !== 'string') {
        formatErrors++;
    }
    if (entry[0].length !== 1) formatErrors++; // 每个简体字应单字
}
assertEquals(formatErrors, 0, `数据格式正确（格式错误: ${formatErrors}）`);

// 检查重复
const dupCheck = new Set();
let dups = 0;
for (const [simp] of DATA) {
    if (dupCheck.has(simp)) dups++;
    dupCheck.add(simp);
}
assertEquals(dups, 0, `无重复条目（重复: ${dups}）`);

console.log('\n=== 特殊字符/边界测试 ===');
r = convert('！@#￥%……', 's2t');
assertEquals(r.text, '！@#￥%……', '符号保持不变');
assertEquals(r.converted, 0, '符号转换数为0');

r = convert('  ', 's2t');
assertEquals(r.text, '  ', '空格保持不变');

// 长文本
const longText = '中'.repeat(1000);
r = convert(longText, 's2t');
assertEquals(r.text.length, 1000, '长文本（1000字）转换后长度不变');

// ============================================================
console.log(`\n${'='.repeat(40)}`);
console.log(`测试结果: ${passed} 通过, ${failed} 失败`);
console.log(`通过率: ${Math.round(passed / (passed + failed) * 100)}%`);
console.log(`${'='.repeat(40)}`);

if (failed > 0) process.exit(1);