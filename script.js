const elements = {
    toggleBtn: document.querySelector('.toggle-btn'),
    bgColor: document.querySelector('.bg-color'),
    loader: document.querySelector('.loader'),
    placeholder: document.querySelector('.chart_placeholder'),
    copyContainer: document.querySelector('.copy_container'),
    textArea: document.querySelector('.text'),
    copyText: document.querySelector('.copy_text'),
    submitButton: document.getElementById('submit-button'),
    username: document.getElementById('username'),
    themeSelect: document.getElementById('themeSelect'),
};
// Theme definitions
const themes = {
    default: { bgColor: '#ffcfe9', line: '#9e4c98', point: '#403d3d', color: '#9e4c98' },
    github: { bgColor: '#293036', line: '#9ecbff', point: '#f97583', color: '#ffffff' },
    'github-light': { bgColor: '#ffffff', line: '#9be9a8', point: '#40c463', color: '#000000' },
    'github-compact': { bgColor: '#00000000', line: '#26a641', point: '#8b949e', color: '#8b949e' },
    'github-dark': { bgColor: '#0D1117', line: '#1F6FEB', point: '#58A6FF', color: '#58A6FF' },
    'github-dark-dimmed': {
        bgColor: '#24292F',
        line: '#ADBAC7',
        point: '#539bf5',
        color: '#ADBAC7',
    },
    dracula: { bgColor: '#44475a', line: '#ff79c6', point: '#bd93f9', color: '#f8f8f2' },
    gruvbox: { bgColor: '#504945', line: '#d8a657', point: '#e78a4e', color: '#d4be98' },
    gotham: { bgColor: '#0c1014', line: '#599cab', point: '#99d1ce', color: '#2aa889' },
    rogue: { bgColor: '#172030', line: '#b18bb1', point: '#c6797e', color: '#a3b09a' },
    xcode: { bgColor: '#202124', line: '#c4e3ff', point: '#ff8070', color: '#fcfcfa' },
    radical: { bgColor: '#141321', line: '#fe428e', point: '#f8d847', color: '#a9fef7' },
    coral: { bgColor: '#9a3838', line: '#f4e23d', point: '#f4e7e7', color: '#f9fae9' },
    react: { bgColor: '#282c34', line: '#61dafb', point: '#61dafb', color: '#ffffff' },
    'react-dark': { bgColor: '#0d1117', line: '#5bcdec', point: '#ffffff', color: '#5bcdec' },
    nord: { bgColor: '#2e3440', line: '#88c0d0', point: '#ffffff', color: '#88c0d0' },
    lucent: { bgColor: '#cccccc', line: '#ffd369', point: '#faf3e0', color: '#000000' },
    'chartreuse-dark': { bgColor: '#000000', line: '#00adfe', point: '#7ffe00', color: '#7ffe00' },
    minimal: { bgColor: '#ffffff', line: '#d3e6fa', point: '#3f99ed', color: '#000000' },
    'material-palenight': {
        bgColor: '#292d3e',
        line: '#c792ea',
        point: '#89ddff',
        color: '#a6accd',
    },
    green: { bgColor: '#dad7cd', line: '#588157', point: '#344e41', color: '#3a5a40' },
    'noctis-minimus': { bgColor: '#1b2932', line: '#72b7c0', point: '#c5cdd3', color: '#d3b692' },
    'one-dark': { bgColor: '#282C34', line: '#e5c17c', point: '#e06c75', color: '#abb2bf' },
    monokai: { bgColor: '#2D2A2E', line: '#ff6188', point: '#ffd866', color: '#fcfcfa' },
    elegant: { bgColor: '#161e2d', line: '#fb8500', point: '#42002b', color: '#d8d5d5' },
    aqua: { bgColor: '#52b69a', line: '#226d64', point: '#156f69', color: '#187177' },
    'synthwave-84': { bgColor: '#2C223B', line: '#F7F645', point: '#22E5F4', color: '#FF3CA2' },
    merko: { bgColor: '#0a0f0b', line: '#abd200', point: '#f6f8fa', color: '#f6f8fa' },
    vue: { bgColor: '#2c3e50', line: '#41b883', point: '#f6f8fa', color: '#41b883' },
    'tokyo-day': { bgColor: '#e5e8d8', line: '#8f5a02', point: '#562e49', color: '#8f5a02' },
    'tokyo-night': { bgColor: '#1a1b27', line: '#70a5fd', point: '#a9b1d6', color: '#70a5fd' },
    'high-contrast': { bgColor: '#000000', line: '#e7e7e7', point: '#e7e7e7', color: '#e7e7e7' },
    cobalt: { bgColor: '#193549', line: '#d19a66', point: '#e7e7e7', color: '#d19a66' },
    material: { bgColor: '#263238', line: '#80cbc4', point: '#ffab91', color: '#80cbc4' },
    nightowl: { bgColor: '#011627', line: '#c792ea', point: '#ffeb95', color: '#c792ea' },
    'modern-lilac': { bgColor: '#0a0e12', line: '#5d417a', point: '#fab795', color: '#5d417a' },
    arctic: { bgColor: '#03203C', line: '#5DA3FA', point: '#2827CC', color: '#5DA3FA' },
};
// Handle theme selection
const onThemeChange = () => {
    const selected = elements.themeSelect.value;
    const theme = themes[selected] || themes.default;
    // Update color pickers
    inputElements.bgInput.value = theme.bgColor.slice(0, 7);
    inputElements.lineInput.value = theme.line;
    inputElements.pointInput.value = theme.point;
    inputElements.ltgInput.value = theme.color;
    // Update valueToCopy
    valueToCopy.bgColor = theme.bgColor;
    valueToCopy.line = theme.line;
    valueToCopy.point = theme.point;
    valueToCopy.color = theme.color;
    // Update UI colors
    document.querySelector('.rect').style.backgroundColor = theme.bgColor;
    changeLineColor();
    changeLabelsAndGridColor();
    changePointColor();
};

const inputElements = {
    bgInput: document.getElementById('bgColor'),
    lineInput: document.getElementById('line'),
    ltgInput: document.getElementById('color'),
    pointInput: document.getElementById('point'),
};

const valueToCopy = {
    username: '',
    bgColor: '#ffcfe9',
    color: '#9e4c98',
    line: '#9e4c98',
    point: '#403d3d',
};

/*-----------------------------------------
        Fetch user's contribution data
        and generate graph link
-------------------------------------------*/

//For displaying loading animation

const setLoader = () => {
    elements.loader.classList.add('active');
};
const removeLoader = () => {
    elements.loader.classList.remove('active');
};

const removePlaceholder = () => {
    elements.placeholder.classList.remove('active');
    elements.copyContainer.style.marginTop = '2rem';
};

// Generate chart link with user data

const status = document.getElementById('builder-status');
const copyButton = elements.copyText.querySelector('button');
const chart = document.querySelector('.ct-chart');
let revision = 0;
let preview = null;
let pending = null;

function clearSelection() {
    revision++;
    if (pending) pending.abort();
    pending = null;
    if (preview) preview.detach();
    preview = null;
    chart.replaceChildren();
    elements.placeholder.classList.add('active');
    elements.copyContainer.style.marginTop = '';
    valueToCopy.username = '';
    elements.textArea.value = '';
    copyButton.disabled = true;
    status.textContent = '';
    removeLoader();
}

// Estimate contrast against the solid background before requesting a chart.
const channels = [
    ['Text', 'color', 'ltgInput', 4.5],
    ['Line', 'line', 'lineInput', 3],
    ['Points', 'point', 'pointInput', 3],
];
const repair = document.getElementById('repair');
const ratios = document.getElementById('ratios');

function luminance(hex) {
    const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
        const value = parseInt(pair, 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function checkPalette() {
    repair.disabled = true;
    if (valueToCopy.bgColor === '#00000000') {
        ratios.textContent = 'Transparent background. Choose a solid background to check contrast.';
        return [];
    }
    const bg = luminance(valueToCopy.bgColor);
    const weak = [];
    ratios.textContent = channels.map(([label, key, input, target]) => {
        const fg = luminance(valueToCopy[key]);
        const ratio = (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05);
        if (ratio < target) weak.push(input);
        return label + ' ' + ratio.toFixed(2) + ':1' + (ratio < target ? ' (low)' : '');
    }).join(' · ');
    repair.disabled = !weak.length;
    return weak;
}

repair.addEventListener('click', () => {
    const weak = checkPalette();
    if (!weak.length) return;
    const base = luminance(valueToCopy.bgColor) + 0.05;
    const ink = base / 0.05 >= 1.05 / base ? '#000000' : '#ffffff';
    for (const input of weak) inputElements[input].value = ink;
    changeLineColor();
    changeLabelsAndGridColor();
    changePointColor();
});

function generateLink() {
    checkPalette();
    const { username, bgColor, color, line, point } = valueToCopy;
    if (!username) return;
    const params = new URLSearchParams({
        username, bg_color: bgColor.slice(1), color: color.slice(1),
        line: line.slice(1), point: point.slice(1), area: 'true', hide_border: 'true',
    });
    const url = 'https://github-readme-activity-graph.vercel.app/graph?' + params;
    elements.textArea.value = '[![' + username + ' GitHub activity graph](' + url +
        ')](https://github.com/ashutosh00710/github-readme-activity-graph)';
    copyButton.disabled = false;
}

// Fetch user data and create graph

const getGraph = async (username, token, signal) => {
    // Graph Configuration

    const options = {
        height: 380,
        axisY: {
            title: 'Contributions',
            onlyInteger: true,
            offset: 70,
            labelOffset: {
                y: 4.5,
            },
        },
        axisX: {
            title: 'Days',
            offset: 50,
            labelOffset: {
                x: -4.5,
            },
        },
        chartPadding: {
            top: 80,
            right: 50,
            bottom: 20,
            left: 20,
        },
        showArea: true,
        fullWidth: true,
        plugins: [
            Chartist.plugins.ctAxisTitle({
                axisX: {
                    axisTitle: 'Days',
                    axisClass: 'ct-axis-title',
                    offset: {
                        x: 0,
                        y: 50,
                    },
                    textAnchor: 'middle',
                },
                axisY: {
                    axisTitle: 'Contributions',
                    axisClass: 'ct-axis-title',
                    offset: {
                        x: 0,
                        y: 50,
                    },
                    textAnchor: 'middle',
                    flipTitle: true,
                },
            }),
        ],
    };

    const response = await axios({
        url: 'https://github-readme-activity-graph.vercel.app/data?username=' + encodeURIComponent(username),
        method: 'GET', signal, timeout: 12000,
    });
    if (token !== revision) return;
    const days = response.data?.contributions;
    if (!Array.isArray(days) || !days.length) {
        status.textContent = 'No contribution data returned. Markdown is still available.';
        return;
    }
    if (!days.every(day => typeof day?.date === 'string' &&
        Number.isInteger(day.contributionCount) && day.contributionCount >= 0)) {
        throw new Error('Invalid contribution data');
    }
    const data = {
        labels: days.map(day => day.date),
        series: [{ value: days.map(day => day.contributionCount) }],
    };
    preview = new Chartist.Line('.ct-chart', data, options);
    preview.on('created', () => {
        if (token !== revision) return;
        changeLineColor();
        changeLabelsAndGridColor();
        changePointColor();
    });
    removePlaceholder();
    status.textContent = 'Preview ready for ' + username + '. Markdown is ready to copy.';
};

async function onSubmit(event) {
    event.preventDefault();
    clearSelection();
    const username = elements.username.value.trim();
    if (!/^[a-z0-9](?:[a-z0-9]|-(?=[a-z0-9])){0,38}$/i.test(username)) {
        status.textContent = 'Use 1–39 letters or digits with single hyphens between groups.';
        elements.username.focus();
        return;
    }
    valueToCopy.username = username;
    generateLink();
    if (event.submitter?.id === 'markdown-only') {
        status.textContent = 'Markdown ready. No contribution request sent.';
        return;
    }
    const token = revision;
    setLoader();
    status.textContent = 'Loading preview for ' + username + '…';
    try {
        pending = new AbortController();
        await getGraph(username, token, pending.signal);
    } catch {
        if (token === revision) {
            status.textContent = 'Preview unavailable. Copy Markdown or build again to retry.';
        }
    } finally {
        if (token === revision) {
            pending = null;
            removeLoader();
        }
    }
}

/*-----------------------------------------
                Dark Theme
-------------------------------------------*/

let darkMode;
try { darkMode = localStorage.getItem('darkMode'); } catch { /* Private browsing */ }
function rememberMode(value) {
    darkMode = value;
    try { localStorage.setItem('darkMode', value); } catch { /* Session only */ }
}

const enableDarkMode = () => {
    elements.bgColor.classList.add('active');
    rememberMode('enabled');
};
const disableDarkMode = () => {
    elements.bgColor.classList.remove('active');
    rememberMode('');
};
if (darkMode === 'enabled') {
    enableDarkMode();
}

const handleDarkMode = () => {


    if (darkMode !== 'enabled') {
        enableDarkMode();
    } else {
        disableDarkMode();
    }
};

//Dynamic changes

// Background Color
const changeBgColor = () => {
    valueToCopy.bgColor = inputElements.bgInput.value;
    document.querySelector('.rect').style.backgroundColor = inputElements.bgInput.value;
    generateLink();
};

// Line Color
const changeLineColor = () => {
    valueToCopy.line = inputElements.lineInput.value;
    const line = document.querySelector('.ct-line');
    if (line) line.style.stroke = inputElements.lineInput.value;
    generateLink();
};

//Lables, Title and Grid color
const changeLabelsAndGridColor = () => {
    const ltgValue = inputElements.ltgInput.value;
    valueToCopy.color = ltgValue;

    const allLables = document.querySelectorAll('.ct-label');
    const axisTitles = document.querySelectorAll('.ct-axis-title');
    const grids = document.querySelectorAll('.ct-grid');

    allLables.forEach((el) => {
        el.style.fill = ltgValue;
        el.style.color = ltgValue;
    });

    axisTitles.forEach((el) => {
        el.style.fill = ltgValue;
    });
    grids.forEach((el) => {
        el.style.stroke = ltgValue;
    });

    generateLink();
};

// Point Color
const changePointColor = () => {
    valueToCopy.point = inputElements.pointInput.value;
    const allPointLables = document.querySelectorAll('.ct-point');
    const len = allPointLables.length;
    for (let idx = 0; idx < len; idx++) {
        allPointLables[idx].style.stroke = inputElements.pointInput.value;
    }
    generateLink();
};

// Copy to clipboard
async function copyLink() {
    const value = elements.textArea.value;
    if (!value) return;
    const token = revision;
    try {
        await navigator.clipboard.writeText(value);
        if (token === revision && value === elements.textArea.value) {
            status.textContent = 'Markdown copied.';
        }
    } catch {
        if (token !== revision) return;
        elements.textArea.focus();
        elements.textArea.select();
        status.textContent = 'Copy blocked. Use Ctrl+C or Command+C on the selected Markdown.';
    }
}

//Event Handlers

elements.toggleBtn.addEventListener('click', handleDarkMode);
elements.submitButton.form.addEventListener('submit', onSubmit);
elements.username.addEventListener('input', clearSelection);
copyButton.addEventListener('click', copyLink);
inputElements.bgInput.addEventListener('input', changeBgColor);
inputElements.lineInput.addEventListener('input', changeLineColor);
inputElements.ltgInput.addEventListener('input', changeLabelsAndGridColor);
inputElements.pointInput.addEventListener('input', changePointColor);
elements.themeSelect.addEventListener('change', onThemeChange);
checkPalette();
