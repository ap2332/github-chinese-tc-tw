// 词条回归：贡献者时间段、提交菜单底部、仪表板 Copilot 输入框文案。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const repoRoot = path.join(__dirname, '..');

function loadLocale(fileName, localeName) {
    const filePath = path.join(repoRoot, fileName);
    const context = vm.createContext({});
    vm.runInContext(fs.readFileSync(filePath, 'utf8'), context, { filename: filePath });
    return context.I18N[localeName];
}

function translateWithRules(text, rules) {
    for (const [pattern, replacement] of rules) {
        const result = text.replace(pattern, replacement);
        if (result !== text) return result;
    }
    return text;
}

test('Simplified Chinese contributor periods use the page-specific full phrase rule', () => {
    const locale = loadLocale('locals.js', 'zh-CN');
    const rules = locale['repository/graphs/contributors'].regexp;

    assert.equal(translateWithRules('Last 6 months', rules), '最后 6 个月');
    assert.equal(translateWithRules('Last 12 months', rules), '最后 12 个月');
    assert.equal(translateWithRules('Last 24 months', rules), '最后 24 个月');
});

test('Traditional Chinese contributor periods use the page-specific full phrase rule', () => {
    const locale = loadLocale('locals_zh-TW.js', 'zh-TW');
    const rules = locale['repository/graphs/contributors'].regexp;

    assert.equal(translateWithRules('Last 6 months', rules), '最後 6 個月');
    assert.equal(translateWithRules('Last 12 months', rules), '最後 12 個月');
    assert.equal(translateWithRules('Last 24 months', rules), '最後 24 個月');
});

test('Traditional Chinese navigation uses Taiwan terminology and keeps Fork distinct from Branch', () => {
    const locale = loadLocale('locals_zh-TW.js', 'zh-TW');
    assert.equal(locale.public.static['Pull requests'], '提取要求');
    assert.equal(locale.public.static.Packages, '套件');
    assert.equal(locale.public.static['Sign out'], '登出');
    assert.equal(locale.public.static.Fork, 'Fork');
    assert.equal(locale.repository.static.Branch, '分支');
});

test('Traditional Chinese security navigation uses 安全性與品質', () => {
    const locale = loadLocale('locals_zh-TW.js', 'zh-TW');
    for (const page of ['public', 'repository-public']) {
        assert.equal(locale[page].static['Security and quality'], '安全性與品質');
    }
});

test('Traditional Chinese search shortcut reads naturally around the slash key', () => {
    const labels = loadLocale('locals_zh-TW.js', 'zh-TW').public.static;
    assert.equal([labels.Type, '/', labels['to search']].join(' '), '按 / 即可搜尋');
});

for (const [fileName, localeName, expected] of [
    ['locals.js', 'zh-CN', '查看所有用户的提交'],
    ['locals(greasyfork).js', 'zh-CN', '查看所有用户的提交'],
    ['locals_zh-TW.js', 'zh-TW', '檢視所有使用者的提交'],
]) {
    test(`${fileName} retains the commits menu footer translation`, () => {
        const locale = loadLocale(fileName, localeName);

        assert.equal(
            locale['repository/commit'].static['View commits for all users'],
            expected,
        );
    });
}

test('仪表板词库收录完整 Copilot 无障碍名称', () => {
    const locale = loadLocale('locals.js', 'zh-CN');
    assert.equal(
        locale['page-dashboard'].static['Ask anything or type @ to add context with Copilot'],
        '询问任何问题或输入 @ 以通过 Copilot 添加上下文',
    );
    // 旧短文案仍在，避免回退
    assert.equal(
        locale['page-dashboard'].static['Ask anything or type @ to add context'],
        '询问任何问题或输入 @ 来添加上下文',
    );
});
