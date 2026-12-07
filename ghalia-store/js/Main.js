GhaliaRegister('Main', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { menuOpen: false }; }
  renderVals() {
    const step = (dir) => () => { const t = this.track; if (!t) return; const card = t.firstElementChild; const w = card ? card.getBoundingClientRect().width + 20 : t.clientWidth / 2; t.scrollBy({ left: dir * w, behavior: 'smooth' }); };
    return {
      menuOpen: !!this.state.menuOpen,
      toggleMenu: () => this.setState({ menuOpen: !this.state.menuOpen }),
      setTrack: (el) => { this.track = el; },
      next: step(-1),
      prev: step(1),
      products: [
        { cat: 'القهوة السعودية', name: 'البن الهرري', size: '500 جرام' },
        { cat: 'القهوة السعودية', name: 'البن الخولاني', size: '500 جرام' },
        { cat: 'القهوة التركية', name: 'القهوة التركية', size: '500 جرام' },
        { cat: 'من التراث الحجازي', name: 'قهوة اللوز الحجازية', size: '500 جرام' },
        { cat: 'القهوة السعودية', name: 'البن الهرري', size: '1 كيلو' },
        { cat: 'القهوة السعودية', name: 'البن الخولاني', size: '1 كيلو' }
      ],
      faqs: [
        { open: true, q: 'ما أنواع القهوة المتوفرة في المتجر؟', a: 'نوفر القهوة السعودية بالبن الهرري والخولاني، والقهوة التركية، وقهوة اللوز الحجازية.' },
        { open: false, q: 'ما أوزان المنتجات؟', a: 'تختلف الأوزان حسب نوع المنتج، ويمكن الاطلاع على الوزن المحدد في صفحة كل منتج.' },
        { open: false, q: 'كيف أحافظ على جودة القهوة؟', a: 'يفضل حفظها في مكان جاف وبارد، بعيدًا عن الرطوبة وأشعة الشمس، مع إغلاق العبوة بإحكام.' },
        { open: false, q: 'كيف يمكنني متابعة طلبي؟', a: 'يمكن متابعة حالة الطلب من خلال حسابك في المتجر أو عبر رسائل التحديث الخاصة بالطلب.' },
        { open: false, q: 'ماذا أفعل إذا وصلني منتج تالف أو خاطئ؟', a: 'تواصل معنا خلال 24 ساعة من الاستلام وأرسل رقم الطلب وصور المنتج لنساعدك في معالجة المشكلة.' },
        { open: false, q: 'كيف أتواصل مع المتجر؟', a: 'يمكنكم التواصل معنا عبر وسائل التواصل الموضحة في صفحة المتجر.' }
      ]
    };
  }
}

return Component;
})());
