GhaliaRegister('Instagram', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { mode: 'store', layout: 'grid', picked: [0, 1, 2, 3, 4, 5] }; }
  renderVals() {
    const L = [
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا']
    ].map(([src, alt]) => ({ src, alt }));
    const s = this.state;
    const toggle = (i) => () => {
      const p = this.state.picked;
      this.setState({ picked: p.includes(i) ? p.filter((x) => x !== i) : p.concat(i) });
    };
    return {
      isStore: s.mode === 'store', isAdmin: s.mode === 'admin',
      toAdmin: () => this.setState({ mode: 'admin' }), toStore: () => this.setState({ mode: 'store' }),
      isGrid: s.layout === 'grid', isRow: s.layout === 'row',
      layouts: [['grid', 'شبكة'], ['row', 'شريط']].map(([id, label]) => ({ label, on: s.layout === id, off: s.layout !== id, pick: () => this.setState({ layout: id }) })),
      shown: s.picked.map((i) => L[i]),
      count: s.picked.length,
      library: L.map((p, i) => { const o = s.picked.indexOf(i); return { ...p, on: o >= 0, off: o < 0, order: o + 1, toggle: toggle(i) }; })
    };
  }
}

return Component;
})());
