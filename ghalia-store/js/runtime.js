/* Ghalia — mini runtime that renders the section templates (sc-for / sc-if / {{holes}} / dc-import) */
(function () {
  'use strict';

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = this.state || {}; }
    setState(patch) {
      const next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
      this.state = Object.assign({}, this.state, next);
      if (this.__render) this.__render();
    }
    forceUpdate() { if (this.__render) this.__render(); }
    renderVals() { return {}; }
  }
  window.DCLogic = DCLogic;

  const registry = {};
  window.GhaliaRegister = function (name, factory) { registry[name] = factory; };

  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  const WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$/.test(path) || /^".*"$/.test(path)) return path.slice(1, -1);
    let v = scope;
    for (const part of path.split('.')) {
      if (v == null) return undefined;
      v = v[part];
    }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, (_, p) => { const v = lookup(p, scope); return v == null ? '' : String(v); });
  }

  const EVENTS = { onclick: 'click', onmouseenter: 'mouseenter', onfocus: 'focus', onchange: 'change', onsubmit: 'submit', oninput: 'input', onmouseleave: 'mouseleave' };
  const BOOL_ATTRS = { open: 1, checked: 1, disabled: 1, selected: 1, hidden: 1 };

  function applyAttrs(src, el, scope) {
    for (const attr of Array.from(src.attributes)) {
      const name = attr.name, val = attr.value;
      if (name.startsWith('hint-')) { el.removeAttribute(name); continue; }
      if (EVENTS[name]) {
        el.removeAttribute(name);
        const m = val.match(WHOLE);
        const fn = m ? lookup(m[1], scope) : null;
        if (typeof fn === 'function') el.addEventListener(EVENTS[name], fn);
        continue;
      }
      if (name === 'ref') {
        el.removeAttribute(name);
        const m = val.match(WHOLE);
        const fn = m ? lookup(m[1], scope) : null;
        if (typeof fn === 'function') el.__ref = fn;
        continue;
      }
      if (val.indexOf('{{') === -1) continue;
      const m = val.match(WHOLE);
      if (m) {
        const v = lookup(m[1], scope);
        if (BOOL_ATTRS[name]) { if (v) el.setAttribute(name, ''); else el.removeAttribute(name); }
        else if (v == null || v === false && !name.startsWith('aria-')) el.removeAttribute(name);
        else el.setAttribute(name, String(v));
      } else {
        el.setAttribute(name, interp(val, scope));
      }
    }
  }

  function renderNodes(nodes, scope, ctx, out) {
    for (const node of nodes) renderNode(node, scope, ctx, out);
  }

  function renderNode(node, scope, ctx, out) {
    if (node.nodeType === 3) {
      const t = node.nodeValue;
      out.push(document.createTextNode(t.indexOf('{{') === -1 ? t : interp(t, scope)));
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'helmet') return;
    if (tag === 'sc-if') {
      const m = (node.getAttribute('value') || '').match(WHOLE);
      if (m && lookup(m[1], scope)) renderNodes(node.childNodes, scope, ctx, out);
      return;
    }
    if (tag === 'sc-for') {
      const m = (node.getAttribute('list') || '').match(WHOLE);
      const list = m ? lookup(m[1], scope) : null;
      const as = node.getAttribute('as') || 'item';
      (list || []).forEach((item, i) => {
        const s = Object.create(scope);
        s[as] = item; s.$index = i;
        renderNodes(node.childNodes, s, ctx, out);
      });
      return;
    }
    if (tag === 'dc-import') {
      const name = node.getAttribute('name');
      const key = name + '#' + (ctx.importCount[name] = (ctx.importCount[name] || 0) + 1);
      let child = ctx.children[key];
      if (!child) { child = mount(name, {}); ctx.children[key] = child; }
      out.push(child.host);
      return;
    }
    const el = document.createElementNS(node.namespaceURI, node.tagName.indexOf(':') > -1 ? node.tagName : (node.namespaceURI === 'http://www.w3.org/1999/xhtml' ? node.localName : node.tagName));
    for (const a of Array.from(node.attributes)) {
      if (a.value.indexOf('{{') !== -1 || EVENTS[a.name] || a.name === 'ref' || a.name.startsWith('hint-')) continue;
      if (a.namespaceURI) el.setAttributeNS(a.namespaceURI, a.name, a.value); else el.setAttribute(a.name, a.value);
    }
    applyAttrs(node, el, scope);
    const kids = [];
    const source = node.localName === 'template' ? node.content.childNodes : node.childNodes;
    renderNodes(source, scope, ctx, kids);
    for (const k of kids) el.appendChild(k);
    if (el.__ref) ctx.refs.push(el);
    out.push(el);
  }

  const headDone = {};
  function installHelmet(name, tpl) {
    if (headDone[name]) return;
    headDone[name] = 1;
    tpl.content.querySelectorAll('helmet').forEach((h) => {
      Array.from(h.children).forEach((c) => {
        if (c.localName === 'link') {
          const href = c.getAttribute('href');
          if (document.head.querySelector('link[href="' + href + '"]')) return;
        }
        document.head.appendChild(c.cloneNode(true));
      });
    });
  }

  function mount(name, props) {
    const tpl = document.getElementById('tpl-' + name);
    const Cls = registry[name];
    if (!tpl || !Cls) throw new Error('Missing component ' + name);
    installHelmet(name, tpl);
    const inst = new Cls(props);
    const host = document.createElement('div');
    host.className = 'dc-host dc-' + name;
    host.style.display = 'contents';
    const ctx = { children: {}, importCount: {}, refs: [] };
    inst.__render = function () {
      ctx.importCount = {};
      ctx.refs = [];
      const vals = inst.renderVals() || {};
      const out = [];
      renderNodes(tpl.content.childNodes, vals, ctx, out);
      host.replaceChildren(...out);
      ctx.refs.forEach((el) => el.__ref(el));
    };
    inst.__render();
    if (typeof inst.componentDidMount === 'function') inst.componentDidMount();
    return { host, inst };
  }

  document.addEventListener('DOMContentLoaded', function () {
    const root = document.getElementById('app');
    root.appendChild(mount('Main', {}).host);
  });
})();
