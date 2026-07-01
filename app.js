/* =========================================================
   Leerhulpmiddel VMUZ-8 — Driehoek van Spelen en Begeleiden
   Plain-JS hash-router SPA. Alle content staat hier inline,
   zodat de site ook rechtstreeks via file:// werkt.
   ========================================================= */

const A = "assets/";

/* ---------- Kleine inline SVG-iconen ---------- */
const I = {
  left:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
  right: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>`,
  play:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`,
  tri:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l9 17H3z"/></svg>`,
  home:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>`,
};

/* ---------- Menustructuur (voor de drawer) ---------- */
const MENU = [
  { group: "Algemeen", items: [
    { nav: "#/",     label: "Startpagina",  dot: "var(--ink)" },
    { nav: "#/intro",label: "Introductie",  dot: "var(--accent)" },
    { nav: "#/hub",  label: "Driehoek-hub", dot: "var(--primary)" },
  ]},
  { group: "Hoekpunten — basisvaardigheden", items: [
    { nav: "#/zingen",    label: "Zingen",                          dot: "var(--c-zingen)" },
    { nav: "#/akkoorden", label: "Akkoorden indrukken/wisselingen", dot: "var(--c-akkoord)" },
    { nav: "#/cadans",    label: "Stoïcijnse beweging / cadans",    dot: "var(--c-cadans)" },
  ]},
  { group: "Zijden — combinaties", items: [
    { nav: "#/neerleggen", label: "Zingen & Akkoorden neerleggen", dot: "var(--c-neer)" },
    { nav: "#/strummen",   label: "Zingen & Strummen",             dot: "var(--c-strum)" },
    { nav: "#/begeleiden", label: "Begeleiden (wisseloefeningen)", dot: "var(--c-begel)" },
  ]},
  { group: "Het einddoel", items: [
    { nav: "#/midden", label: "Zingen & jezelf begeleiden", dot: "var(--c-midden)" },
  ]},
];

/* ---------- Data: wisseloefeningen (Begeleiden) ---------- */
const WISSEL_STEPS = {
  gitaar: [
    { title: "Een nieuw akkoord",              img: A + "wissel-gitaar-1.jpg",
      desc: "Oefen het <strong>indrukken en loslaten</strong> van één nieuw akkoord. “Neer” = akkoord ingedrukt aanslaan, “op/los” = ontspannen. Bouw op van hele maten (1) naar iedere tel (3)." },
    { title: "Combineren met een ‘oud’ akkoord", img: A + "wissel-gitaar-2.jpg",
      desc: "Wissel nu af tussen je <strong>nieuwe akkoord en een akkoord dat je al kent</strong>. Zo train je de overgang zelf, in steeds kortere notenwaarden." },
    { title: "Toepassen in liedbegeleiding",   img: A + "wissel-gitaar-3.jpg",
      desc: "Pas de wisselbeweging toe in een echt <strong>akkoordschema</strong>. Staat er geen nieuw akkoord? Dan blijf je het vorige akkoord spelen." },
  ],
  piano: [
    { title: "Een nieuw akkoord",              img: A + "wissel-piano-1.jpg",
      desc: "Oefen het <strong>indrukken en loslaten</strong> van één nieuw akkoord: “links – rechts” als losse handbeweging, of “los” op de rand van de piano / op je knieën. Bouw op van hele maten naar iedere tel." },
    { title: "Combineren met een ‘oud’ akkoord", img: A + "wissel-piano-2.jpg",
      desc: "Wissel af tussen je <strong>nieuwe akkoord en een bekend akkoord</strong>. Duurt een akkoord maar één tel? Dan speel je links en rechts tegelijk (“beide”)." },
    { title: "Toepassen in liedbegeleiding",   img: A + "wissel-piano-3.jpg",
      desc: "Pas de wisselbeweging toe in een <strong>akkoordschema</strong>. Staat er geen nieuw akkoord? Blijf het vorige akkoord spelen." },
  ],
};

/* ---------- Voorbeeldvideo's (YouTube) per wisseloefening ---------- */
const WISSEL_VIDEO = {
  gitaar: "https://www.youtube.com/watch?v=Gxazfjj1QZY", // Wisseloefeningen Gitaar (ukelele)
  piano:  "https://www.youtube.com/watch?v=ePlcH50Yt9Y", // Wisseloefeningen Piano
};
const NEER_VIDEO = {
  gitaar: "https://www.youtube.com/watch?v=LiTZ-mFNALg", // Zingen & Akkoorden neerleggen - Gitaar (ukelele)
  piano:  "https://www.youtube.com/watch?v=RW5zUFnSynM", // Zingen & Akkoorden neerleggen - Piano
};

/* ---------- Data: Zingen & Akkoorden neerleggen ---------- */
const NEER_STEPS = [
  { no: "1", title: "Leer eerst de melodie",
    desc: "Zorg dat je het lied kunt <strong>zingen</strong> en de akkoorden kent voordat je gaat combineren. Hier gebruiken we het lied <em>“De slak en het haasje”</em>." },
  { no: "2", title: "Bij elk akkoordsymbool",
    desc: (instr) => instr === "piano"
      ? "Leg bij <strong>elk akkoordsymbool</strong> het akkoord neer terwijl je verder zingt. Is het voor piano nog te lastig? Doe dan eerst alleen <strong>links</strong>, dan alleen <strong>rechts</strong>, en daarna met <strong>beide handen</strong>."
      : "Leg bij <strong>elk akkoordsymbool</strong> het akkoord neer terwijl je verder zingt. Let op de <strong>richting</strong> van de pijl: <strong>neer</strong> (aanslaan) of <strong>op/los</strong>." },
  { no: "3", title: "Iedere nieuwe maat",
    desc: "Leg nu op <strong>iedere nieuwe maat</strong> een akkoord neer. Staat er geen nieuw akkoord? Dan blijf je het <strong>vorige akkoord</strong> spelen." },
  { no: "4", title: "Iedere halve maat",
    desc: "Verdicht het ritme: leg nu <strong>iedere halve maat</strong> een akkoord neer terwijl je blijft doorzingen." },
  { no: "5", title: "Iedere tel",
    desc: (instr) => instr === "piano"
      ? "Leg op <strong>iedere tel</strong> een akkoord neer, afwisselend <strong>links – rechts</strong>. Het laatste akkoord mag met <strong>beide handen</strong>."
      : "Leg op <strong>iedere tel</strong> een akkoord neer, afwisselend <strong>neer – op</strong>." },
];

/* ---------- Helpers ---------- */
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const stage = document.getElementById("hoofd");

function crumbHTML(trail) {
  // trail = [{label, nav?}]
  return trail.map((c, i) => {
    const last = i === trail.length - 1;
    if (last) return `<span class="here">${c.label}</span>`;
    return `<a href="${c.nav}">${c.label}</a><span class="sep">›</span>`;
  }).join("");
}

/* ============================================================
   PAGINA'S
   ============================================================ */

function pageStart() {
  return {
    crumbs: [{ label: "Start" }],
    html: `
    <section class="page hero">
      <div class="hero__glow"></div>
      <div class="hero__content">
        <span class="eyebrow">Module VMUZ-8 · Liedbegeleiding</span>
        <h1>Leer<span class="hl">hulpmiddel</span><br>VMUZ-8</h1>
        <p>Leer stap voor stap tegelijk <strong>zingen</strong> en <strong>jezelf begeleiden</strong> op piano, gitaar of ukelele — aan de hand van de driehoek van spelen en begeleiden.</p>
        <a class="btn btn--primary" data-nav href="#/intro">Start ${I.right}</a>
      </div>
      <div class="hero__media">
        <img src="${A}hero-gitaar-piano.png" alt="Gitaar rustend op pianotoetsen" loading="eager">
      </div>
    </section>`
  };
}

function pageIntro() {
  return {
    crumbs: [{ label: "Introductie" }],
    html: `
    <section class="page">
      <span class="eyebrow">Introductie</span>
      <h1>Welkom bij het leerhulpmiddel</h1>
      <p class="lead">Lees eerst deze introductie door. Daarna ga je aan de slag met de interactieve driehoek.</p>

      <h2 class="section-title">Voor wie is dit bedoeld?</h2>
      <div class="prose">
        <p>Dit leerhulpmiddel is ontwikkeld voor studenten van de module <strong>VMUZ-8 (liedbegeleiding)</strong>. Het richt zich op studenten die de basisvaardigheden van spelen en zingen al gedeeltelijk beheersen en die de stap gaan maken naar het <strong>tegelijkertijd zingen en begeleiden</strong> op een instrument. Het hulpmiddel ondersteunt je bij het zelfstandig ontwikkelen van deze complexe vaardigheid en helpt je inzien waar eventuele moeilijkheden ontstaan.</p>
      </div>

      <h2 class="section-title">Beginsituatie — wat kun je al?</h2>
      <p style="color:var(--muted);max-width:64ch">Voordat je dit leerhulpmiddel inzet, heb je al gewerkt aan een aantal basisvaardigheden:</p>
      <ul class="checklist">
        <li>Een goede speelhouding</li>
        <li>Het lezen en begrijpen van akkoorden</li>
        <li>Het kunnen spelen van minstens 2 akkoorden</li>
        <li>Het kunnen volgen van een notenbeeld met tekst</li>
        <li>Het op toon kunnen zingen van een melodie</li>
      </ul>

      <h2 class="section-title">Leer- én hulpmiddel in één</h2>
      <div class="prose">
        <p>De naam <strong>leerhulpmiddel</strong> is bewust gekozen: het is namelijk een <strong>leermiddel</strong> én een <strong>hulpmiddel</strong> in één. Als leermiddel bouw je met de oefeningen inzicht en vaardigheden op — gericht op de losse elementen die je nodig hebt om uiteindelijk zelfstandig te zingen en spelen. Tegelijk is het een hulpmiddel: het biedt structuur en maakt zichtbaar welke elementen nodig zijn, zodat je je eigen fouten makkelijker herkent.</p>
      </div>

      <h2 class="section-title">Randvoorwaarden voor effectief studeren</h2>
      <div class="cards cols-3">
        <div class="card">
          <div class="card__badge" style="background:var(--sage)">ZNO</div>
          <h3>Zone van Naaste Ontwikkeling</h3>
          <p>Kies oefeningen die aansluiten op wat je al kunt, maar je <strong>nét genoeg uitdagen</strong>. Te makkelijk = je leert weinig; te moeilijk = frustratie. Kies het gebied daartussenin. <em>(Vygotsky, 1978)</em></p>
        </div>
        <div class="card">
          <div class="card__badge" style="background:var(--accent)">HVHE</div>
          <h3>Heel Veel, Heel Even</h3>
          <p>Iedere dag <strong>tien minuten gericht oefenen</strong> werkt beter dan één keer per week twee uur. Regelmaat helpt je hersenen en spieren de bewegingen te automatiseren. Tip: zet je instrument klaar op een plek waar je vaak komt.</p>
        </div>
        <div class="card">
          <div class="card__badge" style="background:var(--primary)">KwK</div>
          <h3>Kwaliteit boven kwantiteit</h3>
          <p><strong>Materiaal verminderen en tempo omlaag.</strong> Zoom in op een lastig stukje (bv. een moeilijke akkoordovergang), oefen dat apart en langzaam, en bouw daarna het tempo op. <em>(Werner, Effortless Mastery, 1996)</em></p>
        </div>
      </div>

      <h2 class="section-title">De opbouw: de driehoek</h2>
      <div class="pair">
        <div class="prose">
          <p>De opbouw is gebaseerd op een <strong>driehoek</strong>. Op de drie <strong>hoekpunten</strong> staan de drie losse basisvaardigheden die je nodig hebt om tegelijk te zingen en spelen:</p>
          <ul class="checklist">
            <li>Zingen</li>
            <li>Akkoorden indrukken / wisselingen</li>
            <li>Stoïcijnse beweging / cadans maken</li>
          </ul>
          <p style="margin-top:16px">De drie <strong>zijden</strong> verbinden telkens twee vaardigheden (bv. <em>Zingen &amp; Akkoorden neerleggen</em>). In het <strong>midden</strong> komt alles samen: <em>Zingen &amp; jezelf begeleiden</em>. Door eerst twee vaardigheden te verbinden, wordt de stap naar alles tegelijk beter beheersbaar.</p>
        </div>
        <figure class="figblock">
          <img src="${A}driehoek-diagram.jpg" alt="De driehoek met hoekpunten, zijden en het midden">
          <figcaption>De driehoek van spelen en begeleiden</figcaption>
        </figure>
      </div>

      <h2 class="section-title">Hoe navigeer je?</h2>
      <div class="cards cols-2">
        <div class="card"><h3>${I.left}${I.right} &nbsp;Pijlen</h3><p style="margin-top:6px">Met de pijlen ga je binnen een oefening naar de <strong>vorige of volgende</strong> stap.</p></div>
        <div class="card"><h3><span class="tri-ico" style="display:inline-block;vertical-align:-3px"></span> &nbsp;Driehoek-icoon</h3><p style="margin-top:6px">Brengt je altijd terug naar de <strong>driehoek-hub</strong> (linksboven in de balk).</p></div>
        <div class="card"><h3>🎹 🎸 &nbsp;Instrument-icoon</h3><p style="margin-top:6px">Kies je <strong>instrument</strong> om naar de juiste versie te gaan: piano of gitaar/ukelele.</p></div>
        <div class="card"><h3><img src="${A}icon-youtube.png" alt="" style="width:26px;display:inline-block;vertical-align:-6px"> &nbsp;YouTube-icoon</h3><p style="margin-top:6px">Bekijk een <strong>voorbeeldvideo</strong> van de oefening (waar beschikbaar).</p></div>
      </div>

      <div class="backline">
        <a class="btn btn--primary" data-nav href="#/hub">Naar de driehoek-hub ${I.right}</a>
      </div>
    </section>`
  };
}

/* ---------- De interactieve driehoek-hub ---------- */
function region(g) {
  // g: {nav, hit:{cx,cy,r} , label:{x,y,lines,cls}, deco}
  const fs = g.label.cls === "tri-label--center" ? 19
           : g.label.cls === "tri-label--corner" ? 17.5 : 17;
  const lines = g.label.lines.map((ln, i) =>
    `<tspan x="${g.label.x}" dy="${i === 0 ? 0 : fs + 2}">${ln}</tspan>`).join("");
  return `
    <g class="tri-region" data-nav data-href="${g.nav}" role="link" tabindex="0"
       aria-label="${g.label.lines.join(' ')}">
      ${g.deco || ""}
      <text class="tri-label ${g.label.cls}" x="${g.label.x}" y="${g.label.y}"
            font-size="${fs}" text-anchor="middle">${lines}</text>
      <circle class="hit" cx="${g.hit.cx}" cy="${g.hit.cy}" r="${g.hit.r}"></circle>
    </g>`;
}

function pageHub() {
  const V = { top: [350, 72], bl: [90, 540], br: [610, 540] };
  const svg = `
  <div class="triangle-shell">
    <svg viewBox="-32 -12 764 656" role="group" aria-label="Interactieve driehoek">
      <defs>
        <clipPath id="triclip">
          <polygon points="${V.top} ${V.bl} ${V.br}"/>
        </clipPath>
      </defs>

      <!-- gradient-driehoek als vlak -->
      <image href="${A}driehoek-icoon.png" x="60" y="52" width="580" height="512"
             preserveAspectRatio="xMidYMid slice" clip-path="url(#triclip)"></image>
      <polygon points="${V.top} ${V.bl} ${V.br}" fill="none" stroke="#3a3a3a" stroke-width="2.5"/>

      <!-- ZIJDEN -->
      ${region({
        nav: "#/neerleggen",
        deco: `<line class="tri-side-line" x1="${V.top[0]}" y1="${V.top[1]}" x2="${V.bl[0]}" y2="${V.bl[1]}" stroke="var(--c-neer)" stroke-width="7" stroke-linecap="round"/>`,
        label: { x: 132, y: 250, lines: ["Zingen &", "Akkoorden", "neerleggen"], cls: "tri-label--side" },
        hit: { cx: 132, cy: 262, r: 62 }
      })}
      ${region({
        nav: "#/strummen",
        deco: `<line class="tri-side-line" x1="${V.top[0]}" y1="${V.top[1]}" x2="${V.br[0]}" y2="${V.br[1]}" stroke="var(--c-strum)" stroke-width="7" stroke-linecap="round"/>`,
        label: { x: 585, y: 258, lines: ["Zingen &", "Strummen"], cls: "tri-label--side" },
        hit: { cx: 585, cy: 262, r: 58 }
      })}
      ${region({
        nav: "#/begeleiden",
        deco: `<line class="tri-side-line" x1="${V.bl[0]}" y1="${V.bl[1]}" x2="${V.br[0]}" y2="${V.br[1]}" stroke="var(--c-begel)" stroke-width="7" stroke-linecap="round"/>`,
        label: { x: 350, y: 590, lines: ["Begeleiden"], cls: "tri-label--side" },
        hit: { cx: 350, cy: 584, r: 56 }
      })}

      <!-- MIDDEN -->
      ${region({
        nav: "#/midden",
        deco: "",
        label: { x: 350, y: 372, lines: ["Zingen &", "jezelf begeleiden"], cls: "tri-label--center" },
        hit: { cx: 350, cy: 378, r: 66 }
      })}

      <!-- HOEKPUNTEN -->
      ${region({
        nav: "#/zingen",
        deco: `<circle class="tri-node" cx="${V.top[0]}" cy="${V.top[1]}" r="11" fill="var(--c-zingen)" stroke="#fff" stroke-width="3"/>`,
        label: { x: 350, y: 38, lines: ["Zingen"], cls: "tri-label--corner" },
        hit: { cx: 350, cy: 40, r: 48 }
      })}
      ${region({
        nav: "#/akkoorden",
        deco: `<circle class="tri-node" cx="${V.bl[0]}" cy="${V.bl[1]}" r="11" fill="var(--c-akkoord)" stroke="#fff" stroke-width="3"/>`,
        label: { x: 96, y: 575, lines: ["Akkoorden indrukken /", "wisselingen"], cls: "tri-label--corner" },
        hit: { cx: 96, cy: 570, r: 58 }
      })}
      ${region({
        nav: "#/cadans",
        deco: `<circle class="tri-node" cx="${V.br[0]}" cy="${V.br[1]}" r="11" fill="var(--c-cadans)" stroke="#fff" stroke-width="3"/>`,
        label: { x: 604, y: 575, lines: ["Stoïcijnse beweging /", "cadans maken"], cls: "tri-label--corner" },
        hit: { cx: 604, cy: 570, r: 58 }
      })}
    </svg>
  </div>`;

  return {
    crumbs: [{ label: "Driehoek-hub" }],
    html: `
    <section class="page hub-wrap">
      <span class="eyebrow">Navigatiekern</span>
      <h1>De driehoek</h1>
      <p class="lead">Druk op een <strong>hoekpunt</strong>, een <strong>zijde</strong> of het <strong>midden</strong> om met dat onderdeel aan de slag te gaan.</p>
      ${svg}
      <div class="hub-legend">
        <span><i style="background:var(--c-zingen)"></i> Hoekpunt = losse vaardigheid</span>
        <span><i style="background:var(--c-neer)"></i> Zijde = twee vaardigheden samen</span>
        <span><i style="background:var(--c-midden)"></i> Midden = alles tegelijk (einddoel)</span>
      </div>
    </section>`
  };
}

/* ---------- Hoekpunt: Zingen ---------- */
function pageZingen() {
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Zingen" }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#FBEFD6;color:#9A6B14">Hoekpunt · Basisvaardigheid</span>
      <h1>Zingen</h1>
      <p class="lead">Voordat je zingen en spelen kunt combineren, moet je eerst de <strong>tekst en de melodie</strong> kennen. Leer een lied zichzelf aan met deze vier stappen.</p>

      <ol class="method">
        <li><strong>Luister</strong> het lied een aantal keer in zijn geheel.</li>
        <li>Luister het lied en <strong>playback</strong> de tekst een aantal keer mee.</li>
        <li><strong>Zing</strong> het lied een aantal keer mee <strong>met</strong> de zangopname.</li>
        <li>Zing het lied uiteindelijk <strong>zonder</strong> dat de zang meedoet.</li>
      </ol>

      <div class="callout callout--sage">
        <span class="ico">🐢</span>
        <p><strong>Tip:</strong> gaat het stuk te snel? Pas dan de <strong>snelheid</strong> aan en vertraag het tempo, zodat je de melodie en tekst rustig kunt inslijpen.</p>
      </div>

      <figure class="figblock">
        <img src="${A}zingen-lekker-bezig.jpg" alt="Voorbeeld: een lied met noten en tekst (Zingwijs)">
        <figcaption>Voorbeeld van een lied met notenbeeld en tekst om mee te zingen.</figcaption>
      </figure>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a></div>
    </section>`
  };
}

/* ---------- Hoekpunt: Stoïcijnse beweging / cadans ---------- */
function pageCadans() {
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Stoïcijnse beweging / cadans" }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#F7E1E0;color:#A03A36">Hoekpunt · Basisvaardigheid</span>
      <h1>Stoïcijnse beweging / cadans maken</h1>
      <p class="lead">De <strong>stoïcijnse beweging</strong> is de rustige, gelijkmatige aanslag- of strumbeweging die je maakt terwijl je speelt — de motor die de <strong>cadans</strong> (de puls) van je begeleiding gaande houdt.</p>

      <div class="prose">
        <p>Deze beweging moet je zó goed onder de knie hebben dat je haar op de <strong>automatische piloot</strong> kunt uitvoeren. Pas dan houd je genoeg aandacht over om er tegelijk bij te zingen. Het idee is dat je hand of arm gelijkmatig <em>doorgaat</em> — neer/op of links/rechts — zonder dat je erover na hoeft te denken, ook als de akkoorden wisselen.</p>
      </div>

      <ul class="rules">
        <li><b>1</b><span>Houd de beweging <strong>gelijkmatig en ontspannen</strong> — laat haar niet stokken bij een akkoordwissel.</span></li>
        <li><b>2</b><span>Oefen eerst <strong>zonder akkoorden</strong>: alleen de neer-op- of links-rechts-beweging op een vaste puls, eventueel met metronoom.</span></li>
        <li><b>3</b><span>Combineer de cadans daarna met het <strong>indrukken van akkoorden</strong> — dat is precies wat je traint met de wisseloefeningen.</span></li>
      </ul>

      <div class="callout">
        <span class="ico">💡</span>
        <p>De combinatie van <strong>akkoorden indrukken</strong> + <strong>cadans</strong> vormt samen het <strong>begeleiden</strong>. Ga verder met de wisseloefeningen om dit te oefenen.</p>
      </div>

      <div class="backline" style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn--primary" data-nav href="#/begeleiden">Naar de wisseloefeningen ${I.right}</a>
        <a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a>
      </div>
    </section>`
  };
}

/* ---------- Zijde: Begeleiden (instrumentkeuze) ---------- */
function pageBegeleiden() {
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Begeleiden" }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#EDE4F0;color:#6A4468">Zijde · Wisseloefeningen</span>
      <h1>Begeleiden</h1>
      <p class="lead">Wil je de focus op het <strong>begeleiden</strong> leggen? Gebruik dan de wisseloefeningen. Door bij een nieuw akkoord de wisseloefeningen toe te passen, automatiseer je met de <strong>HVHE-methode</strong> de akkoorden, zodat je je aandacht makkelijker over spelen én zingen kunt verdelen.</p>

      <ul class="rules">
        <li><b>✓</b><span>Focus op <strong>kwaliteit</strong>, niet op kwantiteit.</span></li>
        <li><b>♩</b><span>Ga van <strong>langzaam naar snel</strong>. Maak eventueel gebruik van een <strong>metronoom</strong>.</span></li>
      </ul>

      <h2 class="section-title">Druk op jouw instrument</h2>
      <div class="instr-grid">
        <a class="instr-card" data-nav href="#/begeleiden/piano">
          <img src="${A}icon-piano.jpeg" alt="Piano"><h3>Piano</h3>
          <p>Wisseloefeningen met links / rechts</p>
        </a>
        <a class="instr-card" data-nav href="#/begeleiden/gitaar">
          <img src="${A}icon-snaar.jpeg" alt="Gitaar / ukelele"><h3>Gitaar / ukelele</h3>
          <p>Wisseloefeningen met neer / op</p>
        </a>
      </div>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a></div>
    </section>`
  };
}

/* ---------- Zijde: Zingen & Strummen ---------- */
function pageStrummen() {
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Zingen & Strummen" }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#FBE7D4;color:#B15E1E">Zijde · Combinatie</span>
      <h1>Zingen &amp; Strummen</h1>
      <p class="lead">Combineer het <strong>zingen</strong> met een <strong>doorlopende strum- of klapbeweging</strong>. Je bouwt op in levels: van praten met een klap, naar zingen mét akkoorden op het juiste moment.</p>

      <ul class="rules">
        <li><b>1</b><span>Leer eerst het versje, zodat je hiermee op de slag kunt gaan.</span></li>
        <li><b>2–4</b><span>Zeg het versje en klap op je <strong>rechterbeen</strong> de maat. Bij elk nieuw akkoord geef je een klap op je <strong>linkerbeen</strong> (laat je hand liggen).</span></li>
        <li><b>5–8</b><span>Zeg het versje, maar speel nu op het juiste moment het <strong>akkoord</strong> (gebruik de neer/op- of links/rechts-beweging).</span></li>
        <li><b>9</b><span><em>Bonuslevel:</em> leer de <strong>melodie</strong> aan en zing het stuk in plaats van te spreken.</span></li>
      </ul>

      <figure class="figblock">
        <img src="${A}strummen-kikker.jpg" alt="Oefening 'Ik ben een kikker' met opbouwende levels">
        <figcaption>Oefenlied <em>“Ik ben een kikker”</em> met levels van makkelijk naar moeilijk.</figcaption>
      </figure>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a></div>
    </section>`
  };
}

/* ---------- Zijde: Zingen & Akkoorden neerleggen (instrumentkeuze) ---------- */
function pageNeerleggen() {
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Zingen & Akkoorden neerleggen" }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#E6EFE7;color:#3F6650">Zijde · Combinatie</span>
      <h1>Zingen &amp; Akkoorden neerleggen</h1>
      <p class="lead">Leer <strong>tijdens het zingen</strong> op de juiste momenten je akkoorden “neer te leggen”. De aanpak verschilt licht per instrument — kies hieronder.</p>

      <div class="cards cols-2">
        <div class="card">
          <div class="card__badge" style="background:var(--c-strum)">🎸</div>
          <h3>Gitaar / ukelele</h3>
          <p>Kijk naar de <strong>richting</strong> van de pijlen: <strong>neer</strong> (aanslaan) of <strong>op / los</strong>.</p>
        </div>
        <div class="card">
          <div class="card__badge" style="background:var(--c-akkoord)">🎹</div>
          <h3>Piano</h3>
          <p>Kijk naar de <strong>kleur</strong> van de pijlen: <span style="color:#3E6DA6;font-weight:800">links</span>, <span style="color:#B15E1E;font-weight:800">rechts</span> of <span style="color:#6A4468;font-weight:800">beide tegelijk</span>.</p>
        </div>
      </div>

      <h2 class="section-title">Kies je instrument om te starten</h2>
      <div class="instr-grid">
        <a class="instr-card" data-nav href="#/neerleggen/piano">
          <img src="${A}icon-piano.jpeg" alt="Piano"><h3>Piano</h3>
          <p>Let op de kleur van de pijlen</p>
        </a>
        <a class="instr-card" data-nav href="#/neerleggen/gitaar">
          <img src="${A}icon-snaar.jpeg" alt="Gitaar / ukelele"><h3>Gitaar / ukelele</h3>
          <p>Let op de richting: neer / op</p>
        </a>
      </div>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a></div>
    </section>`
  };
}

/* ---------- Akkoorden: overzicht ---------- */
function pageAkkoorden() {
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Akkoorden" }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#DDE7F2;color:#345C8C">Hoekpunt · Akkoorden indrukken</span>
      <h1>Akkoorden</h1>
      <p class="lead">Zoek hier de <strong>akkoordschema’s</strong> op voor jouw instrument. Ken je de akkoorden van een lied nog niet? Zoek ze hier op voordat je gaat combineren.</p>

      <div class="cards cols-3">
        <a class="card" data-nav href="#/akkoorden/ukelele">
          <div class="card__badge" style="background:var(--sage)">🪕</div>
          <h3>Ukelele</h3>
          <p>Grepen voor de ukelele, alfabetisch geordend.</p>
          <span class="go">Bekijk schema’s ${I.right}</span>
        </a>
        <a class="card" data-nav href="#/akkoorden/gitaar">
          <div class="card__badge" style="background:var(--c-strum)">🎸</div>
          <h3>Gitaar</h3>
          <p>Grepen voor de gitaar, alfabetisch geordend.</p>
          <span class="go">Bekijk schema’s ${I.right}</span>
        </a>
        <a class="card" data-nav href="#/akkoorden/piano">
          <div class="card__badge" style="background:var(--c-akkoord)">🎹</div>
          <h3>Piano</h3>
          <p>Overzicht van de tonen per akkoordsymbool.</p>
          <span class="go">Bekijk schema’s ${I.right}</span>
        </a>
      </div>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a></div>
    </section>`
  };
}

function pageAkkoordDetail(instr) {
  const cfg = {
    ukelele: { title: "Akkoorden — Ukelele", imgs: [A + "akkoorden-ukelele-1.jpg", A + "akkoorden-ukelele-2.jpg"], cap: "Ukelele-grepen (C t/m F en Gb t/m B)." },
    gitaar:  { title: "Akkoorden — Gitaar",  imgs: [A + "akkoorden-gitaar.jpg"], cap: "Gitaargrepen, alfabetisch geordend." },
    piano:   { title: "Akkoorden — Piano",   imgs: [A + "akkoorden-piano.jpg"], cap: "Per akkoordsymbool: welke tonen speel je met de piano." },
  }[instr];
  const figs = cfg.imgs.map(src =>
    `<figure class="figblock"><img src="${src}" alt="${cfg.title}"><figcaption>${cfg.cap}</figcaption></figure>`).join("");
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Akkoorden", nav: "#/akkoorden" }, { label: cfg.title.split("— ")[1] }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#DDE7F2;color:#345C8C">Akkoordschema’s</span>
      <h1>${cfg.title}</h1>
      ${figs}
      <div class="backline" style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn--ghost" data-nav href="#/akkoorden">${I.left} Alle instrumenten</a>
        <a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a>
      </div>
    </section>`
  };
}

/* ---------- Midden: Zingen & jezelf begeleiden ---------- */
function pageMidden() {
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Zingen & jezelf begeleiden" }],
    html: `
    <section class="page">
      <span class="eyebrow">Het midden · Einddoel</span>
      <h1>Zingen &amp; jezelf begeleiden</h1>
      <p class="lead">In het midden van de driehoek komt alles samen: je <strong>zingt</strong>, <strong>drukt akkoorden in</strong> en houdt tegelijk de <strong>cadans</strong> gaande. Dit is het doel waar je met alle oefeningen naartoe werkt.</p>

      <div class="prose">
        <p>Je bereikt dit punt niet in één keer. Verbind eerst telkens <strong>twee vaardigheden</strong> via de zijden van de driehoek, en breid daarna uit tot alle drie tegelijk. Werk met de <strong>HVHE-methode</strong>: korte, dagelijkse sessies, langzaam beginnen en het tempo geleidelijk opbouwen.</p>
      </div>

      <h2 class="section-title">Bouw op via de zijden</h2>
      <div class="cards cols-3">
        <a class="card" data-nav href="#/neerleggen">
          <div class="card__badge" style="background:var(--c-neer)">1</div>
          <h3>Zingen &amp; Akkoorden neerleggen</h3>
          <p>Zing en leg op de juiste momenten je akkoorden neer.</p>
          <span class="go">Openen ${I.right}</span>
        </a>
        <a class="card" data-nav href="#/strummen">
          <div class="card__badge" style="background:var(--c-strum)">2</div>
          <h3>Zingen &amp; Strummen</h3>
          <p>Zing met een doorlopende strum- of klapbeweging.</p>
          <span class="go">Openen ${I.right}</span>
        </a>
        <a class="card" data-nav href="#/begeleiden">
          <div class="card__badge" style="background:var(--c-begel)">3</div>
          <h3>Begeleiden</h3>
          <p>Automatiseer je akkoordwissels met de wisseloefeningen.</p>
          <span class="go">Openen ${I.right}</span>
        </a>
      </div>

      <div class="callout callout--sage" style="margin-top:26px">
        <span class="ico">🎯</span>
        <p>Lukt de combinatie nog niet vloeiend? <strong>Verminder het materiaal en verlaag het tempo.</strong> Zoom in op het lastige stukje, oefen het apart, en breid daarna pas weer uit.</p>
      </div>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/hub"><span class="tri-ico"></span> Terug naar de driehoek</a></div>
    </section>`
  };
}

/* ============================================================
   STAP-SEQUENTIES (met vorige/volgende pijlen)
   ============================================================ */
let seqIndex = 0;

function renderWisselSeq(instr) {
  const steps = WISSEL_STEPS[instr];
  const label = instr === "piano" ? "Piano" : "Gitaar / ukelele";
  const s = steps[seqIndex];
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Begeleiden", nav: "#/begeleiden" }, { label }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#EDE4F0;color:#6A4468">Wisseloefeningen · ${label}</span>
      <h1>Begeleiden — ${label}</h1>
      <div class="yt-row">
        <a class="yt-btn" href="${WISSEL_VIDEO[instr]}" target="_blank" rel="noopener noreferrer">
          <img src="${A}icon-youtube.png" alt="">Bekijk de voorbeeldvideo — ${label}
        </a>
      </div>
      <div class="stepbar">
        <span class="pill">Stap ${seqIndex + 1} van ${steps.length}</span>
        <div class="dots">${steps.map((_, i) => `<button class="dot ${i === seqIndex ? "active" : ""}" data-goto="${i}" aria-label="Ga naar stap ${i + 1}"></button>`).join("")}</div>
      </div>

      <article class="exercise">
        <div class="exercise__head"><span class="exercise__step-no">${seqIndex + 1}</span><h2>${s.title}</h2></div>
        <p class="exercise__desc">${s.desc}</p>
        <div class="exercise__figure"><img src="${s.img}" alt="Wisseloefening ${label} — ${s.title}"></div>
      </article>

      <nav class="exnav" aria-label="Oefeningnavigatie">
        <button class="arrow-btn" data-step="-1" ${seqIndex === 0 ? "disabled" : ""}>${I.left} Vorige</button>
        <button class="arrow-btn" data-step="1" ${seqIndex === steps.length - 1 ? "disabled" : ""}>Volgende ${I.right}</button>
      </nav>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/begeleiden">${I.left} Andere instrumentkeuze</a></div>
    </section>`
  };
}

function renderNeerSeq(instr) {
  const label = instr === "piano" ? "Piano" : "Gitaar / ukelele";
  const total = NEER_STEPS.length;
  const s = NEER_STEPS[seqIndex];
  const desc = typeof s.desc === "function" ? s.desc(instr) : s.desc;
  return {
    crumbs: [{ label: "Driehoek-hub", nav: "#/hub" }, { label: "Zingen & Akkoorden neerleggen", nav: "#/neerleggen" }, { label }],
    html: `
    <section class="page">
      <span class="eyebrow" style="background:#E6EFE7;color:#3F6650">Zingen &amp; Akkoorden neerleggen · ${label}</span>
      <h1>Neerleggen — ${label}</h1>
      <div class="yt-row">
        <a class="yt-btn" href="${NEER_VIDEO[instr]}" target="_blank" rel="noopener noreferrer">
          <img src="${A}icon-youtube.png" alt="">Bekijk de voorbeeldvideo — ${label}
        </a>
      </div>
      <div class="stepbar">
        <span class="pill">Stap ${seqIndex + 1} van ${total}</span>
        <div class="dots">${NEER_STEPS.map((_, i) => `<button class="dot ${i === seqIndex ? "active" : ""}" data-goto="${i}" aria-label="Ga naar stap ${i + 1}"></button>`).join("")}</div>
      </div>

      <article class="exercise">
        <div class="exercise__head"><span class="exercise__step-no">${s.no}</span><h2>${s.title}</h2></div>
        <p class="exercise__desc">${desc}</p>
        <div class="exercise__figure"><img src="${A}neerleggen-slak-haasje.png" alt="Oefenlied 'De slak en het haasje'"></div>
      </article>

      <nav class="exnav" aria-label="Oefeningnavigatie">
        <button class="arrow-btn" data-step="-1" ${seqIndex === 0 ? "disabled" : ""}>${I.left} Vorige</button>
        <button class="arrow-btn" data-step="1" ${seqIndex === total - 1 ? "disabled" : ""}>Volgende ${I.right}</button>
      </nav>

      <div class="backline"><a class="btn btn--ghost" data-nav href="#/neerleggen">${I.left} Andere instrumentkeuze</a></div>
    </section>`
  };
}

/* ============================================================
   ROUTER
   ============================================================ */
const ROUTES = {
  "": pageStart,
  "/": pageStart,
  "/intro": pageIntro,
  "/hub": pageHub,
  "/zingen": pageZingen,
  "/cadans": pageCadans,
  "/akkoorden": pageAkkoorden,
  "/akkoorden/ukelele": () => pageAkkoordDetail("ukelele"),
  "/akkoorden/gitaar": () => pageAkkoordDetail("gitaar"),
  "/akkoorden/piano": () => pageAkkoordDetail("piano"),
  "/begeleiden": pageBegeleiden,
  "/begeleiden/piano": () => renderWisselSeq("piano"),
  "/begeleiden/gitaar": () => renderWisselSeq("gitaar"),
  "/neerleggen": pageNeerleggen,
  "/neerleggen/piano": () => renderNeerSeq("piano"),
  "/neerleggen/gitaar": () => renderNeerSeq("gitaar"),
  "/strummen": pageStrummen,
  "/midden": pageMidden,
};

let currentPath = null;

function currentRoutePath() {
  const h = location.hash.replace(/^#/, "");
  return h.startsWith("/") || h === "" ? h : "/" + h;
}

function render() {
  const path = currentRoutePath();
  // Reset stap-index alleen bij het betreden van een nieuwe sequentie
  if (path !== currentPath) {
    if (isSeqRoute(path) && !sameSequence(path, currentPath)) seqIndex = 0;
    currentPath = path;
  }
  const routeKey = path === "" ? "/" : path;
  const page = (ROUTES[routeKey] || ROUTES["/"])();

  stage.innerHTML = page.html;
  document.getElementById("crumbs").innerHTML = crumbHTML(page.crumbs);
  updateMenuActive(routeKey);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function isSeqRoute(p) { return /^\/(begeleiden|neerleggen)\/(piano|gitaar)$/.test(p); }
function sameSequence(a, b) { return a === b; }

/* Herteken alleen de huidige sequentiepagina (bij pijl-navigatie) */
function rerenderSeq() {
  const path = currentRoutePath();
  const page = ROUTES[path]();
  stage.innerHTML = page.html;
  document.getElementById("crumbs").innerHTML = crumbHTML(page.crumbs);
  const stepbar = stage.querySelector(".exercise");
  if (stepbar) stepbar.style.animation = "pageIn .3s cubic-bezier(.2,.7,.2,1)";
}

/* ---------- Menu / drawer ---------- */
function buildMenu() {
  const drawer = document.getElementById("drawer");
  drawer.innerHTML = MENU.map(sec =>
    `<h3>${sec.group}</h3>` + sec.items.map(it =>
      `<a data-nav href="${it.nav}"><span class="dot" style="background:${it.dot}"></span>${it.label}</a>`
    ).join("")
  ).join("");
}
function updateMenuActive(routeKey) {
  document.querySelectorAll("#drawer a").forEach(a => {
    const target = a.getAttribute("href");
    a.classList.toggle("active", target === "#" + routeKey || (routeKey === "/" && target === "#/"));
  });
}
function openDrawer(open) {
  document.getElementById("drawer").classList.toggle("open", open);
  document.getElementById("scrim").classList.toggle("open", open);
}

/* ---------- Event-delegatie ---------- */
document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) {
    const href = nav.getAttribute("href") || nav.dataset.href;
    if (href) { e.preventDefault(); location.hash = href; openDrawer(false); }
    return;
  }
  const region = e.target.closest(".tri-region");
  if (region) { location.hash = region.dataset.href; return; }

  const stepBtn = e.target.closest("[data-step]");
  if (stepBtn) {
    const steps = currentPath.startsWith("/begeleiden") ? WISSEL_STEPS[currentPath.split("/")[2]].length : NEER_STEPS.length;
    seqIndex = Math.min(steps - 1, Math.max(0, seqIndex + parseInt(stepBtn.dataset.step, 10)));
    rerenderSeq();
    return;
  }
  const goto = e.target.closest("[data-goto]");
  if (goto) { seqIndex = parseInt(goto.dataset.goto, 10); rerenderSeq(); return; }
});

/* Toetsenbord: Enter/Space op driehoek-regio's; pijltjes in sequenties */
document.addEventListener("keydown", (e) => {
  const region = e.target.closest && e.target.closest(".tri-region");
  if (region && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = region.dataset.href; return; }
  if ((currentPath || "").match(/\/(begeleiden|neerleggen)\/(piano|gitaar)/)) {
    if (e.key === "ArrowRight") { document.querySelector('[data-step="1"]:not(:disabled)')?.click(); }
    if (e.key === "ArrowLeft")  { document.querySelector('[data-step="-1"]:not(:disabled)')?.click(); }
  }
});

document.getElementById("menuBtn").addEventListener("click", () => openDrawer(!document.getElementById("drawer").classList.contains("open")));
document.getElementById("scrim").addEventListener("click", () => openDrawer(false));

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => { buildMenu(); render(); });
