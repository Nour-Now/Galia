GhaliaRegister('Instagram', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { mode: 'store', layout: 'grid', picked: [0, 1, 2, 3, 4, 5] }; }
  renderVals() {
    const L = [
      ['assets/images/flatlay-beige.jpg', 'أكياس قهوة على أرضية بيج'],
      ['assets/images/bags-green.jpg', 'أكياس مصفوفة على الأخضر'],
      ['assets/images/flatlay-red.jpg', 'أكياس على أرضية حمراء'],
      ['assets/images/cupping.jpg', 'تذوق البن'],
      ['assets/images/flatlay-green.jpg', 'أكياس مع فواكه'],
      ['assets/images/thank-you-card.png', 'كرت شكر غاليا'],
      ['assets/images/bag-box-white.jpg', 'كيس وعلبة قهوة'],
      ['assets/images/ghalia-bag.png', 'عبوة غاليا'],
      ['assets/images/beans-tray.jpg', 'حبوب محمصة'],
      ['assets/images/cup-almond.jpg', 'فنجان مع حلوى اللوز']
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
