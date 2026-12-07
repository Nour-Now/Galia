GhaliaRegister('Categories', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { active: 'harari', size: 0 }; }
  renderVals() {
    const C = [
      { id: 'harari', name: 'البن الهرري', kicker: 'القهوة السعودية', desc: 'قهوة مميزة لعشاق القهوة السعودية، مناسبة للتقديم في المجالس والضيافة.', sizes: ['500 جرام', '1 كيلو'], left: '58%', top: '4%', w: '29%' },
      { id: 'khawlani', name: 'البن الخولاني', kicker: 'القهوة السعودية', desc: 'من أنواع البن المعروفة بمذاقها المميز، خيار لمحبي القهوة السعودية الأصيلة.', sizes: ['500 جرام', '1 كيلو'], left: '24%', top: '6%', w: '26%' },
      { id: 'almond', name: 'القهوة باللوز', kicker: 'من التراث الحجازي', desc: 'نكهة مرتبطة بالتراث الحجازي، ومناسبة لمحبي المشروبات التقليدية.', sizes: ['500 جرام'], left: '40%', top: '54%', w: '25%' },
      { id: 'turkish', name: 'القهوة التركية', kicker: 'على الطريقة التقليدية', desc: 'لمن يفضلون القهوة ذات الطابع التركي، وتحضيرها بالطريقة التقليدية.', sizes: ['500 جرام', '1 كيلو'], left: '5%', top: '50%', w: '24%' },
      { id: 'sack', name: 'العروض والبكجات', kicker: 'لفترة محدودة', desc: 'بكجات وعروض مختارة تتجدد حسب العرض المتاح في كل فترة.', sizes: [], left: '72%', top: '52%', w: '23%' }
    ];
    const s = this.state;
    const i = Math.max(0, C.findIndex((c) => c.id === s.active));
    const cur = C[i];
    const go = (id) => () => { if (this.state.active !== id) this.setState({ active: id, size: 0 }); };
    return {
      idx: i + 1,
      cur: { ...cur, sizeLabel: cur.sizes.length ? 'الحجم' : 'العرض', cta: cur.id === 'sack' ? 'تسوّق العروض' : 'تسوّق ' + cur.name },
            cats: C.map((c) => {
        const on = c.id === s.active;
        return { ...c, on, pick: go(c.id), scale: on ? 1.08 : 0.94, z: on ? 3 : 1, ring: on ? 1 : 0,
          pillBg: on ? '#4E6549' : '#F3EEE7', pillFg: on ? '#F3EEE7' : '#34452F',
          isHarari: c.id === 'harari', isKhawlani: c.id === 'khawlani', isTurkish: c.id === 'turkish', isAlmond: c.id === 'almond', isSack: c.id === 'sack' };
      })
    };
  }
}

return Component;
})());
