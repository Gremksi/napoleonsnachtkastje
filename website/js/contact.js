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

  /* Formulieren versturen via FormSubmit, zonder de bezoeker te laten wachten.
     De server van FormSubmit doet er soms tientallen seconden over. Daarom:
     - het bericht gaat eerst in een wachtrij in deze browser (localStorage);
     - het wordt op de achtergrond verstuurd (keepalive: gaat door als de pagina sluit);
     - pas als FormSubmit het bevestigt, gaat het uit de wachtrij;
     - wat blijft hangen, wordt bij het volgende bezoek opnieuw verstuurd.
     Het verzoek is een "simple request" (urlencoded), zodat er geen extra
     CORS-controle vooraf nodig is. */
  const WACHTRIJ = 'nn-wachtrij';
  const leesRij = () => { try { return JSON.parse(localStorage.getItem(WACHTRIJ)) || []; } catch (e) { return []; } };
  const schrijfRij = (rij) => { try { localStorage.setItem(WACHTRIJ, JSON.stringify(rij)); } catch (e) {} };
  const bezig = new Set();
  const stuur = (item) => {
    if (bezig.has(item.id)) return;
    bezig.add(item.id);
    fetch('https://formsubmit.co/ajax/' + adres(), {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new URLSearchParams(item.velden),
      keepalive: true
    })
      .then(r => r.json())
      .then(j => { if (String(j.success) === 'true') schrijfRij(leesRij().filter(x => x.id !== item.id)); })
      .catch(() => {})
      .finally(() => bezig.delete(item.id));
  };
  const verstuur = (velden) => {
    const item = { id: Date.now() + '-' + Math.random().toString(36).slice(2), velden };
    schrijfRij([...leesRij(), item]);
    stuur(item);
  };
  // Achtergebleven berichten van een eerder bezoek alsnog versturen
  leesRij().forEach(stuur);

  // Voor andere scripts op de pagina (zoals de formulieren)
  window.nnContact = { adres, mailto, verstuur };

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
