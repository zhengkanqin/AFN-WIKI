(() => {
  'use strict';
  const english = document.documentElement.lang.toLowerCase().startsWith("en");
  const translations = {
    "整段内容已复制。": "Copied the entire block.",
    "复制不可用，请选中代码后复制。": "Copy is unavailable. Select the code and copy it manually.",
    "复制整段代码": "Copy the entire code block",
    "复制": "Copy",
    "展开全部内容": "Expand all content",
    "收起全部内容": "Collapse all content",
    "读取结果示例": "Example read result",
    "发送内容示例": "Example content to send",
    "收起完整目录 ↑": "Collapse full catalog ↑",
    "适用：信箱 / 隐藏终端的内容输出语法": "For: mailbox / hidden terminal content output expressions",
    "适用：桥接器输出语法": "For: bridge output expressions",
    "适用：条件激活输入框": "For: activation condition fields",
    "全部": "All",
    "章节": "Chapter",
    "读取": "Read",
    "输出": "Write",
    "函数": "Function",
    "小节": "Section",
    "模式": "Mode",
    "示例": "Example"
  };
  const local = (zh, en) => english ? en : zh;
  const t = text => english ? (translations[text] ?? text) : text;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const devices = window.AFN_DEVICE_CATALOG || {read: [], write: []};
  const syntax = window.AFN_SYNTAX_CATALOG || {functions: [], examples: [], rules: []};
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const icon = (name) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('icon');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    use.setAttribute('href', `#i-${name}`);
    svg.append(use);
    return svg;
  };
  const stored = (key, fallback) => {
    try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
  };
  let toastTimer;
  function toast(text) {
    const target = $('#toast');
    target.textContent = text;
    target.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => target.classList.remove('show'), 2400);
  }
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); toast(t('整段内容已复制。')); return; } catch {}
    }
    const field = element('textarea');
    field.value = text;
    field.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    field.remove();
    toast(copied ? t('整段内容已复制。') : t('复制不可用，请选中代码后复制。'));
  }
  function setCode(pre, text) {
    const raw = String(text);
    pre.dataset.raw = raw;
    pre.replaceChildren();
    const code = element('code');
    const stock = pre.closest('#stock-mailbox') && !raw.startsWith('[stock_mailbox]');
    const pattern = stock
      ? /(&&|\|\||[!,;|?=])|("(?:[^"\\]|\\.)*")|(\b\d+\b)|([#@][\w:./-]+|attr:[\w:.-]+|(?<=\|)[a-z]+|\b(?:true|false)\b)/g
      : /(\$\{[^}]*\})|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)/g;
    let end = 0;
    for (const match of raw.matchAll(pattern)) {
      code.append(document.createTextNode(raw.slice(end, match.index)));
      const key = stock && match[2] && raw[match.index + match[0].length] === ':';
      const token = key || match[4] ? 'token-function' : match[1] ? 'token-ref' : match[2] ? 'token-string' : 'token-number';
      code.append(element('span', token, match[0]));
      end = match.index + match[0].length;
    }
    code.append(document.createTextNode(raw.slice(end)));
    const button = element('button', 'copy-button');
    button.type = 'button';
    button.setAttribute('aria-label', t('复制整段代码'));
    button.append(icon('copy'), document.createTextNode(t('复制')));
    button.addEventListener('click', () => copyText(pre.dataset.raw));
    pre.append(code, button);
  }
  function codeBlock(text) { const pre = element('pre'); setCode(pre, text); return pre; }
  $$('pre').forEach(pre => setCode(pre, pre.textContent.trim()));

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const motionButton = $('#motion-toggle');
  let motionOff = reducedMotion.matches || stored('afn-wiki-motion', 'on') === 'off';
  function syncMotion() {
    document.documentElement.classList.toggle('motion-off', motionOff);
    motionButton.setAttribute('aria-pressed', String(!motionOff));
    motionButton.title = motionOff ? local('开启动画', 'Enable animation') : local('关闭动画', 'Disable animation');
    motionButton.replaceChildren(icon(motionOff ? 'motion' : 'pause'));
  }
  syncMotion();
  function setMotion(off) {
    motionOff = off;
    if (motionOff) {
      for (const {timer, finish} of signalDemos.values()) { clearTimeout(timer); finish(); }
    }
    syncMotion();
  }
  reducedMotion.addEventListener('change', () => setMotion(reducedMotion.matches || stored('afn-wiki-motion', 'on') === 'off'));
  motionButton.addEventListener('click', () => {
    setMotion(!motionOff);
    try { localStorage.setItem('afn-wiki-motion', motionOff ? 'off' : 'on'); } catch {}
  });


  const contentButton = $('#content-toggle');
  let contentExpanded = false;
  function syncContentButton() {
    const details = $$('#main details');
    contentExpanded = details.length > 0 && details.every(detail => detail.open);
    contentButton.setAttribute('aria-expanded', String(contentExpanded));
    contentButton.title = contentExpanded ? t('收起全部内容') : t('展开全部内容');
    contentButton.setAttribute('aria-label', contentButton.title);
  }
  contentButton.addEventListener('click', () => {
    const chapter = document.getElementById(activeChapter);
    const top = chapter?.getBoundingClientRect().top;
    contentExpanded = !contentExpanded;
    if (contentExpanded) { catalogExpanded = true; renderDevices(); }
    $$('#main details').forEach(detail => { detail.open = contentExpanded; });
    syncContentButton();
    if (chapter) {
      const box = chapter.getBoundingClientRect();
      const offset = Math.max(top, anchorOffset() - box.height + 40);
      scrollBy({top: box.top - offset, behavior:'instant'});
    }
    requestAnimationFrame(scrollUpdate);
  });
  let contentSyncScheduled = false;
  $('#main').addEventListener('toggle', event => {
    if (event.target.tagName !== 'DETAILS' || contentSyncScheduled) return;
    contentSyncScheduled = true;
    requestAnimationFrame(() => {
      contentSyncScheduled = false;
      syncContentButton();
      scrollUpdate();
    });
  }, true);
  const mobile = matchMedia('(max-width: 780px)');
  const sidebar = $('#sidebar'), menuButton = $('#menu-toggle');
  function closeMenu() { sidebar.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); sidebar.inert = mobile.matches; }
  function syncMenu() { if (!mobile.matches) { sidebar.inert = false; sidebar.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); } else closeMenu(); }
  mobile.addEventListener('change', syncMenu);
  syncMenu();
  menuButton.addEventListener('click', () => { const open = !sidebar.classList.contains('open'); sidebar.classList.toggle('open', open); sidebar.inert = !open; menuButton.setAttribute('aria-expanded', String(open)); if (open) requestAnimationFrame(keepActiveChapterVisible); });
  document.addEventListener('click', event => { if (mobile.matches && sidebar.classList.contains('open') && !sidebar.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && sidebar.classList.contains('open')) { closeMenu(); menuButton.focus(); } });

  // A signal takes one short trip. A later action always supersedes an earlier one.
  const signalDemos = new Map();
  function sendSignal(demo, active, delivered) {
    const pending = signalDemos.get(demo);
    if (pending) clearTimeout(pending.timer);
    demo.classList.toggle('transmitting', active);
    demo.classList.remove('in-transit');
    const finish = () => {
      signalDemos.delete(demo);
      demo.classList.remove('in-transit');
      demo.classList.toggle('received', active);
      delivered();
    };
    if (motionOff || !active) return finish();
    demo.classList.add('in-transit');
    signalDemos.set(demo, {finish, timer: setTimeout(finish, 400)});
  }
  function switchLabel(button, active, label) {
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', label);
    $('b', button).textContent = label;
  }
  const lamp = $('#demo-lamp');
  lamp.addEventListener('click', () => {
    const on = lamp.getAttribute('aria-pressed') !== 'true';
    switchLabel(lamp, on, on ? local('关闭发送端', 'Turn sender off') : local('开启发送端', 'Turn sender on'));
    sendSignal(lamp.closest('.signal-demo'), on, () => {
      $('#demo-status').textContent = on
        ? local('接收端已激活，红石灯亮起。', 'The receiver is active. The lamp is on.')
        : local('拉杆关闭，红石灯熄灭。', 'The lever and lamp are off.');
    });
  });
  const messageDemo = $('.mailbox-demo');
  const messageSend = $('#demo-message-send');
  const messageReset = $('#demo-message-reset');
  function setMessagePower(active) {
    switchLabel(messageSend, active, active ? local('关闭发信箱', 'Turn sender off') : local('开启发信箱', 'Turn sender on'));
    messageReset.disabled = !active && !messageDemo.classList.contains('delivered');
    sendSignal(messageDemo, active, () => {
      if (active) {
        messageDemo.classList.add('delivered');
        $('#demo-message-value').textContent = local('苹果已到货', 'Apples have arrived');
        $('#demo-message-status').textContent = local('B 收到「苹果已到货」。', 'B received “Apples have arrived”.');
      } else {
        $('#demo-message-status').textContent = messageDemo.classList.contains('delivered')
          ? local('强度归零，B 保留上次收到的消息。', 'Strength is zero. B keeps the last message.')
          : local('拨动拉杆，向 B 发送消息。', 'Flip the lever to send a message to B.');
      }
    });
  }
  messageSend.addEventListener('click', () => setMessagePower(messageSend.getAttribute('aria-pressed') !== 'true'));
  messageReset.addEventListener('click', () => {
    messageDemo.classList.remove('delivered');
    $('#demo-message-value').textContent = local('尚未收到消息', 'No message received yet');
    setMessagePower(false);
  });

  const stockButtons = $$('#stock-options button');
  function renderStock() {
    const mode = stockButtons.find(button => button.getAttribute('aria-pressed') === 'true').dataset.stock;
    const counts = [65, 32];
    $('#stock-result').value = mode === 'total'
      ? String(counts.reduce((sum, count) => sum + count, 0))
      : counts.map(count => mode === 'stacks' ? Math.ceil(count / 64) : count).join(',');
    const quantity = mode === 'stacks' ? 'groups' : mode;
    const items = local('铁锭,铜锭', 'iron_ingot,copper_ingot');
    const selection = { items: ['minecraft:iron_ingot', 'minecraft:copper_ingot'] };
    if (quantity !== 'count') selection.quantity = quantity;
    setCode($('#stock-short'), quantity === 'count' ? items : items + '|' + quantity);
    setCode($('#stock-json'), JSON.stringify(selection, null, 2));
  }
  stockButtons.forEach(button => button.addEventListener('click', () => {
    stockButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    renderStock();
  }));
  renderStock();

  // The display is a local example. Only authored strings reach these SVG templates.
  const display = $('#mode-display');
  const countBadge = value => element('output', 'mode-value', value);
  function screenButton(label, action) {
    const button = element('button', 'screen-button', label);
    button.type = 'button';
    button.addEventListener('click', () => action(button));
    return button;
  }
  function panelGroup(...items) {
    const group = element('div', 'screen-controls');
    group.append(...items);
    return group;
  }
  function ingot(type, amount, label) {
    const cell = element('span', 'stock-cell');
    cell.append(element('i', 'ingot ' + type), element('b', '', amount), element('small', '', label));
    return cell;
  }
  const ironName = local('铁锭', 'Iron'), copperName = local('铜锭', 'Copper');
  const modes = [
    ['text', local('文本', 'Text'),
      local('显示文本或数值。配置回复选项后，可以直接在屏幕上作答。', 'Display text or numbers. Add reply options to answer from the screen.'),
      () => {
        const value = countBadge(local('开启仓库照明？', 'Turn on the warehouse lights?'));
        const choice = (name, answer) => screenButton(name, button => {
          value.value = answer;
          for (const b of button.parentElement.children) b.setAttribute('aria-pressed', String(b === button));
        });
        display.append(value, panelGroup(choice(local('开启', 'On'), local('仓库灯已开启', 'Warehouse lights on')),
          choice(local('关闭', 'Off'), local('仓库灯已关闭', 'Warehouse lights off'))));
      }],
    ['switch', local('开关', 'Switches'),
      local('每个开关对应一个分量。可用布尔值、0/1 数组或布尔文本数组。', 'Each switch controls one component. Use a boolean, an array of 0 and 1, or an array of boolean strings.'),
      () => {
        const state = [1, 0, 1], value = countBadge(state.join(','));
        const buttons = local(['照明', '水泵', '传送带'], ['Lights', 'Pump', 'Belt']).map((label, i) => {
          const b = screenButton(label, () => {
            state[i] = 1 - state[i];
            b.setAttribute('aria-pressed', String(!!state[i]));
            value.value = state.join(',');
          });
          b.setAttribute('aria-pressed', String(!!state[i]));
          return b;
        });
        display.append(panelGroup(...buttons), value);
      }],
    ['bars', local('柱状图', 'Bars'),
      local('每列显示一个分量。可改为横向，指定名称、下限和上限。', 'Each bar shows one component. Set names and bounds or turn the chart sideways.'),
      () => {
        const chart = element('div', 'screen-bars');
        const names = local(['铁', '铜', '锌', '金'], ['Iron', 'Copper', 'Zinc', 'Gold']);
        [65, 38, 80, 24].forEach((n, i) => {
          const bar = element('div', 'screen-bar');
          bar.style.setProperty('--value', n + '%');
          bar.append(element('b', '', n), element('i'), element('span', '', names[i]));
          chart.append(bar);
        });
        display.append(chart);
      }],
    ['gauge', local('仪表盘', 'Gauge'),
      local('指针按上下限换算位置。拖动示例滑杆可检查 0～100 的刻度。', 'The needle follows the configured range. Move the sample slider to check the 0–100 scale.'),
      () => {
        const dial = element('div', 'screen-dial');
        dial.innerHTML = `<svg viewBox="0 0 216 124" aria-hidden="true">
          <path d="M20 104a88 88 0 0 1 176 0" stroke="#435d51" stroke-width="12" fill="none"/>
          <path d="M20 104a88 88 0 0 1 176 0" pathLength="100" stroke="currentColor" stroke-width="12" fill="none" class="dial-progress"/>
          ${Array.from({length:21}, (_,i) => `<path d="M108 32v${i%5 ? 4 : 10}" transform="rotate(${i*9-90} 108 104)" stroke="#e2ebc0" stroke-width="2"/>`).join('')}
          <path d="M104 103l4-66 4 66Z" fill="#ffcb75" class="dial-needle"/>
          <circle cx="108" cy="104" r="7" fill="#ffcb75"/>
          <text x="20" y="122">0</text><text x="196" y="122">100</text></svg>`;
        const value = countBadge();
        const slider = element('input', 'dial-control');
        slider.type = 'range';
        slider.min = '0'; slider.max = '100'; slider.value = '68';
        slider.setAttribute('aria-label', local('仪表读数', 'Gauge value'));
        const update = () => {
          value.value = slider.value + '%';
          $('.dial-needle', dial).style.transform = `rotate(${Number(slider.value) * 1.8 - 90}deg)`;
          $('.dial-progress', dial).setAttribute('stroke-dasharray', slider.value + ' 100');
        };
        display.append(dial, value, slider);
        slider.addEventListener('input', update);
        update();
      }],

    ['map', local('地图', 'Map'),
      local('点选标记会把信道值替换为单个世界坐标。游戏中可滚轮缩放、中键拖动。', 'Selecting a marker replaces the channel value with one world coordinate. In game, scroll to zoom and middle-drag to pan.'),
      () => {
        const map = element('div', 'screen-map'), value = countBadge();
        map.innerHTML = '<svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true"><path d="M-5 85 60 48 118 60 204 12 305 32v85H-5Z" fill="#486546"/><path d="M120 -7 175 43 144 71 194 120" stroke="#57928f" stroke-width="15" fill="none"/><path d="m63 34 171 42" stroke="#ffe6a6" stroke-width="2" stroke-dasharray="5 4"/></svg>';
        const locations = [[local('仓库', 'Depot'), '0,64,0'], [local('车站', 'Station'), '32,64,16']];
        const markers = locations.map(([name,coords]) => screenButton(name, button => {
          value.value = coords;
          markers.forEach(marker => marker.setAttribute('aria-pressed', String(marker === button)));
        }));
        map.append(...markers);
        display.append(map, value);
        markers[0].click();
      }],
    ['logistics', local('物流', 'Logistics'),
      local('物资组由屏幕配置决定。选中一组再发送，物流收信箱会按清单下单。', 'The screen uses configured item groups. Select a group and send its list to a logistics receiving mailbox.'),
      () => {
        const value = countBadge();
        const orders = local([['餐厅','苹果 × 16 · 面包 × 8'],['工坊','铁锭 × 32 · 铜锭 × 4']], [['Canteen','16 apples · 8 bread'],['Workshop','32 iron · 4 copper']]);
        const buttons = orders.map(([label,items]) => screenButton(label, button => {
          buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
          value.value = items;
          send.disabled = false;
          send.textContent = local('发送', 'Send');
        }));
        const send = screenButton(local('发送', 'Send'), button => {
          button.textContent = local('已发送', 'Sent');
          button.disabled = true;
        });
        display.append(panelGroup(...buttons), value, send);
        buttons[0].click();
      }],
    ['stock', local('存量', 'Stock'),
      local('读取存量 JSON 或 Map，在物品图标右下角标数量。', 'Display stock JSON or Map values with counts in the lower right of each item.'),
      () => display.append(panelGroup(ingot('iron',65,ironName), ingot('copper',3,copperName), ingot('gold',24,local('金锭','Gold'))))],
    ['chat', local('对话', 'Chat'),
      local('和寻呼机共用消息格式，可显示最新消息或保留可滚动的历史。', 'Use the pager format for a single message or scrollable chat history.'),
      () => {
        const log = element('div', 'screen-log');
        log.setAttribute('role', 'log');
        const add = (name,message) => {
          const line = element('div');
          line.append(element('b','',name),element('span','',message));
          log.append(line);
          log.scrollTop = log.scrollHeight;
        };
        add(local('仓库', 'Depot'),local('铜锭已到货。','The copper has arrived.'));
        const reply = screenButton(local('收到', 'Got it'), b => {
          add(local('车站','Station'), b.textContent);
          b.disabled = true;
        });
        const clear = screenButton(local('清空','Clear'), () => { log.replaceChildren(); reply.disabled = false; });
        display.append(log, panelGroup(reply, clear));
      }]
  ];

  function selectMode(index) {
    $$('#mode-tabs button').forEach((button, i) => {
      button.classList.toggle('active', i === index);
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
    const [key, , description, render] = modes[index];
    $('#mode-description').setAttribute('aria-labelledby', `mode-${index}`);
    display.dataset.mode = key;
    display.replaceChildren();
    render();
    $('#mode-caption').textContent = description;
  }
  modes.forEach(([key, name], index) => {
    const button = element('button', '', name);
    button.type = 'button';
    button.id = `mode-${index}`;
    button.dataset.mode = key;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', 'mode-description');
    button.addEventListener('click', () => selectMode(index));
    $('#mode-tabs').append(button);
  });
  selectMode(0);
  function tabKeys(bar) {
    bar.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const tabs = $$('[role="tab"]', bar);
      const current = tabs.indexOf(document.activeElement);
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
        : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[index].focus();
      tabs[index].click();
    });
  }
  tabKeys($('#mode-tabs'));
  tabKeys($('#io-tabs'));


  let direction = 'read', group = '全部', catalogExpanded = false;
  const catalog = $('#device-catalog'), deviceSearch = $('#device-search');
  function renderGroups() {
    const groups = ['全部', ...new Set(devices[direction].map(item => item.group))];
    if (!groups.includes(group)) group = '全部';
    $('#device-groups').replaceChildren(...groups.map(name => {
      const button = element('button', name === group ? 'active' : '', t(name));
      button.type = 'button'; button.setAttribute('aria-pressed', String(name === group));
      button.addEventListener('click', () => { group = name; renderGroups(); renderDevices(); });
      return button;
    }));
  }
  function normalized(value) { return String(value).normalize('NFKC').toLowerCase(); }
  function matches(value, query) { return normalized(query).split(/\s+/).filter(Boolean).every(term => normalized(value).includes(term)); }
  function deviceText(item) {
    const sections = (item.sections || []).flatMap(section => [section.heading, ...(section.paragraphs || []), section.code, ...(section.after || [])]);
    return [item.name, item.group, item.mod, item.description, item.fields, item.example, ...sections].filter(Boolean).join(' ');
  }
  const genericHeadings = new Set(['读数说明', '内容说明', '用法', '字段说明', '示例',
    'Readout reference', 'Readings', 'Usage', 'Field reference', 'Content', 'Example']);
  function renderDevices() {
    const query = deviceSearch.value.trim();
    const found = devices[direction].map((item, index) => ({item, index})).filter(({item}) => (group === '全部' || item.group === group) && matches(deviceText(item), query));
    const filtered = !!query || group !== '全部';
    const shown = catalogExpanded || filtered ? found : found.slice(0, 8);
    catalog.replaceChildren(...shown.map(({item, index}) => {
      const card = element('details', 'device-card');
      card.id = `device-${direction}-${index}`;
      card.open = contentExpanded;
      const summary = element('summary');
      const heading = element('span');
      heading.append(element('b', '', item.name), element('small', '', item.mod ? `${item.group} · ${item.mod}` : item.group));
      summary.append(element('span', 'device-index', String(index + 1).padStart(2, '0')), heading);
      const body = element('div', 'device-body');
      const repeated = item.sections?.some(section =>
        (section.paragraphs || []).some(text => text.includes(item.description)));
      if (!repeated) body.append(element('p', '', item.description));
      if (item.fields) body.append(element('p', 'fields', `${english ? 'Fields: ' : '字段：'}${item.fields}`));
      if (item.sections?.length) {
        item.sections.forEach(section => {
          const content = element('section', 'device-section');
          if (section.heading && !genericHeadings.has(section.heading)) {
            content.append(element('h4', '', section.heading));
          }
          (section.paragraphs || []).forEach(text => content.append(element('p', '', text)));
          if (section.code) content.append(codeBlock(section.code));
          (section.after || []).forEach(text => content.append(element('p', '', text)));
          body.append(content);
        });
      } else body.append(element('span', 'field-label', direction === 'read' ? t('读取结果示例') : t('发送内容示例')), codeBlock(item.example));
      card.append(summary, body); return card;
    }));
    $('#device-count').textContent = english ? `Showing ${shown.length} of ${found.length}` : `显示 ${shown.length} / ${found.length} 项`;
    $('#device-empty').hidden = !!found.length;
    $('#catalog-expand').hidden = filtered || found.length <= 8;
    $('#catalog-expand').textContent = catalogExpanded ? t('收起完整目录 ↑') : (english ? `Expand full catalog (${found.length}) ↓` : `展开完整目录（${found.length} 条） ↓`);
  }
  function setDirection(value, expand = false) {
    direction = value; group = '全部'; catalogExpanded = contentExpanded || expand;
    $$('#io-tabs button').forEach(button => { const active = button.dataset.io === value; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; });
    renderGroups(); renderDevices();
  }
  $$('#io-tabs button').forEach(button => button.addEventListener('click', () => setDirection(button.dataset.io)));
  deviceSearch.addEventListener('input', renderDevices);
  $('#catalog-expand').addEventListener('click', () => { catalogExpanded = !catalogExpanded; renderDevices(); if (!catalogExpanded) $('#data-io').scrollIntoView(); });
  setDirection('read');

  syntax.examples.forEach((example, index) => {
    const button = element('button', '', example.title);
    button.type = 'button'; button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => selectExample(index));
    $('#syntax-examples').append(button);
  });
  function selectExample(index) {
    const example = syntax.examples[index];
    if (!example) return;
    $$('#syntax-examples button').forEach((button, i) => { button.classList.toggle('active', i === index); button.setAttribute('aria-pressed', String(i === index)); });
    setCode($('#example-source'), example.source + (example.strength !== undefined ? `\n${english ? 'Received strength: ' : '接收强度：'}${example.strength}` : ''));
    setCode($('#example-template'), example.template);
    $('#example-result').textContent = example.result;
    $('#example-description').textContent = example.description;
    $('#example-context').textContent = {single: t('适用：信箱 / 隐藏终端的内容输出语法'), bridge: t('适用：桥接器输出语法'), condition: t('适用：条件激活输入框')}[example.context];
    $('#example-result').classList.remove('fresh-output');
    requestAnimationFrame(() => $('#example-result').classList.add('fresh-output'));
  }
  selectExample(0);
  function functionText(item) {
    return [item.name, item.category, item.signature, item.description, item.example, item.input, item.output,
      ...(item.parameters || []).flatMap(parameter => [parameter.name, parameter.description])].join(' ');
  }
  function renderFunctions() {
    const query = $('#function-search').value;
    const found = syntax.functions.filter(item => matches(functionText(item), query));
    $('#function-catalog').replaceChildren(...found.map(item => {
      const card = element('details', 'function-card'); card.id = `function-${item.name}`;
      card.open = contentExpanded;
      const summary = element('summary'); summary.append(element('code', '', item.name), element('small', '', item.category));
      const body = element('div', 'function-body');
      body.append(element('p', 'fields', item.signature), element('p', '', item.description));
      if (item.parameters?.length) {
        const wrap = element('div', 'table-wrap');
        const table = element('table');
        const head = element('thead'), row = element('tr');
        row.append(element('th', '', english ? 'Parameter' : '参数'),
          element('th', '', english ? 'Meaning and accepted values' : '含义与取值'));
        head.append(row);
        const rows = element('tbody');
        item.parameters.forEach(parameter => {
          const row = element('tr'), name = element('td');
          name.append(element('code', '', parameter.name));
          row.append(name, element('td', '', parameter.description));
          rows.append(row);
        });
        table.append(head, rows); wrap.append(table); body.append(wrap);
      }
      if (item.input !== undefined || item.output !== undefined) {
        const io = element('div', 'function-io');
        if (item.input !== undefined) io.append(element('p', '', `${english ? 'Input: ' : '输入：'}${item.input}`));
        if (item.output !== undefined) io.append(element('p', '', `${english ? 'Output: ' : '输出：'}${item.output}`));
        body.append(io);
      }
      body.append(codeBlock(item.example));
      card.append(summary, body); return card;
    }));
    $('#function-empty').hidden = !!found.length;
  }
  $('#function-search').addEventListener('input', renderFunctions);
  renderFunctions();
  syntax.rules.forEach(rule => { const item = element('article', 'syntax-rule'); item.append(element('h4', '', rule.title), element('p', '', rule.description)); $('#syntax-rules').append(item); });
  if (syntax.limits) {
    const limits = syntax.limits;
    const item = element('div', 'syntax-limits', english ? `${limits.description} Default input / output limits: ${limits.sourceCodePoints} code points and ${limits.sourceUtf8Bytes} UTF-8 bytes; function arguments / nesting: ${limits.functionArguments} / ${limits.functionDepth}; array length: ${limits.arrayLength}.` : `${limits.description} 输入 / 输出默认最多 ${limits.sourceCodePoints} 码点、${limits.sourceUtf8Bytes} UTF-8 字节；函数参数 / 嵌套默认 ${limits.functionArguments} / ${limits.functionDepth}，数组最多 ${limits.arrayLength} 项。`);
    $('#syntax-rules').append(item);
  }

  const searchEntries = [];
  const plain = value => String(value || '').replace(/\s+/g, ' ').trim();
  function addEntry(kind, title, target, text, keywords = '', extras = {}) {
    title = plain(title);
    text = plain(text);
    const key = normalized(title);
    searchEntries.push({kind, title, text, target, key, haystack: normalized(`${title} ${keywords} ${text}`), ...extras});
  }

  // Browsers treat each file:// document as an opaque origin. A local JSON link
  // can open in the current tab instead of downloading. Keep the offline example self-contained.
  const dispatchFile = $('#channel-data a[download]');
  if (dispatchFile && location.protocol === 'file:') {
    const flow = {
      format: 'afn.flow/2', name: local('派车出队', 'Dispatch'), enabled: true, gate: 'always', control: '', interval: 1,
      nodes: [
        {id: 'n1', kind: 'watch', x: 0, y: 24, fold: false,
          values: {from: local('派车', 'Dispatch'), mode: 'change'}, next: ['n2']},
        {id: 'n2', kind: 'data_pop', x: 214, y: 0, fold: false,
          values: {data: local('派车队列', 'Queue'), to: local('当前站点', 'Stop')}, next: [null, null]}
      ]
    };
    dispatchFile.download = dispatchFile.getAttribute('href').split('/').pop();
    dispatchFile.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(flow, null, 2) + '\n');
  }

  // The stack is in retrieval order, as in the module. Reading the head never consumes it.
  const demo = $('.data-demo');
  if (demo) {
    const at = selector => $(selector, demo);
    const input = at('input[type="text"]'), reject = at('[data-refuse]'), order = at('[data-order]');
    let stack, last, lifo;
    function paint(result = '', failed = false) {
      order.textContent = lifo ? local('后进先出', 'LIFO') : local('先进先出', 'FIFO');
      at('[data-queue-count]').textContent = stack.length + ' / 16';
      const records = stack.map((value, i) => {
        const row = document.createElement('li');
        row.textContent = '[' + i + '] ' + value;
        return row;
      });
      at('[data-stops]').replaceChildren(...records);
      if (!stack.length) at('[data-stops]').textContent = local('队列为空', 'Empty queue');
      at('[data-current]').textContent = last || '—';
      at('[data-next]').textContent = stack[0] || local('无', 'None');
      at('[data-branch]').textContent = result;
      at('[data-branch]').classList.toggle('refused', failed);
    }
    function reset() {
      stack = [local('东港', 'Harbor'), local('南站', 'South')];
      last = '';
      lifo = false;
      input.value = local('北门', 'North');
      reject.checked = false;
      paint();
    }
    function push() {
      const value = input.value.trim();
      if (!value) return input.focus();
      if (stack.length >= 16) return paint(local('入栈失败，队列已满', 'Push failed. Queue full.'), true);
      if (lifo) stack.unshift(value);
      else stack.push(value);
      paint(local('入栈成功', 'Pushed'));
    }
    order.addEventListener('click', () => {
      lifo = !lifo;
      stack.reverse();
      paint();
    });
    at('[data-push]').addEventListener('click', push);
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.isComposing) push();
    });
    at('[data-pop]').addEventListener('click', () => {
      if (!stack.length) return paint(local('出栈失败，队列为空', 'Pop failed. Queue empty.'), true);
      if (reject.checked) return paint(local('目标拒收，记录保留', 'Rejected. Record kept.'), true);
      last = stack.shift();
      paint(local('出栈成功', 'Delivered'));
    });
    at('[data-reset]').addEventListener('click', reset);
    demo.hidden = false;
    reset();
  }

  $$('.chapter').forEach(chapter => {
    const name = chapter.id === 'welcome' && english ? 'Advanced Frequency Network' : $('h1,h2', chapter).textContent;
    const parts = [];
    let part = {kind: '章节', name, target: chapter.id, body: []};
    parts.push(part);
    const selector = 'h3,h4,h5,h6,summary,p,li,tr,aside.note,pre,figcaption,.key-guide,.syntax-basics>div';
    for (const node of $$(selector, chapter)) {
      if (node.closest('.device-catalog,.function-catalog,.mode-display,.toolbox-grid,.signal-demo,.mailbox-demo,.data-demo')) continue;
      if (node.matches('.lua-part>summary, .lua-call>summary')) continue;
      if (node.matches('h3,h4,h5,h6,summary')) {
        const target = node.matches('summary') ? node.parentElement : node;
        if (!target.id) target.id = `guide-${chapter.id}-${parts.length}`;
        const heading = node.matches('summary') ? node.firstElementChild.textContent : node.textContent;
        part = {kind: node.closest('#cc-body') ? 'Lua' : '小节', name: heading, target: target.id, body: []};
        parts.push(part);
      } else {
        const text = node.dataset.raw ?? (node.matches('tr')
          ? [...node.cells].map(cell => cell.textContent).join(' · ') : node.textContent);
        if (plain(text)) part.body.push(text);
      }
    }
    parts.forEach((item, i) => {
      const body = item.body.join(' ') || (i === 0 ? parts.slice(1, 5).map(p => p.name).join(' · ') : '');
      addEntry(item.kind, item.name, item.target, body, i === 0 ? chapter.dataset.title || '' : name, {chapter: name});
    });
  });
  for (const type of ['read', 'write']) devices[type].forEach((item, index) => {
    addEntry(type === 'read' ? '读取' : '输出', item.name, item.anchor || `device-${type}-${index}`,
      deviceText(item), item.anchor || '', {deviceType: type});
  });
  syntax.functions.forEach(item => addEntry('函数', item.name, `function-${item.name}`, functionText(item), '', {fn: true}));
  modes.forEach(([key, name, description]) => addEntry('模式', local('桥接器 · ', 'Bridge · ') + name, 'bridge-' + key, description));
  syntax.examples.forEach((example, index) => addEntry('示例', example.title, 'syntax-example-' + index,
    [example.description, example.source, example.template, example.result].join(' ')));
  const dialog = $('#search-dialog'), searchInput = $('#global-search');
  function snippet(item, terms) {
    const body = normalized(item.text);
    const pos = terms.map(term => body.indexOf(term)).filter(n => n >= 0);
    const start = pos.length ? Math.max(0, Math.min(...pos) - 16) : 0;
    const text = (start ? '…' : '') + item.text.slice(start, start + (english ? 132 : 78));
    return item.kind === '小节' ? item.chapter + ' · ' + text : text;
  }
  function searchResults() {
    const query = normalized(searchInput.value.trim());
    const terms = query.split(/\s+/).filter(Boolean);
    const score = item => (item.key === query || item.key.startsWith(query + '(') ? 100 : item.key.startsWith(query) ? 65 : item.key.includes(query) ? 45 : 0)
      + terms.filter(t => item.key.includes(t)).length * 15 + (item.kind === '章节' ? 4 : 0);
    const found = query
      ? searchEntries.filter(item => terms.every(term => item.haystack.includes(term))).sort((a, b) => score(b) - score(a))
      : searchEntries.filter(item => item.kind === '章节' && item.target !== 'welcome');
    const list = $('#search-results');
    list.replaceChildren(...found.slice(0, 36).map(item => {
      const link = element('a', 'search-result');
      link.href = `#${item.target}`;
      const body = element('span', 'search-result-text');
      body.append(element('b', '', item.title), element('small', '', snippet(item, terms)));
      link.append(element('span', 'tag', t(item.kind)), body);
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.close();
        revealEntry(item);
      });
      return link;
    }));
    list.scrollTop = 0;
    if (!found.length) list.append(element('p', 'empty-state', local('没有匹配的章节、设备或函数。', 'No matching section, device or function.')));
  }


  function openSearch() { searchResults(); dialog.showModal(); searchInput.focus(); searchInput.select(); }
  $('#open-search').addEventListener('click', openSearch);
  $('#close-search').addEventListener('click', () => dialog.close());
  searchInput.addEventListener('input', searchResults);
  dialog.addEventListener('click', event => { const rect = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    const results = $$('.search-result', dialog);
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!results.length) return;
      event.preventDefault();
      const index = results.indexOf(document.activeElement);
      const next = event.key === 'ArrowDown' ? index + 1 : (index < 0 ? results.length : index) - 1;
      results[(next + results.length) % results.length].focus();
    } else if (event.key === 'Enter' && document.activeElement === searchInput && results.length) { event.preventDefault(); results[0].click(); }
  });
  document.addEventListener('keydown', event => {
    if ((event.key === '/' && !event.ctrlKey && !event.metaKey) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
      const typing = event.target.closest('input,textarea,[contenteditable=true]');
      if (typing && event.key === '/') return;
      event.preventDefault(); if (!dialog.open) openSearch();
    }
  });
  function revealEntry(item) {
    if (item.fn && $('#function-search').value) {
      $('#function-search').value = '';
      renderFunctions();
    }
    navigateTo(item.target, true);
  }
  const deviceAliases = Object.fromEntries(['read', 'write'].flatMap(type => devices[type].flatMap((item, index) =>
    item.anchor ? [[item.anchor, `device-${type}-${index}`]] : [])));
  const aliases = {
    ...deviceAliases,
    'afn-overview': 'welcome', 'frequency-system': 'frequency', screens: 'bridge', 'hidden-terminals': 'hidden',
    'mailbox-activation': 'automation', 'blueprint-editor': 'blueprints', 'channel-pager': 'pager', 'maps-messages': 'map-terminal',
    compatibility: 'compatibility-mods', 'screen-api': 'fn-screen', start: 'quickstart', quick: 'computer', syntax: 'output-syntax',
    concepts: 'frequency', access: 'lua-section-5', 'raw-api': 'lua-section-10', errors: 'lua-section-12', events: 'lua-section-9', troubleshoot: 'faq',
    'screen-state': 'fn-screen', 'screen-config': 'fn-screen-config', 'channel-display': 'fn-channel-display',
    'channel-display-config': 'fn-channel-display-config', 'fn-set-display': 'fn-channel-display-config',
    'fn-display': 'fn-channel-display', 'fn-set-screen': 'fn-screen-config'
  };
  function anchorOffset() { return Math.ceil($('.topbar').getBoundingClientRect().height) + 18; }
  function syncAnchorOffset() { document.documentElement.style.setProperty('--anchor-offset', `${anchorOffset()}px`); }
  function navigateTo(id, fromSearch = false) {
    const hash = `#${id}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
    revealHash(fromSearch);
  }
  let navigationFrame;
  function revealHash(fromSearch = false) {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if (Object.hasOwn(aliases, id)) id = aliases[id];
    const modeIndex = modes.findIndex(([key]) => 'bridge-' + key === id);
    if (modeIndex !== -1) { selectMode(modeIndex); id = 'mode-tabs'; }
    const example = id.match(/^syntax-example-(\d+)$/);
    if (example && syntax.examples[example[1]]) { selectExample(Number(example[1])); id = 'syntax-examples'; }
    const deviceMatch = id.match(/^device-(read|write)-(\d+)$/);
    if (deviceMatch && devices[deviceMatch[1]][deviceMatch[2]] &&
        (fromSearch || !document.getElementById(id))) {
      deviceSearch.value = '';
      setDirection(deviceMatch[1], Number(deviceMatch[2]) >= 8);
    }
    if (id.startsWith('function-') && !document.getElementById(id)) {
      $('#function-search').value = '';
      renderFunctions();
    }
    const target = document.getElementById(id) || document.getElementById(`fn-${id}`);
    if (!target) return;
    for (let ancestor = target; ancestor; ancestor = ancestor.parentElement) {
      if (ancestor.tagName === 'DETAILS') ancestor.open = true;
    }
    if (mobile.matches) closeMenu();
    cancelAnimationFrame(navigationFrame);
    navigationFrame = requestAnimationFrame(() => {
      syncAnchorOffset();
      const focus = target.closest('summary') || (target.matches('details') ? $('summary', target)
        : target.matches('.chapter') ? $('h1,h2', target)
        : target.matches('a:empty') ? target.parentElement.nextElementSibling || target : target);
      if (focus) {
        if (!focus.hasAttribute('tabindex') && !focus.matches('summary,button,a[href],input')) focus.tabIndex = -1;
        focus.focus({preventScroll: true});
        if (!motionOff && !target.matches('.chapter') && !focus.matches('nav')) {
          focus.animate([{backgroundColor:'#edb94e60'}, {backgroundColor:'transparent'}], {duration: 680});
        }
      }
      const anchor = target.closest('summary') || target;
      scrollTo({top: Math.max(0, scrollY + anchor.getBoundingClientRect().top - anchorOffset()), behavior: 'instant'});
      scrollUpdate();
    });
  }
  addEventListener('hashchange', () => revealHash());
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const language = event.target.closest('a[hreflang]');
    if (language) {
      // The two standalone Lua manuals use translated heading IDs. Function aliases are shared.
      const target = document.getElementById(location.hash.slice(1));
      let hash = location.hash || (activeChapter === 'welcome' ? '' : '#' + activeChapter);
      if (target && target.closest('.chapter')?.id !== activeChapter) {
        hash = '#' + activeChapter;
      } else if (target?.closest('#cc-body') && !target.id.startsWith('fn-')) {
        hash = '#' + (target.closest('.lua-call, .lua-part')?.id || 'cc-reference');
      }
      language.hash = hash;
      return;
    }
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    navigateTo(link.hash.slice(1));
  });


  const chapters = $$('.chapter'), navLinks = $$('.sidebar nav a');
  let activeChapter;
  let scrollScheduled = false;
  function keepActiveChapterVisible() {
    if (mobile.matches && !sidebar.classList.contains('open')) return;
    const link = $('.sidebar nav a.active');
    if (!link) return;
    const bounds = sidebar.getBoundingClientRect(), item = link.getBoundingClientRect();
    const top = bounds.top + 12, bottom = bounds.bottom - 12;
    if (item.top < top) sidebar.scrollTop -= top - item.top;
    else if (item.bottom > bottom) sidebar.scrollTop += item.bottom - bottom;
  }
  function scrollUpdate() {
    scrollScheduled = false;
    const height = document.documentElement.scrollHeight - innerHeight;
    $('#reading-progress').style.width = `${height > 0 ? Math.min(100, scrollY / height * 100) : 0}%`;
    let active = 'welcome';
    const threshold = anchorOffset() + 2;
    for (const chapter of chapters) { if (chapter.getBoundingClientRect().top <= threshold) active = chapter.id; else break; }
    if (height > 0 && scrollY >= height - 2) active = chapters.at(-1).id;
    if (active === activeChapter) return;
    navLinks.forEach(link => { const selected = link.hash === `#${active}`; link.classList.toggle('active', selected); if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    activeChapter = active;
    keepActiveChapterVisible();
  }
  addEventListener('scroll', () => { if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(scrollUpdate); } }, {passive: true});
  addEventListener('resize', () => { syncAnchorOffset(); scrollUpdate(); keepActiveChapterVisible(); });
  syncContentButton();
  syncAnchorOffset();
  scrollUpdate();
  if (location.hash) revealHash();
})();
