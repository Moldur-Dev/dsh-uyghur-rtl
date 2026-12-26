window.__ModuleLoader__.load({
  id: 'dsh-uyghur-rtl',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'uyghurRtl'
    const STORAGE_KEY = 'dsh.uyghur-rtl.direction'

    const zh = {
      'direction.aria': '从右到左模式',
      'direction.current.rtl': '当前：从右到左（RTL）。点击切换到从左到右（LTR）。',
      'direction.current.ltr': '当前：从左到右（LTR）。点击切换到从右到左（RTL）。',
      'settings.title': '文字方向',
      'settings.description': '选择对话内容和输入框内文字的方向；输入框下方的控制条保持从左到右。',
      'settings.ltr': '从左到右（LTR）',
      'settings.rtl': '从右到左（RTL）',
    }
    const en = {
      'direction.aria': 'Right-to-left mode',
      'direction.current.rtl': 'Current: right to left (RTL). Click to switch to left to right (LTR).',
      'direction.current.ltr': 'Current: left to right (LTR). Click to switch to right to left (RTL).',
      'settings.title': 'Text direction',
      'settings.description': 'Choose the text direction for conversation content and the composer text; the composer control row stays left to right.',
      'settings.ltr': 'Left to right (LTR)',
      'settings.rtl': 'Right to left (RTL)',
    }
    const ug = {
      'direction.aria': 'ئوڭدىن سولغا يۆنىلىش',
      'direction.current.rtl': 'ھازىر: ئوڭدىن سولغا (RTL). سولدىن ئوڭغا (LTR) ئالماشتۇرۇش ئۈچۈن چېكىڭ.',
      'direction.current.ltr': 'ھازىر: سولدىن ئوڭغا (LTR). ئوڭدىن سولغا (RTL) ئالماشتۇرۇش ئۈچۈن چېكىڭ.',
      'settings.title': 'تېكىست يۆنىلىشى',
      'settings.description': 'سۆھبەت ۋە كىرگۈزۈش رامكىسى تېكىستىنىڭ يۆنىلىشىنى تاللاڭ؛ كىرگۈزۈش رامكىسىنىڭ كونترول قۇرى سولدىن ئوڭغا تۇرىدۇ.',
      'settings.ltr': 'سولدىن ئوڭغا (LTR)',
      'settings.rtl': 'ئوڭدىن سولغا (RTL)',
    }

    const CSS = `
@font-face {
  font-family: 'UKIJ CJK';
  src: local('UKIJ CJK'), local('UKIJCJK'), local('UKIJ CJK Regular'),
       url('/uyghur-rtl/font/UKIJCJK.ttf') format('truetype'),
       url('uyghur-rtl/font/UKIJCJK.ttf') format('truetype');
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}

:root {
  --dsh-uyghur-font: 'UKIJ CJK', 'UKIJ Tuz Basma', 'UKIJ Tuz Tom', 'UKIJ Ekran', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans Arabic', sans-serif;
}

.dsh-uyghur-dir-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 28px;
  padding: 0 8px;
  margin: 0;
  border: 0.5px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: pointer;
  direction: ltr;
}

.dsh-uyghur-dir-toggle:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-uyghur-dir-toggle[data-uyghur-direction='rtl'] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l2);
}

.dsh-uyghur-dir-toggle:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
  outline-offset: 2px;
}

.dsh-uyghur-dir-toggle svg {
  flex: none;
}

/* Settings row: follows the General section row rhythm. */
.dsh-uyghur-settings-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}

.dsh-uyghur-settings-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-right: 48px;
}

.dsh-uyghur-settings-title {
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}

.dsh-uyghur-settings-desc {
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

.dsh-uyghur-segmented {
  display: inline-flex;
  flex: none;
  gap: 2px;
  padding: 2px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
  direction: ltr;
}

.dsh-uyghur-segmented button {
  height: 28px;
  min-width: 48px;
  padding: 0 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 20px;
  cursor: pointer;
}

.dsh-uyghur-segmented button:hover {
  color: var(--dsw-alias-label-primary);
}

.dsh-uyghur-segmented button[aria-pressed='true'] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 0 0 0.5px var(--dsw-alias-border-l2);
}

.dsh-uyghur-segmented button:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
  outline-offset: 2px;
}

@media (max-width: 767px) {
  .dsh-uyghur-settings-row {
    flex-wrap: wrap;
  }

  .dsh-uyghur-settings-text {
    padding-right: 0;
  }
}

/* UKIJ CJK typography for conversation content. Code, tool code blocks, and
   formulas keep their own monospace/math faces and left-to-right layout. */
[data-chat-flow] :not(pre):not(pre *):not(code):not(code *):not(kbd):not(samp):not(.md-code-block):not(.md-code-block *):not(.katex):not(.katex *):not([data-terminal]):not([data-terminal] *):not([data-diff]):not([data-diff] *):not([data-read]):not([data-read] *) {
  font-family: var(--dsh-uyghur-font) !important;
}

[data-composer-card] [data-composer-input],
[data-composer-card] [data-composer-placeholder] {
  font-family: var(--dsh-uyghur-font) !important;
}

/* RTL conversation content. The direction is applied to the two content
   surfaces only — the Assistant answer body and the user message bubble — so
   every row keeps its host layout: a user bubble stays right-aligned in its
   row, the action rows and the flow column keep their geometry, and only the
   text inside them reads right to left. */
html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) {
  direction: rtl;
}

/* Reasoning / thinking rows stay in their host LTR presentation when RTL is on. */
html[data-uyghur-direction='rtl'] [data-chat-flow] [data-variant='think'] {
  direction: ltr;
  unicode-bidi: isolate;
}

/* Code-like content and formulas remain LTR inside those surfaces. */
html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) :is(pre, code, kbd, samp, .md-code-block, [data-terminal], [data-diff], [data-read], .katex) {
  direction: ltr;
  unicode-bidi: isolate;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) blockquote {
  border-left: 0;
  border-right: 2px solid var(--dsw-alias-label-caption);
  padding-left: 0;
  padding-right: 14px;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) [data-markdown-variant='compact'] blockquote {
  padding-right: 8px;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) :is(ul, ol) {
  padding-left: 0;
  padding-right: 18px;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) :is(ul, ol) ol {
  padding-right: 0;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) input[type='checkbox'] {
  margin-left: 8px;
  margin-right: 0;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) a > svg {
  margin-right: 0;
  margin-left: 5px;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) .md-table-wide {
  margin-left: 0;
  margin-right: calc(-1 * var(--dsh-table-lead));
  padding-left: 0;
  padding-right: var(--dsh-table-lead);
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) table th:first-child,
html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) table td:first-child {
  padding-left: 16px;
  padding-right: 0;
}

html[data-uyghur-direction='rtl'] [data-chat-flow] :is([data-chat-flow-kind='assistant-step']:not([data-chat-group-part='reasoning']), [data-message-bubble]) table td:last-child {
  padding-right: 16px;
  padding-left: 0;
}

/* RTL composer content only: the editable surface and its placeholder mirror.
   The composer card's control row — attach, plan, permission, model, send,
   and this plugin's own toggle — keeps the host's LTR layout, because the
   direction is set on the editable element alone and never on the card, its
   scrollport, or any toolbar ancestor. */
html[data-uyghur-direction='rtl'] [data-composer-card] [data-composer-input] {
  direction: rtl;
  text-align: right;
  padding: 4px 14px 0 8px;
}

html[data-uyghur-direction='rtl'] [data-composer-card] [data-composer-input] p,
html[data-uyghur-direction='rtl'] [data-composer-card] [data-composer-input] [dir] {
  direction: rtl !important;
  text-align: right;
}

html[data-uyghur-direction='rtl'] [data-composer-card] [data-composer-placeholder] {
  inset: 4px 14px auto 8px;
  text-align: right;
}
`

    const listeners = new Set()

    function readDirection() {
      try {
        return window.localStorage.getItem(STORAGE_KEY) === 'rtl' ? 'rtl' : 'ltr'
      } catch {
        return 'ltr'
      }
    }

    let direction = readDirection()

    function emit() {
      for (const listener of Array.from(listeners)) listener()
    }

    function subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    }

    function setDirection(next) {
      if (next !== 'rtl' && next !== 'ltr') return
      if (next === direction) return
      direction = next
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // A blocked storage area still lets the current page keep its choice.
      }
      emit()
    }

    function useDirection() {
      if (typeof React.useSyncExternalStore === 'function') {
        return React.useSyncExternalStore(subscribe, () => direction, () => direction)
      }
      const [value, setValue] = React.useState(direction)
      React.useEffect(() => subscribe(() => { setValue(direction) }), [])
      return value
    }

    function translator(props) {
      return typeof props.t === 'function' ? props.t : null
    }

    function DirectionToggle(props) {
      const dir = useDirection()
      const t = translator(props)
      const label = t !== null
        ? t('direction.aria')
        : '从右到左模式'
      const hint = t !== null
        ? t(dir === 'rtl' ? 'direction.current.rtl' : 'direction.current.ltr')
        : (dir === 'rtl'
          ? '当前：从右到左（RTL）。点击切换到从左到右（LTR）。'
          : '当前：从左到右（LTR）。点击切换到从右到左（RTL）。')
      const onClick = () => {
        setDirection(dir === 'rtl' ? 'ltr' : 'rtl')
      }
      return h(
        'button',
        {
          type: 'button',
          className: 'dsh-uyghur-dir-toggle',
          'data-uyghur-direction': dir,
          'data-uyghur-dir-toggle': '',
          dir: 'ltr',
          title: hint,
          'aria-label': label,
          'aria-pressed': dir === 'rtl',
          onClick,
        },
        h(
          'svg',
          {
            viewBox: '0 0 16 16',
            width: 14,
            height: 14,
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.4,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': true,
            focusable: false,
          },
          h('path', { d: 'M2.5 5h9' }),
          h('path', { d: 'M9 2.5 11.5 5 9 7.5' }),
          h('path', { d: 'M13.5 11h-9' }),
          h('path', { d: 'M7 8.5 4.5 11 7 13.5' }),
        ),
        h('span', { className: 'dsh-uyghur-dir-toggle-label' }, dir === 'rtl' ? 'RTL' : 'LTR'),
      )
    }

    function DirectionSettingsRow(props) {
      const dir = useDirection()
      const t = translator(props)
      const text = (key, fallback) => (t !== null ? t(key) : fallback)
      return h(
        'div',
        { className: 'dsh-uyghur-settings-row' },
        h(
          'div',
          { className: 'dsh-uyghur-settings-text' },
          h('div', { className: 'dsh-uyghur-settings-title' }, text('settings.title', '文字方向')),
          h('div', { className: 'dsh-uyghur-settings-desc' }, text('settings.description', '选择对话内容和输入框内文字的方向；输入框下方的控制条保持从左到右。')),
        ),
        h(
          'div',
          { className: 'dsh-uyghur-segmented', role: 'group', 'aria-label': text('settings.title', '文字方向') },
          h(
            'button',
            {
              type: 'button',
              'aria-label': text('settings.ltr', '从左到右（LTR）'),
              'aria-pressed': dir === 'ltr',
              onClick: () => { setDirection('ltr') },
            },
            'LTR',
          ),
          h(
            'button',
            {
              type: 'button',
              'aria-label': text('settings.rtl', '从右到左（RTL）'),
              'aria-pressed': dir === 'rtl',
              onClick: () => { setDirection('rtl') },
            },
            'RTL',
          ),
        ),
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en, ug }), 'uyghur-rtl: dictionaries')
        ctx.effect(() => {
          const tag = document.createElement('style')
          tag.dataset.plugin = 'dsh-uyghur-rtl'
          tag.textContent = CSS
          document.head.appendChild(tag)
          return () => { tag.remove() }
        }, 'uyghur-rtl: stylesheet')
        ctx.effect(() => {
          const root = document.documentElement
          const previous = root.getAttribute('data-uyghur-direction')
          const update = () => { root.setAttribute('data-uyghur-direction', direction) }
          update()
          const unsubscribe = subscribe(update)
          return () => {
            unsubscribe()
            if (previous === null) root.removeAttribute('data-uyghur-direction')
            else root.setAttribute('data-uyghur-direction', previous)
          }
        }, 'uyghur-rtl: document direction')
        ctx.effect(() => {
          const onStorage = (event) => {
            if (event.key !== STORAGE_KEY) return
            const next = readDirection()
            if (next === direction) return
            direction = next
            emit()
          }
          window.addEventListener('storage', onStorage)
          return () => { window.removeEventListener('storage', onStorage) }
        }, 'uyghur-rtl: cross-window sync')
        ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
          name: 'conversation.input.right',
          id: 'uyghur-direction-toggle',
          order: 0,
          locale: NS,
        }, DirectionToggle))
        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'uyghur-direction',
          order: 30,
          locale: NS,
        }, DirectionSettingsRow))
      },
    }
  },
})
