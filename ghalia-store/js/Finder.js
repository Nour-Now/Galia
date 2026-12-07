GhaliaRegister('Finder', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { occ: 'majlis', taste: 'authentic' }; }
  renderVals() {
    const s = this.state;
    const occ = [['majlis', 'المجلس والضيافة'], ['daily', 'فنجال يومي'], ['family', 'جلسة بنكهة مختلفة']];
    const tst = [['authentic', 'الطعم السعودي الأصيل'], ['rich', 'الكثافة والطابع التركي'], ['sweet', 'النكهة التراثية الحلوة']];
    const coffees = {
      harari: { photo: 'assets/images/beans-tray.jpg', short: 'البن الهرري', name: 'القهوة السعودية – البن الهرري', liquid: '#C9A24A', sizes: '500 جرام · 1 كيلو', desc: 'قهوة مميزة لعشاق القهوة السعودية، مناسبة للتقديم في المجالس والضيافة.' },
      khawlani: { photo: 'assets/images/cups-ground.jpg', short: 'البن الخولاني', name: 'القهوة السعودية – البن الخولاني', liquid: '#B0843A', sizes: '500 جرام · 1 كيلو', desc: 'من أنواع البن المعروفة بمذاقها المميز، خيار لمحبي القهوة السعودية الأصيلة.' },
      turkish: { photo: 'assets/images/beans-ground.jpg', short: 'القهوة التركية', name: 'القهوة التركية', liquid: '#3B2418', sizes: '500 جرام · 1 كيلو', desc: 'لمن يفضلون القهوة ذات الطابع التركي، وتحضيرها بالطريقة التقليدية.' },
      almond: { photo: 'assets/images/cup-almond.jpg', short: 'قهوة اللوز', name: 'قهوة اللوز الحجازية', liquid: '#D8B88A', sizes: '500 جرام', desc: 'نكهة مرتبطة بالتراث الحجازي، ومناسبة لمحبي المشروبات التقليدية.' }
    };
    const key = s.taste === 'sweet' ? 'almond' : s.taste === 'rich' ? 'turkish' : (s.occ === 'majlis' ? 'harari' : 'khawlani');
    return {
      occasions: occ.map(([id, label]) => ({ label, on: s.occ === id, off: s.occ !== id, pick: () => this.setState({ occ: id }) })),
      tastes: tst.map(([id, label]) => ({ label, on: s.taste === id, off: s.taste !== id, pick: () => this.setState({ taste: id }) })),
      pick: coffees[key],
      isTurkish: key === 'turkish',
      notTurkish: key !== 'turkish'
    };
  }
}

return Component;
})());
