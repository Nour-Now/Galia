GhaliaRegister('ShareCup', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { sent: false, file: '' }; }
  renderVals() {
    const S = [
      { src: 'assets/images/flatlay-beige.jpg', tag: 'قهوة غاليا', ar: '3 / 4' },
      { src: 'assets/images/cupping.jpg', tag: 'البن الهرري', ar: '1 / 1' },
      { src: 'assets/images/cup-almond.jpg', tag: 'قهوة اللوز', ar: '4 / 3' },
      { src: 'assets/images/ghalia-bag.png', tag: 'البن الهرري', ar: '3 / 4' },
      { src: 'assets/images/flatlay-green.jpg', tag: 'البن الخولاني', ar: '4 / 5' },
      { src: 'assets/images/beans-ground.jpg', tag: 'القهوة التركية', ar: '1 / 1' },
      { src: 'assets/images/thank-you-card.png', tag: 'كرت الطلب', ar: '3 / 4' }
    ];
    return {
      shots: S.map((s) => ({ ...s, alt: 'صورة عميل مع ' + s.tag })),
      sent: this.state.sent,
      notSent: !this.state.sent,
      fileLabel: this.state.file || 'ارفع صورة فنجالك',
      onFile: (e) => { const f = e.target.files && e.target.files[0]; this.setState({ file: f ? f.name : '' }); },
      submit: (e) => { e.preventDefault(); this.setState({ sent: true }); },
      reset: () => this.setState({ sent: false, file: '' })
    };
  }
}

return Component;
})());
