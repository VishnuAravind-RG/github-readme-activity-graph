// The fork's browser script runs here without CDN assets or network requests.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const code = fs.readFileSync(__dirname + '/script.js', 'utf8');

function setup() {
    const nodes = {}, pending = [], previews = [];
    const get = key => nodes[key] ??= {
        style: {}, value: '', classList: {add() {}, remove() {}},
        addEventListener(name, fn) { this[name] = fn; },
        replaceChildren() {}, querySelector: get,
        select() { this.selected = true; }, focus() { this.focused = true; },
    };
    get('submit-button').form = get('form');
    const document = {
        querySelector: key => key === '.ct-line' ? null : get(key),
        getElementById: get, querySelectorAll: () => [],
    };
    const navigator = {};
    const Chartist = {
        plugins: { ctAxisTitle() {} },
        Line: class {
            constructor(selector, data) { previews.push(data); }
            on(name, fn) { fn(); }
            detach() {}
        }
    };
    const axios = options => new Promise((resolve, reject) => pending.push({options, resolve, reject}));
    vm.runInNewContext(code, { document, navigator, Chartist, axios, AbortController, URLSearchParams });
    function submit(name, id = 'submit-button') {
        get('username').value = name;
        return get('form').submit({preventDefault() {}, submitter: {id}});
    }
    return {get, submit, pending, previews, navigator};
}

test('theme before preview and local generation retain transparent compact colour', async () => {
    const {get, submit, pending} = setup();
    get('themeSelect').value = 'github-compact';
    get('themeSelect').change();
    assert.equal(get('.text').value, '');
    await submit(' octocat ', 'markdown-only');
    assert.equal(pending.length, 0);
    assert.match(get('.text').value, /octocat GitHub activity graph/);
    assert.match(get('.text').value, /username=octocat&bg_color=00000000/);
    assert.match(get('.text').value, /ashutosh00710\/github-readme-activity-graph/);
});

test('editing invalidates Markdown and rejects malformed handles', async () => {
    const {get, submit, pending} = setup();
    await submit('a-b', 'markdown-only');
    get('username').input();
    assert.ok(get('button').disabled);
    for (const invalid of ['', 'a--b', 'x&theme=bad', '-a', 'a-', 'a'.repeat(40)]) {
        await submit(invalid);
        assert.equal(get('.text').value, '');
    }
    assert.equal(pending.length, 0);
});

test('a late result cannot replace a newer graph', async () => {
    const {get, submit, pending, previews} = setup();
    const old = submit('first');
    const current = submit('second');
    assert.ok(pending[0].options.signal.aborted);
    const response = n => ({data: {contributions: [{date:'day', contributionCount:n}]}});
    pending[1].resolve(response(2));
    await current;
    pending[0].resolve(response(8));
    await old;
    assert.equal(previews.length, 1);
    assert.equal(previews[0].series[0].value[0], 2);
    assert.match(get('.text').value, /username=second/);
});

test('empty and failed previews keep usable Markdown', async () => {
    const {get, submit, pending} = setup();
    const first = submit('sample');
    pending[0].resolve({data: {contributions: []}});
    await first;
    assert.match(get('builder-status').textContent, /No contribution/);
    const next = submit('sample');
    pending[1].reject(Error('offline'));
    await next;
    assert.match(get('builder-status').textContent, /unavailable/);
    assert.ok(get('.text').value);
});

test('manual fallback and successful repeated copy', async () => {
    const {get, submit, navigator} = setup();
    await submit('sample', 'markdown-only');
    await get('button').click();
    assert.ok(get('.text').selected);
    assert.match(get('builder-status').textContent, /blocked/);
    const copied = [];
    navigator.clipboard = {writeText: async text => copied.push(text)};
    await get('button').click();
    await get('button').click();
    assert.equal(copied.length, 2);
    assert.equal(get('builder-status').textContent, 'Markdown copied.');
});

test('repair updates Markdown while preserving contrasting colours locally', async () => {
    const {get, submit, pending} = setup();
    get('themeSelect').value = 'github-light';
    get('themeSelect').change();
    await submit('octocat', 'markdown-only');
    assert.match(get('ratios').textContent, /Text 21.00:1 · Line .*\(low\)/);
    get('repair').click();
    assert.match(get('.text').value, /color=000000&line=000000/);
    assert.ok(get('repair').disabled);
    assert.equal(pending.length, 0);
});

test('transparent background needs an explicit solid selection', () => {
    const {get} = setup();
    get('themeSelect').value = 'github-compact';
    get('themeSelect').change();
    assert.match(get('ratios').textContent, /Transparent/);
    assert.ok(get('repair').disabled);
    get('bgColor').value = '#000000';
    get('bgColor').input();
    get('line').value = '#000000';
    get('line').input();
    assert.match(get('ratios').textContent, /Line 1.00:1 \(low\)/);
    get('repair').click();
    assert.equal(get('line').value, '#ffffff');
    assert.equal(get('point').value, '#8b949e');
    assert.equal(get('.text').value, '');
});
