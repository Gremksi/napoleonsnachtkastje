/* Contact zonder e-mailadres in de HTML.
   Het adres staat in stukjes en achterstevoren in dit script en wordt pas
   samengesteld als een bezoeker op een contactlink klikt of om het adres vraagt.
   Simpele scrapers die de HTML doorzoeken op "@" of "mailto:" vinden niets.

   Gebruik in de HTML:
   <a href="#" data-mail data-onderwerp="Onderwerp">Contact</a>   -> opent een mail
   <button type="button" class="toon-mail" data-mail-toon>Toon e-mailadres</button> -> toont het adres */
(() => {
  const stukjes = ['ejtsakthcansnoelopan', 'moc.liamg'];
  const adres = () => stukjes.map(s => [...s].reverse().join('')).join('@');
  const mailto = (onderwerp, tekst) => {
    const q = [];
    if (onderwerp) q.push('subject=' + encodeURIComponent(onderwerp));
    if (tekst) q.push('body=' + encodeURIComponent(tekst));
    return 'mai' + 'lto:' + adres() + (q.length ? '?' + q.join('&') : '');
  };

  // Voor andere scripts op de pagina (zoals het interesseformulier)
  window.nnContact = { adres, mailto };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-mail]');
    if (link) {
      e.preventDefault();
      window.location.href = mailto(link.dataset.onderwerp);
      return;
    }
    const knop = e.target.closest('[data-mail-toon]');
    if (knop) {
      const a = document.createElement('a');
      a.href = mailto(knop.dataset.onderwerp);
      a.textContent = adres();
      a.className = knop.closest('.voet') ? '' : 'link';
      knop.replaceWith(a);
      a.focus();
    }
  });
})();
