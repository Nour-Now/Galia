GhaliaRegister('Taste', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { k: 'harari' }; }
  renderVals() {
    const D = {
      harari: { label: 'هرري', name: 'البن الهرري', kicker: 'القهوة السعودية', roast: 'تحميص فاتح', hex: '#D9B25E', color: 'ذهبي فاتح', texture: 'خفيف وصافي', body: '30%', flavor: 'نكهة مميزة، مناسبة للمجالس والضيافة', cup: 'assets/images/beans-tray.jpg' },
      khawlani: { label: 'خولاني', name: 'البن الخولاني', kicker: 'القهوة السعودية', roast: 'تحميص متوسط', hex: '#B98A42', color: 'ذهبي مائل للبني', texture: 'متوسط', body: '50%', flavor: 'مذاق أصيل ومتوازن', cup: 'assets/images/cups-ground.jpg' },
      turkish: { label: 'تركية', name: 'القهوة التركية', kicker: 'على الطريقة التقليدية', roast: 'طحن ناعم جدًا', hex: '#3B2418', color: 'بني غامق برغوة', texture: 'كثيف', body: '90%', flavor: 'قوية وعميقة', cup: 'assets/images/beans-ground.jpg' },
      almond: { label: 'لوز', name: 'قهوة اللوز', kicker: 'من التراث الحجازي', roast: 'مطحون مع اللوز', hex: '#D9BC8E', color: 'بيج كريمي', texture: 'ناعم', body: '45%', flavor: 'حلوة بطعم اللوز', cup: 'assets/images/cup-almond.jpg' }
    };
    const k = this.state.k;
    const c = D[k];
    return {
      c: { ...c, cupAlt: 'صورة ' + c.name },
      tabs: Object.keys(D).map((id) => ({ label: D[id].label, on: id === k, off: id !== k, pick: () => this.setState({ k: id }) }))
    };
  }
}

return Component;
})());
