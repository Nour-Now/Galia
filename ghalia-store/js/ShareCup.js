GhaliaRegister('ShareCup', (function () {
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { sent: false, file: '' }; }
  renderVals() {
    const S = [
      { src: 'assets/images/flatlay-beige.jpg', tag: 'قهوة غاليا', h: '300px' },
      { src: 'assets/images/cupping.jpg', tag: 'البن الهرري', h: '230px' },
      { src: 'assets/images/cup-almond.jpg', tag: 'قهوة اللوز', h: '170px' },
      { src: 'assets/images/ghalia-bag.png', tag: 'البن الهرري', h: '320px' },
      { src: 'assets/images/flatlay-green.jpg', tag: 'البن الخولاني', h: '280px' },
      { src: 'assets/images/beans-ground.jpg', tag: 'القهوة التركية', h: '200px' },
      { src: 'assets/images/thank-you-card.png', tag: 'كرت الطلب', h: '300px' }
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
