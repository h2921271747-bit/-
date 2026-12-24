import { generatePasswords, generateNames, generateAccounts } from './generator.js?v=20261224-pinyin1';

const $ = (id) => document.getElementById(id);
const state = { mode: 'password', values: [], config: null, hidden: false, toastTimer: null };
const kindLabels = { zh: '中文姓名', en: '英文姓名', username: '英文用户名' };
const styleLabels = { modern: '简洁自然', classic: '文艺古典', cute: '轻松可爱' };
const modes = ['password', 'account', 'name'];

function resultLabel(config) {
  return config.mode === 'password' ? '随机密码' : config.mode === 'account' ? '随机账号名' : kindLabels[config.kind];
}

function valueLabel(config) {
  return config.mode === 'password' ? '密码' : config.mode === 'account' ? '账号名' : config.kind === 'username' ? '用户名' : '名字';
}

function currentKind() {
  return document.querySelector('input[name="name-kind"]:checked').value;
}

function readConfig() {
  const count = Number($('batch-count').value);
  if (state.mode === 'password') {
    return { mode: state.mode, count, length: Number($('password-length').value), format: $('password-format').value, capitalizeFirst: $('password-capitalize-first').checked, symbolCharacters: $('password-ending-symbols').value, upper: $('upper').checked, lower: $('lower').checked, digits: $('digits').checked, symbols: $('symbols').checked, excludeSimilar: $('exclude-similar').checked, exclude: $('exclude-characters').value };
  }
  if (state.mode === 'account') {
    return { mode: state.mode, count, length: Number($('account-length').value), format: $('account-format').value, capitalizeFirst: $('account-capitalize-first').checked, upper: $('account-upper').checked, lower: $('account-lower').checked, digits: $('account-digits').checked, symbols: $('account-symbols').checked, symbolCharacters: $('account-symbol-characters').value, startWithLetter: $('account-first-letter').checked && !$('account-first-letter').disabled, excludeSimilar: $('account-exclude-similar').checked };
  }
  const kind = currentKind();
  return { mode: state.mode, count, kind, style: kind === 'en' ? 'modern' : $('name-style').value, gender: $('name-gender').value, surname: $('surname').value, nameLength: Number($('name-length').value), separator: $('name-separator').value, digitCount: Number($('name-digits').value) };
}

function syncLength() {
  for (const [input, slider, attribute, fallback] of [
    ['password-length', 'length-slider', 'data-length', 16],
    ['account-length', 'account-length-slider', 'data-account-length', 12],
  ]) {
    const length = Number($(input).value);
    const value = Number.isFinite(length) ? Math.max(4, Math.min(64, length)) : fallback;
    $(slider).value = value;
    $(slider).style.setProperty('--range', `${(value - 4) / 60 * 100}%`);
    document.querySelectorAll(`[${attribute}]`).forEach((button) => button.classList.toggle('selected', Number(button.getAttribute(attribute)) === length));
  }
}

function updateGenerationFields() {
  for (const mode of ['password', 'account']) {
    const pinyin = $(`${mode}-format`).value === 'pinyin';
    $(`${mode}-character-field`).hidden = pinyin;
    $(`${mode}-format-hint`).hidden = !pinyin;
    $(`${mode}-capitalize-hint`).textContent = pinyin ? '仅拼音的首字母大写，其余字母保持小写' : '勾选后首位固定为大写字母';
  }
  $('password-ending-symbol-field').hidden = $('password-format').value !== 'pinyin';
  const pinyin = $('account-format').value === 'pinyin';
  const capitalized = $('account-capitalize-first').checked;
  $('account-symbol-field').hidden = !pinyin && !$('account-symbols').checked;
  $('account-symbol-label').textContent = pinyin ? '末位符号（随机选 1 个）' : '允许使用的符号';
  $('account-symbol-hint').textContent = pinyin ? '可只填一个固定符号，也可填多个；请使用半角标点。' : '可自行修改，例如 _ . - @；请勿输入空格。';
  const hasLetters = $('account-upper').checked || $('account-lower').checked;
  if (capitalized) $('account-first-letter').checked = true;
  $('account-first-letter').disabled = pinyin || capitalized || !hasLetters;
  $('account-first-letter-row').hidden = pinyin;
  $('account-first-letter-row').classList.toggle('unavailable', capitalized || !hasLetters);
  $('account-first-letter-hint').textContent = capitalized ? '首字母大写已保证字母开头' : hasLetters ? '适配常见账号格式' : '未选字母，当前允许任意首位';
  $('account-note-text').textContent = pinyin ? '按“拼音 + 数字 + 1 个末位符号”生成。平台允许的字符不同，请按注册要求修改末位符号。' : '每个勾选的字符类型都会包含。平台允许的字符不同，请按注册要求选择。';
}

function syncCount() {
  const count = Number($('batch-count').value);
  document.querySelectorAll('[data-count]').forEach((button) => button.classList.toggle('selected', Number(button.dataset.count) === count));
  $('count-minus').disabled = count <= 1;
  $('count-plus').disabled = count >= 100;
}

function updateNameFields() {
  const kind = currentKind();
  document.querySelectorAll('[data-kinds]').forEach((field) => { field.hidden = !field.dataset.kinds.split(' ').includes(kind); });
  $('name-note-text').textContent = { zh: '从精选汉字中随机组合，寻找一个合心意的名字。', en: '随机搭配英文名与姓氏，为角色、创作和日常使用寻找灵感。', username: '英文单词组合与数字后缀，适合昵称、游戏 ID 和账号名。' }[kind];
  if (state.mode === 'name') $('generate').querySelector('span').textContent = `生成${kind === 'username' ? '随机用户名' : '随机名字'}`;
}

function markChanged() {
  syncLength();
  syncCount();
  updateGenerationFields();
  $('form-error').hidden = true;
  $('settings-changed').hidden = !state.config || JSON.stringify(readConfig()) === JSON.stringify(state.config);
}

function showToast(message) {
  clearTimeout(state.toastTimer);
  $('toast').querySelector('span').textContent = message;
  $('toast').hidden = false;
  state.toastTimer = setTimeout(() => { $('toast').hidden = true; }, 2600);
}

async function copyText(text, message = '已复制到剪贴板') {
  if (!text) return;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch {
    const dialog = $('copy-dialog');
    $('manual-copy').value = text;
    dialog.showModal();
    $('manual-copy').focus();
    $('manual-copy').select();
  }
}

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#i-${name}`);
  svg.append(use);
  return svg;
}

function renderResults() {
  const config = state.config;
  if (!config) return;
  const password = config.mode === 'password';
  const characters = password || config.mode === 'account';
  const label = valueLabel(config);
  $('result-count').textContent = state.values.length;
  $('toggle-visibility').hidden = !password;
  $('toggle-visibility').disabled = false;
  $('toggle-visibility').setAttribute('aria-label', state.hidden ? '显示密码' : '隐藏密码');
  $('toggle-visibility').setAttribute('aria-pressed', String(state.hidden));
  $('toggle-visibility').title = state.hidden ? '显示密码' : '隐藏密码';
  $('result-kind-label').textContent = resultLabel(config);
  if (characters) {
    const groups = ['upper', 'lower', 'digits', 'symbols'].filter((key) => config[key]).length;
    $('result-meta').textContent = `${config.length} 位 · ${config.format === 'pinyin' ? '拼音组合' : `${groups} 类字符`}${config.capitalizeFirst ? ' · 首字母大写' : ''}`;
  } else {
    $('result-meta').textContent = config.kind === 'zh' ? `${styleLabels[config.style]} · ${config.nameLength === 3 ? '双字名' : '单字名'}` : config.kind === 'en' ? '名字 + 姓氏' : `${config.digitCount ? `${config.digitCount} 位数字后缀` : '纯英文组合'}`;
  }
  $('result-subtitle').textContent = characters && config.format === 'pinyin' ? '拼音在前，数字居中，最后固定 1 个符号。点击即可复制。' : password ? '属于你的随机组合，点击即可复制。' : config.mode === 'account' ? '按所选字符随机组合，点击即可复制账号名。' : '给下一个名字，一点意料之外的灵感。';
  const fragment = document.createDocumentFragment();
  state.values.forEach((value, index) => {
    const row = document.createElement('div');
    row.className = 'result-row';
    const number = document.createElement('span');
    number.className = 'row-index';
    number.textContent = String(index + 1).padStart(2, '0');
    const text = document.createElement('button');
    text.type = 'button';
    text.className = `result-value${!characters ? ` name-value${config.kind !== 'zh' ? ' english-value' : ''}` : ''}${value.length > 26 ? ' long-value' : ''}`;
    text.setAttribute('aria-label', `复制第 ${index + 1} 个${label}${password && state.hidden ? '（已隐藏）' : `：${value}`}`);
    if (password && state.hidden) {
      text.textContent = '•'.repeat(Math.min(20, value.length));
    } else if (characters) {
      for (const character of value) {
        const span = document.createElement('span');
        span.textContent = character;
        if (/\d/.test(character)) span.className = 'char-digit';
        else if (!/[a-zA-Z]/.test(character)) span.className = 'char-symbol';
        text.append(span);
      }
    } else text.textContent = value;
    text.addEventListener('click', () => copyText(value, `已复制第 ${index + 1} 个${label}`));
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'icon-button row-copy';
    copy.setAttribute('aria-label', `复制第 ${index + 1} 行`);
    copy.title = '复制';
    copy.append(icon('copy'));
    copy.addEventListener('click', () => copyText(value, `已复制第 ${index + 1} 个${label}`));
    row.append(number, text, copy);
    fragment.append(row);
  });
  $('results-list').replaceChildren(fragment);
  $('results-list').scrollTop = 0;
  $('result-summary').textContent = `本批 ${state.values.length} 个结果互不重复`;
  $('settings-changed').hidden = true;
  $('copy-all').disabled = !state.values.length;
  $('export').disabled = !state.values.length;
}

function generate(announce = true) {
  try {
    const config = readConfig();
    const values = config.mode === 'password' ? generatePasswords(config) : config.mode === 'account' ? generateAccounts(config) : generateNames(config);
    state.values = values;
    state.config = config;
    $('form-error').hidden = true;
    renderResults();
    if (announce) showToast(`已生成 ${values.length} 个新${valueLabel(config)}`);
  } catch (error) {
    $('form-error').textContent = error.message || '生成失败，请调整选项后重试。';
    $('form-error').hidden = false;
    if (!state.values.length) {
      $('copy-all').disabled = true;
      $('export').disabled = true;
      $('toggle-visibility').disabled = true;
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = '调整生成设置后，再生成一批新结果。';
      $('results-list').replaceChildren(empty);
    }
  }
}

function switchMode(mode) {
  if (state.mode === mode) return;
  state.mode = mode;
  document.querySelectorAll('[data-mode]').forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  modes.forEach((name) => { $(`${name}-panel`).hidden = mode !== name; });
  $('generate').querySelector('span').textContent = mode === 'password' ? '生成随机密码' : mode === 'account' ? '生成随机账号名' : '生成随机名字';
  if (mode !== 'name') updateGenerationFields();
  if (mode === 'name') updateNameFields();
  // A type change starts a fresh batch, so results and options always agree.
  state.values = [];
  state.config = null;
  $('results-list').replaceChildren();
  $('result-count').textContent = '0';
  $('result-summary').textContent = '调整设置后生成新结果';
  $('result-kind-label').textContent = resultLabel({ mode, kind: currentKind() });
  $('result-meta').textContent = '';
  $('toggle-visibility').hidden = mode !== 'password';
  $('settings-changed').hidden = true;
  $('copy-all').disabled = true;
  $('export').disabled = true;
  generate(false);
}

function resetSettings() {
  $('batch-count').value = 5;
  if (state.mode === 'password') {
    $('password-format').value = 'random';
    $('password-capitalize-first').checked = false;
    $('password-ending-symbols').value = '!@#$%&*?_';
    $('password-length').value = 16;
    ['upper', 'lower', 'digits', 'symbols', 'exclude-similar'].forEach((id) => { $(id).checked = true; });
    $('exclude-characters').value = '';
    document.querySelector('.advanced').open = false;
  } else if (state.mode === 'account') {
    $('account-format').value = 'random';
    $('account-capitalize-first').checked = false;
    $('account-length').value = 12;
    $('account-upper').checked = false;
    $('account-lower').checked = true;
    $('account-digits').checked = true;
    $('account-symbols').checked = false;
    $('account-symbol-characters').value = '_.-';
    $('account-first-letter').checked = true;
    $('account-exclude-similar').checked = true;
    updateGenerationFields();
  } else {
    document.querySelector('input[name="name-kind"][value="zh"]').checked = true;
    $('name-style').value = 'modern';
    $('surname').value = '';
    $('name-gender').value = 'any';
    $('name-length').value = '3';
    $('name-separator').value = '';
    $('name-digits').value = '4';
    updateNameFields();
  }
  updateGenerationFields();
  syncLength();
  syncCount();
  generate(false);
  showToast('已恢复默认设置并生成新结果');
}

$('password-length').addEventListener('input', markChanged);
$('length-slider').addEventListener('input', () => { $('password-length').value = $('length-slider').value; markChanged(); });
document.querySelectorAll('[data-length]').forEach((button) => button.addEventListener('click', () => { $('password-length').value = button.dataset.length; markChanged(); }));
$('account-length-slider').addEventListener('input', () => { $('account-length').value = $('account-length-slider').value; markChanged(); });
document.querySelectorAll('[data-account-length]').forEach((button) => button.addEventListener('click', () => { $('account-length').value = button.dataset.accountLength; markChanged(); }));
document.querySelectorAll('[data-count]').forEach((button) => button.addEventListener('click', () => { $('batch-count').value = button.dataset.count; markChanged(); }));
document.querySelectorAll('.settings input:not(#password-length):not(#length-slider), .settings select').forEach((input) => {
  input.addEventListener('input', () => {
    if (input.name === 'name-kind') updateNameFields();
    for (const mode of ['password', 'account']) {
      const upperId = mode === 'password' ? 'upper' : 'account-upper';
      if (input.id === upperId && !input.checked) $(`${mode}-capitalize-first`).checked = false;
      if ((input.id === `${mode}-capitalize-first` || input.id === `${mode}-format`) && $(`${mode}-capitalize-first`).checked && $(`${mode}-format`).value === 'random') $(upperId).checked = true;
    }
    markChanged();
  });
});
['minus', 'plus'].forEach((action) => $(`count-${action}`).addEventListener('click', () => {
  const current = Number($('batch-count').value);
  $('batch-count').value = Math.max(1, Math.min(100, (Number.isInteger(current) ? current : 5) + (action === 'plus' ? 1 : -1)));
  markChanged();
}));
document.querySelectorAll('[data-mode]').forEach((button) => {
  button.addEventListener('click', () => switchMode(button.dataset.mode));
  button.addEventListener('keydown', (event) => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const index = modes.indexOf(state.mode);
      const target = event.key === 'Home' ? modes[0] : event.key === 'End' ? modes.at(-1) : modes[(index + (event.key === 'ArrowRight' ? 1 : -1) + modes.length) % modes.length];
      switchMode(target);
      $(`${target}-tab`).focus();
    }
  });
});
$('generate').addEventListener('click', () => generate());
$('regenerate').addEventListener('click', () => generate());
$('reset-settings').addEventListener('click', resetSettings);
$('toggle-visibility').addEventListener('click', () => {
  if (!state.config) return;
  state.hidden = !state.hidden;
  const changed = !$('settings-changed').hidden;
  renderResults();
  $('settings-changed').hidden = !changed;
});
$('copy-all').addEventListener('click', () => copyText(state.values.join('\n'), `已复制全部 ${state.values.length} 个结果`));
$('export').addEventListener('click', () => {
  if (!state.values.length) return;
  const content = '\uFEFF' + state.values.join('\r\n') + '\r\n';
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const date = new Date();
  const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}-${String(date.getHours()).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}${String(date.getSeconds()).padStart(2, '0')}`;
  link.download = `让我看看怎么个事-${resultLabel(state.config)}-${stamp}.txt`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  showToast('已导出 TXT 文件');
});
$('close-copy-dialog').addEventListener('click', () => { $('copy-dialog').close(); });
$('copy-dialog').addEventListener('close', () => { $('manual-copy').value = ''; });
$('select-copy-text').addEventListener('click', () => { $('manual-copy').focus(); $('manual-copy').select(); });
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && !$('copy-dialog').open) { event.preventDefault(); generate(); }
});
syncLength();
syncCount();
updateGenerationFields();
updateNameFields();
$('generate').querySelector('span').textContent = '生成随机密码';
generate(false);
