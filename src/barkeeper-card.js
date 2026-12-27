// barkeeper-card: eigene Flaschen, passende Cocktails, Rezepte und Einkaufsliste für Home Assistant
// Quelle: https://github.com/caterashi/barkeeper-card – Lizenz: MIT
(() => {
  const VERSION = '__VERSION__';
  // Jede Ausgabe enthält genau eine Sprache. Der Quelltext ist deutsch, build.mjs setzt für die englische Ausgabe src/en.json ein.
  const LANG = '__LANG__', MENGEN = __MENGEN__;
  const L = (s, ...w) => (w.length ? s.replace(/\{(\d)\}/g, (_, i) => w[i]) : s);
  const REZEPTE = __REZEPTE__;
  // Zutaten: englischer Name | deutscher Name | Schluessel. "familie/sorte": eine Flasche ohne Sorte (z. B. Limette) deckt jede Sorte
  // der Familie ab, eine bestimmte Sorte nur sich selbst und das allgemeine Rezept. "*" gilt immer als vorhanden.
  const ZUTATEN = "gin|Gin|gin\nvodka|Wodka|wodka\nabsolut vodka|Wodka|wodka\nlemon juice|Zitronensaft|zitrone/saft\nfresh lemon juice|Zitronensaft|zitrone/saft\nlemon|Zitrone|zitrone\nlemon peel|Zitronenschale|zitrone/schale\nsugar|Zucker|*\nice|Eis|*\nice cubes|Eis|*\ncrushed ice|Eis|*\ncubed ice|Eis|*\nwater|Wasser|*\nsalt|Salz|*\npepper|Pfeffer|*\nblack pepper|Schwarzer Pfeffer|*\nsoda water|Sodawasser|*\nclub soda|Sodawasser|*\ncarbonated water|Sodawasser|*\npowdered sugar|Staubzucker|*\nbrown sugar|Brauner Zucker|*\ndemerara sugar|Brauner Zucker|*\nsugar syrup|Zuckersirup|*\nsimple syrup|Zuckersirup|*\norange juice|Orangensaft|orange/saft\norange|Orange|orange\norange peel|Orangenschale|orange/schale\norange spiral|Orangenschale|orange/schale\nblood orange|Blutorange|blutorange\nlime juice|Limettensaft|limette/saft\nfresh lime juice|Limettensaft|limette/saft\nlime|Limette|limette\nlime peel|Limettenschale|limette/schale\nroses sweetened lime juice|Lime Juice Cordial (gesüßt)|limecordial\nlimeade|Limettenlimonade|limettenlimo\ngrenadine|Grenadine|grenadine\nlight rum|Weißer Rum|rum/weiss\nwhite rum|Weißer Rum|rum/weiss\nsilver rum|Weißer Rum|rum/weiss\nrum|Rum|rum\ndark rum|Brauner Rum|rum/braun\ngold rum|Goldener Rum|rum/gold\nañejo rum|Gereifter Rum (Añejo)|rum/gold\nblackstrap rum|Dunkler Rum (Blackstrap)|rum/braun\nspiced rum|Spiced Rum|rumspiced\n151 proof rum|Overproof-Rum (75 %)|overproof\nbacardi limon|Bacardi Limón|bacardilimon\nmalibu rum|Malibu (Kokosrum)|kokoslikoer\ncoconut liqueur|Kokoslikör|kokoslikoer\ncachaca|Cachaça|cachaca\ntriple sec|Triple Sec|orangenlikoer\ncointreau|Cointreau|orangenlikoer\norange curacao|Orange Curaçao|orangenlikoer\ngrand marnier|Grand Marnier|orangenlikoer\nblue curacao|Blue Curaçao|bluecuracao\nmilk|Milch|milch\ncoffee|Kaffee|kaffee\nespresso|Espresso|kaffee\ndry vermouth|Trockener Wermut|wermut/trocken\nsweet vermouth|Roter Wermut|wermut/rot\nrosso vermouth|Roter Wermut|wermut/rot\nvermouth|Wermut|wermut\ndubonnet rouge|Dubonnet Rouge|dubonnet\nlillet blanc|Lillet Blanc|lillet\nlillet|Lillet|lillet\npineapple juice|Ananassaft|ananas/saft\npineapple|Ananas|ananas/frucht\npineapple syrup|Ananassirup|ananassirup\ntequila|Tequila|tequila\nmezcal|Mezcal|mezcal\namaretto|Amaretto|amaretto\nkahlua|Kahlúa|kaffeelikoer\ncoffee liqueur|Kaffeelikör|kaffeelikoer\ntia maria|Tia Maria|kaffeelikoer\ncoffee brandy|Kaffeelikör|kaffeelikoer\negg white|Eiweiß|ei\negg|Ei|ei\negg yolk|Eigelb|ei\nbaileys irish cream|Baileys|irishcream\nirish cream|Irish Cream|irishcream\nmint|Minze|minze\nangostura bitters|Angostura Bitter|angostura\nbitters|Angostura Bitter|angostura\norange bitters|Orangenbitter|orangenbitter\npeach bitters|Pfirsichbitter|pfirsichbitter\npeychaud bitters|Peychaud's Bitter|peychaud\nmaraschino cherry|Cocktailkirsche|kirsche\ncherry|Cocktailkirsche|kirsche\ncherries|Kirschen|kirsche\nmaraschino liqueur|Maraschino|maraschino\ncranberry juice|Cranberrysaft|cranberrysaft\nscotch|Scotch|whisky/scotch\nblended scotch|Scotch|whisky/scotch\nislay single malt scotch|Islay Single Malt|islay\njohnnie walker|Johnnie Walker|whisky/scotch\nwhiskey|Whiskey|whisky\nwhisky|Whisky|whisky\nblended whiskey|Blended Whiskey|whisky/blended\nbourbon|Bourbon|whisky/bourbon\njim beam|Jim Beam (Bourbon)|whisky/bourbon\nwild turkey|Wild Turkey (Bourbon)|whisky/bourbon\njack daniels|Jack Daniel's|whisky/tennessee\ntennessee whiskey|Tennessee Whiskey|whisky/tennessee\nirish whiskey|Irish Whiskey|whisky/irish\nrye whiskey|Rye Whiskey|whisky/rye\nrye|Rye Whiskey|whisky/rye\ncrown royal|Crown Royal (Kanada)|whisky/kanada\nsouthern comfort|Southern Comfort|southerncomfort\nyukon jack|Yukon Jack|yukonjack\ndrambuie|Drambuie|drambuie\nbrandy|Weinbrand|weinbrand\ncognac|Cognac|weinbrand/cognac\napple brandy|Apfelbrand|apfelbrand\napplejack|Apfelbrand (Applejack)|apfelbrand\napricot brandy|Marillenlikör|marillenlikoer\ncherry brandy|Kirschlikör|kirschlikoer\ncherry heering|Kirschlikör (Heering)|kirschlikoer\ncherry liqueur|Kirschlikör|kirschlikoer\nblackberry brandy|Brombeerlikör|brombeerlikoer\ncreme de mure|Brombeerlikör (Crème de Mûre)|brombeerlikoer\npeach brandy|Pfirsichlikör|pfirsichlikoer\npeach schnapps|Pfirsichlikör|pfirsichlikoer\npeachtree schnapps|Pfirsichlikör|pfirsichlikoer\npisco|Pisco|pisco\ncoca-cola|Cola|cola\npepsi cola|Cola|cola\nlight cream|Sahne|sahne\ncream|Sahne|sahne\nheavy cream|Schlagsahne|sahne\nwhipping cream|Schlagsahne|sahne\nhalf-and-half|Kaffeesahne|sahne\nwhipped cream|Geschlagene Sahne|sahne\ncream of coconut|Kokoscreme|kokoscreme\ncoconut milk|Kokosmilch|kokosmilch\ncoconut syrup|Kokossirup|kokossirup\ntonic water|Tonic Water|tonic\ntonic|Tonic Water|tonic\nbitter lemon|Bitter Lemon|bitterlemon\nschweppes russchian|Schweppes Russchian|russchian\nginger ale|Ginger Ale|gingerale\nginger beer|Ginger Beer|gingerbeer\nroot beer|Root Beer|rootbeer\nsarsaparilla|Root Beer (Sarsaparilla)|rootbeer\nlemon-lime soda|Zitronenlimonade (Sprite, 7Up)|zitronenlimo\nsprite|Zitronenlimonade (Sprite, 7Up)|zitronenlimo\n7-up|Zitronenlimonade (Sprite, 7Up)|zitronenlimo\nlemonade|Zitronenlimonade (Sprite, 7Up)|zitronenlimo\ncarbonated soft drink|Zitronenlimonade (Sprite, 7Up)|zitronenlimo\npink lemonade|Pink Lemonade|pinklemonade\nfresca|Grapefruitlimonade|grapefruitlimo\nsurge|Mountain Dew|mountaindew\nmountain dew|Mountain Dew|mountaindew\ndr. pepper|Dr Pepper|drpepper\ngrape soda|Traubenlimonade|traubenlimo\nzima|Zitronen-Mischgetränk mit Alkohol|zima\ngrapefruit juice|Grapefruitsaft|grapefruitsaft\napple juice|Apfelsaft|apfelsaft\npassion fruit juice|Maracujasaft|maracujasaft\ngrape juice|Traubensaft|traubensaft\ntomato juice|Tomatensaft|tomatensaft\nfruit juice|Fruchtsaft|fruchtsaft\nfruit punch|Früchtepunsch|fruchtpunsch\npomegranate juice|Granatapfelsaft|granatapfelsaft\ncherry juice|Kirschsaft|kirschsaft\npeach nectar|Pfirsichnektar|pfirsichnektar\napricot nectar|Marillennektar|marillennektar\nnutmeg|Muskatnuss|muskat\nvanilla extract|Vanilleextrakt|vanille\nvanilla|Vanille|vanille\nvanilla syrup|Vanillesirup|vanillesirup\nalmond flavoring|Mandelaroma|mandelaroma\nred wine|Rotwein|wein/rot\nwhite wine|Weißwein|wein/weiss\nrose|Roséwein|wein/rose\nwine|Wein|wein\nport|Portwein|portwein\nruby port|Portwein (Ruby)|portwein\nsherry|Sherry|sherry\nprosecco|Prosecco|schaumwein\nchampagne|Champagner|schaumwein\nsweet and sour|Sweet-and-Sour-Mix|sourmix\nsour mix|Sweet-and-Sour-Mix|sourmix\ndaiquiri mix|Daiquiri-Mix|daiquirimix\npina colada mix|Piña-Colada-Mix|pinacoladamix\nsambuca|Sambuca|anislikoer\nblack sambuca|Schwarzer Sambuca|anislikoer\nanis|Anislikör|anislikoer\nanisette|Anislikör|anislikoer\nouzo|Ouzo|ouzo\nricard|Pastis (Ricard)|pastis\npernod|Pernod|pastis\nabsinthe|Absinth|absinth\nyoghurt|Joghurt|joghurt\ncampari|Campari|campari\naperol|Aperol|aperol\ncreme de cacao|Crème de Cacao|kakaolikoer\ndark creme de cacao|Dunkle Crème de Cacao|kakaolikoer\nchocolate liqueur|Schokoladenlikör|kakaolikoer\ngodiva liqueur|Schokoladenlikör (Godiva)|kakaolikoer\ngalliano|Galliano|galliano\ncinnamon|Zimt|zimt\nbeer|Bier|bier\nlager|Bier (Lager)|bier\ncorona|Bier (Corona)|bier\nguinness stout|Guinness|stout\ncider|Cider|cider\ncloves|Nelken|nelken\nginger|Ingwer|ingwer\nginger syrup|Ingwersirup|ingwersirup\nchambord raspberry liqueur|Himbeerlikör (Chambord)|himbeerlikoer\nraspberry liqueur|Himbeerlikör|himbeerlikoer\nraspberry syrup|Himbeersirup|himbeersirup\ngreen chartreuse|Chartreuse (grün)|chartreuse/gruen\nyellow chartreuse|Chartreuse (gelb)|chartreuse/gelb\nolive|Olive|olive\nolive brine|Olivenlake|olive\nhoney|Honig|honig\nhoney syrup|Honigsirup|honig\nbenedictine|Bénédictine|benedictine\ncreme de cassis|Crème de Cassis|cassis\nblackcurrant cordial|Johannisbeersirup|johannisbeersirup\nlimoncello|Limoncello|limoncello\ngoldschlager|Goldschläger (Zimtlikör)|zimtlikoer\nhot damn|Zimtlikör|zimtlikoer\nfirewater|Zimtlikör|zimtlikoer\njägermeister|Jägermeister|jaegermeister\njagermeister|Jägermeister|jaegermeister\nmidori melon liqueur|Melonenlikör (Midori)|melonenlikoer\nmelon liqueur|Melonenlikör|melonenlikoer\nchocolate|Schokolade|schokolade\nchocolate syrup|Schokoladensirup|schokosirup\nhot chocolate|Heiße Schokolade|heisseschokolade\ncocoa powder|Kakaopulver|kakao\nelderflower cordial|Holunderblütensirup|holundersirup\nst. germain|Holunderlikör (St-Germain)|holunderlikoer\nst-germain|Holunderlikör (St-Germain)|holunderlikoer\nstrawberries|Erdbeeren|erdbeeren\nstrawberry liqueur|Erdbeerlikör|erdbeerlikoer\nstrawberry schnapps|Erdbeerlikör|erdbeerlikoer\ntea|Tee|tee\niced tea|Eistee|eistee\naverna|Averna|amaro\namaro|Amaro|amaro\namaro montenegro|Amaro Montenegro|amaro\nfrangelico|Haselnusslikör (Frangelico)|haselnusslikoer\nabsolut citron|Zitronenwodka|wodkazitrone\nvanilla vodka|Vanillewodka|wodkavanille\npeach vodka|Pfirsichwodka|wodkapfirsich\ncranberry vodka|Cranberrywodka|wodkacranberry\nlime vodka|Limettenwodka|wodkalimette\nraspberry vodka|Himbeerwodka|wodkahimbeer\nabsolut kurant|Johannisbeerwodka|wodkajohannisbeere\nabsolut peppar|Pfefferwodka|wodkapfeffer\nsloe gin|Schlehenlikör (Sloe Gin)|sloegin\ntabasco sauce|Tabasco|tabasco\nhot sauce|Scharfe Sauce|tabasco\nworcestershire sauce|Worcestersauce|worcester\nsoy sauce|Sojasauce|sojasauce\neverclear|Hochprozentiger Alkohol (95 %)|neutralalkohol\ngrain alcohol|Hochprozentiger Alkohol (95 %)|neutralalkohol\ncondensed milk|Kondensmilch (gezuckert)|kondensmilch\napple|Apfel|apfel\napfelkorn|Apfelkorn|apfelkorn\nkiwi|Kiwi|kiwi\nkiwi liqueur|Kiwilikör|kiwilikoer\nkool-aid|Kool-Aid (Getränkepulver)|koolaid\nmango|Mango|mango\npapaya|Papaya|papaya\nbanana|Banane|banane\nbanana liqueur|Bananenlikör|bananenlikoer\ncreme de banane|Bananenlikör|bananenlikoer\npisang ambon|Pisang Ambon|pisangambon\npassoa|Maracujalikör (Passoã)|maracujalikoer\npassion fruit syrup|Maracujasirup|maracujasirup\norgeat syrup|Mandelsirup (Orgeat)|mandelsirup\nfalernum|Falernum|falernum\ncardamom|Kardamom|kardamom\nwhite creme de menthe|Pfefferminzlikör (weiß)|minzlikoer\ngreen creme de menthe|Pfefferminzlikör (grün)|minzlikoer\nberliner luft|Berliner Luft|minzlikoer\nrumple minze|Pfefferminzlikör (Rumple Minze)|minzlikoer\npeppermint schnapps|Pfefferminzlikör|minzlikoer\nmint syrup|Minzsirup|minzsirup\nvanilla ice-cream|Vanilleeis|vanilleeis\nsherbet|Sorbet|sorbet\nfruit|Früchte|fruechte\nblackberries|Brombeeren|brombeeren\nrosemary|Rosmarin|rosmarin\nrosemary syrup|Rosmarinsirup|rosmarinsirup\nlavender|Lavendel|lavendel\nthyme|Thymian|thymian\nblueberry schnapps|Heidelbeerlikör|heidelbeerlikoer\nbutterscotch schnapps|Karamelllikör|karamelllikoer\nwormwood|Wermutkraut|wermutkraut\ncaramel coloring|Zuckercouleur|zuckercouleur\nsirup of roses|Rosensirup|rosensirup\nred chili flakes|Chiliflocken|chili\ncayenne pepper|Cayennepfeffer|chili\nfigs|Feigen|feigen\ncorn syrup|Maissirup|maissirup\nmaple syrup|Ahornsirup|ahornsirup\nagave syrup|Agavendicksaft|agavendicksaft\nbutter|Butter|butter\nmarshmallows|Marshmallows|marshmallows\njello|Götterspeisepulver|goetterspeise\ncumin seed|Kreuzkümmel|kreuzkuemmel\nasafoetida|Asant|asant\ncelery salt|Selleriesalz|selleriesalz\ncoriander|Koriander|koriander\nallspice|Piment|piment\ncucumber|Gurke|gurke\noreo cookie|Oreo-Kekse|oreo\nadvocaat|Eierlikör|eierlikoer\nramazzotti|Ramazzotti|amaro\namaro nonino|Amaro Nonino|amaro\ncynar|Cynar|amaro\nfernet branca|Fernet-Branca|fernet\nsekt|Sekt|schaumwein\npastis|Pastis|pastis\nslivovitz|Slivovitz|slivovitz\nrakija|Rakija|rakija\nwilliams|Williams|williams\nmarillenschnaps|Marillenschnaps|marillenschnaps\ncanadian whisky|Kanadischer Whisky|whisky/kanada\norangensaft|Orangensaft|orange/saft\nweisser rum|Weißer Rum|rum/weiss\nsprite / 7up|Zitronenlimonade (Sprite, 7Up)|zitronenlimo\neier|Ei|ei\nzitronen|Zitrone|zitrone\nlimetten|Limette|limette\norangen|Orange|orange\npimm's|Pimm's No. 1|pimms\nsuze|Enzianlikör (Suze)|suze\nlicor 43|Licor 43|licor 43\nbasil|Basilikum|basilikum";
  const EN = new Map(), DE = new Map(), TITEL = new Map();
  ZUTATEN.split('\n').forEach((l) => {
    const [en, t, k] = l.split('|'), e = { t, en: en[0].toUpperCase() + en.slice(1), k };
    EN.set(en, e); if (!DE.has(t.toLowerCase())) DE.set(t.toLowerCase(), e); if (!TITEL.has(k)) TITEL.set(k, e);
  });
  const kanon = (n) => {
    const a = String(n || '').toLowerCase().trim(), b = a.replace(/\s*\([^)]*\)\s*$/, '');
    return EN.get(a) || DE.get(a) || EN.get(b) || DE.get(b) || { t: String(n || '').trim(), k: b, frei: true };
  };
  const deckt = (hab, brauch) => {
    if (hab === brauch) return true;
    const [hf, hs] = hab.split('/'), [bf, bs] = brauch.split('/');
    return hf === bf && (!hs || !bs);
  };
  const KATEGORIE = { 'Ordinary Drink': 'Longdrink', Cocktail: 'Cocktail', Shot: 'Shot', 'Punch / Party Drink': 'Bowle & Party', 'Coffee / Tea': 'Kaffee & Tee',
    'Homemade Liqueur': 'Hausgemachter Likör', Beer: 'Bier', 'Soft Drink': 'Softdrink', Cocoa: 'Kakao', Shake: 'Shake', 'Other / Unknown': 'Sonstiges', 'Other/Unknown': 'Sonstiges' };
  const GLAS = __GLAS__;
  // Illustration für eigene Rezepte ohne Foto: Glas, Eis, Garnitur, Bar-Hintergrund
  const bild = (d, fotos) => {
    if (d.img) return d.img;
    if (d.foto && fotos) return `https://images.unsplash.com/photo-${d.foto}?w=640&h=755&fit=crop&q=75&fm=jpg`;
    const f = d.farbe || '#e9b949', g = (d.glas || '').toLowerCase();
    let seed = 0; for (const c of String(d.id || d.n)) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let typ = 'high';
    if (g.includes('wine') || g.includes('wein')) typ = 'wein';
    else if (g.includes('shot')) typ = 'shot';
    else if (g.includes('cocktail') || g.includes('martini') || g.includes('coupe')) typ = 'coupe';
    else if (g.includes('old') || g.includes('rock') || g.includes('sour')) typ = 'rocks';
    const G = {
      high: { glas: 'M112 92 L117 282 Q117 288 123 288 H177 Q183 288 183 282 L188 92', fl: 'M113.5 128 L118 280 Q118 285 123 285 H177 Q182 285 182 280 L186.5 128 Z', top: 128, x0: 115, x1: 185, rand: [112, 188, 92], eis: [[128, 140], [152, 150], [134, 178], [160, 196]] },
      rocks: { glas: 'M100 168 L106 284 Q106 290 112 290 H188 Q194 290 194 284 L200 168', fl: 'M102 198 L107 282 Q107 287 112 287 H188 Q193 287 193 282 L198 198 Z', top: 198, x0: 104, x1: 196, rand: [100, 200, 168], eis: [[116, 196], [150, 202], [130, 232]] },
      wein: { glas: 'M104 92 Q98 196 150 212 Q202 196 196 92 M150 212 V282 M116 288 Q150 278 184 288', fl: 'M107 140 Q106 196 150 206 Q194 196 193 140 Z', top: 140, x0: 108, x1: 192, rand: [104, 196, 92], eis: [[122, 146], [154, 152]] },
      coupe: { glas: 'M88 110 L150 190 L212 110 M150 190 V282 M116 288 Q150 278 184 288', fl: 'M101 126 L150 184 L199 126 Z', top: 126, x0: 104, x1: 196, rand: [88, 212, 110], eis: [] },
      shot: { glas: 'M120 186 L126 284 Q126 290 132 290 H168 Q174 290 174 284 L180 186', fl: 'M122 206 L127 282 Q127 287 132 287 H168 Q173 287 173 282 L178 206 Z', top: 206, x0: 124, x1: 176, rand: [120, 180, 186], eis: [] },
    }[typ];
    const deko = d.deko || '', blasen = d.blasen, eis = d.eis !== false && G.eis.length;
    let bokeh = '';
    for (let i = 0; i < 9; i++) bokeh += `<circle cx="${(rnd() * 300) | 0}" cy="${(20 + rnd() * 150) | 0}" r="${(10 + rnd() * 26) | 0}" fill="${i % 3 ? '#ffcf8a' : f}" opacity="${(0.05 + rnd() * 0.12).toFixed(2)}"/>`;
    let ice = '';
    if (eis) G.eis.forEach(([x, y], i) => { const r = (rnd() * 40 - 20) | 0; ice += `<rect x="${x}" y="${y}" width="28" height="26" rx="5" transform="rotate(${r} ${x + 14} ${y + 13})" fill="#fff" fill-opacity="0.22" stroke="#fff" stroke-opacity="0.55" stroke-width="1.5"/>`; });
    let bl = '';
    if (blasen) for (let i = 0; i < 14; i++) bl += `<circle cx="${(G.x0 + 8 + rnd() * (G.x1 - G.x0 - 16)) | 0}" cy="${(G.top + 8 + rnd() * 70) | 0}" r="${(1 + rnd() * 2.2).toFixed(1)}" fill="#fff" opacity="0.6"/>`;
    const [rl, rr, ry] = G.rand;
    const scheibe = (cx, cy, r, farbe, innen) => `<g transform="rotate(-18 ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${farbe}"/><circle cx="${cx}" cy="${cy}" r="${r - 3}" fill="${innen}"/>`
      + [0, 1, 2, 3, 4, 5].map((k) => `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(k * Math.PI / 3) * (r - 3)).toFixed(1)}" y2="${(cy + Math.sin(k * Math.PI / 3) * (r - 3)).toFixed(1)}" stroke="${farbe}" stroke-width="1.6"/>`).join('')
      + `<circle cx="${cx}" cy="${cy}" r="2" fill="${farbe}"/></g>`;
    let gar = '';
    if (deko === 'zitrone') gar = scheibe(rr - 4, ry - 2, 20, '#f2c418', '#fbe98a');
    else if (deko === 'orange') gar = scheibe(rr - 4, ry - 2, 21, '#f08a1c', '#ffc46b');
    else if (deko === 'limette') gar = scheibe(rr - 4, ry - 2, 18, '#5fae2e', '#c6e98a');
    else if (deko === 'kirsche') gar = `<path d="M${rr - 30} ${ry - 40} Q${rr - 20} ${ry - 20} ${rr - 26} ${ry - 4}" stroke="#5b3a1a" stroke-width="2.5" fill="none"/><circle cx="${rr - 26}" cy="${ry + 4}" r="10" fill="#b3122e"/><circle cx="${rr - 29}" cy="${ry + 1}" r="3" fill="#fff" opacity="0.5"/>`;
    if (deko === 'minze' || d.minze) gar += `<g transform="translate(${(rl + rr) / 2 - 6} ${ry - 4})"><ellipse cx="-10" cy="-8" rx="13" ry="7" transform="rotate(-35 -10 -8)" fill="#3f9b47"/><ellipse cx="10" cy="-12" rx="13" ry="7" transform="rotate(30 10 -12)" fill="#4fb457"/><ellipse cx="0" cy="-20" rx="11" ry="6" transform="rotate(-80 0 -20)" fill="#2f8a3a"/><line x1="0" y1="-6" x2="0" y2="12" stroke="#2f7a33" stroke-width="2"/></g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 354"><defs>`
      + `<radialGradient id="h" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#3a2a22"/><stop offset="0.6" stop-color="#16131a"/><stop offset="1" stop-color="#0a0b12"/></radialGradient>`
      + `<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3328"/><stop offset="1" stop-color="#1c1410"/></linearGradient>`
      + `<linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f}" stop-opacity="0.85"/><stop offset="1" stop-color="${f}"/></linearGradient>`
      + `<radialGradient id="s" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${f}" stop-opacity="0.45"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient></defs>`
      + `<rect width="300" height="354" fill="url(#h)"/>${bokeh}<g transform="translate(0 -34)"><rect y="282" width="300" height="106" fill="url(#t)"/><line x1="0" y1="282" x2="300" y2="282" stroke="#fff" stroke-opacity="0.08"/>`
      + `<ellipse cx="150" cy="292" rx="70" ry="10" fill="url(#s)"/><ellipse cx="150" cy="290" rx="44" ry="5" fill="#000" opacity="0.45"/>`
      + `<path d="${G.fl}" fill="url(#l)"/>${ice}${bl}<line x1="${G.x0 + 2}" y1="${G.top}" x2="${G.x1 - 2}" y2="${G.top}" stroke="#fff" stroke-opacity="0.45" stroke-width="2"/>`
      + `<path d="${G.glas}" fill="#fff" fill-opacity="0.05" stroke="#fff" stroke-opacity="0.75" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
      + `<path d="M${rl + 9} ${ry + 14} L${rl + 13} ${ry + 70}" stroke="#fff" stroke-opacity="0.35" stroke-width="5" stroke-linecap="round"/>`
      + `${gar}</g></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  const BASEN = [
    ['alle', 'Alle Spirituosen', null],
    ['gin', 'Gin', /^gin$/],
    ['vodka', 'Wodka', /vodka|absolut/],
    ['rum', 'Rum', /\brum\b|cacha|malibu|bacardi/],
    ['tequila', 'Tequila & Mezcal', /tequila|mezcal/],
    ['whiskey', 'Whiskey', /whisk|bourbon|scotch|\brye\b/],
    ['brandy', 'Brandy & Cognac', /brandy|cognac|calvados|pisco/],
    ['likoer', 'Likör', /liqueur|schnapps|limoncello|averna|amaro|berliner luft|amaretto|kahlua|baileys|cointreau|triple sec|curacao|frangelico|galliano|campari|aperol|chartreuse|midori|sambuca|jägermeister|goldschl|pimm|suze|licor 43|cynar|ramazzotti|fernet|frangelico|advocaat|drambuie|benedictine|baileys|st\. germain/],
    ['wein', 'Wein & Sekt', /wine|champagne|prosecco|vermouth|port\b|sherry/],
    ['bier', 'Bier & Cider', /^(beer|lager|corona|guinness stout|cider)$/],
    ['ohne', 'Alkoholfrei', 'ohne'],
  ];
  const ZAHL = '(\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d+(?:[.,]\\d+)?)';
  const MRE = new RegExp('^\\s*' + ZAHL + '(?:\\s*-\\s*' + ZAHL + ')?\\s*(.*)$');
  const wert = (t) => t.trim().split(/\s+/).reduce((a, x) => a + (x.includes('/') ? x.split('/')[0] / x.split('/')[1] : parseFloat(x.replace(',', '.'))), 0);
  const BRUCH = [[0.25, '¼'], [0.333, '⅓'], [0.5, '½'], [0.667, '⅔'], [0.75, '¾']];
  const schoen = (v, metrisch) => {
    if (metrisch) { const r = Math.round(v * 2) / 2; return String(r).replace('.', ','); }
    const g = Math.floor(v + 0.02), rest = v - g;
    if (rest < 0.05) return String(g || '');
    const b = BRUCH.find(([x]) => Math.abs(rest - x) < 0.05);
    return b ? (g ? g + ' ' : '') + b[1] : String(Math.round(v * 100) / 100).replace('.', ',');
  };
  const M_RE = new RegExp('(?<![A-Za-zÄÖÜäöüß])(' + Object.keys(MENGEN).sort((a, b) => b.length - a.length).join('|') + ')(?![A-Za-zÄÖÜäöüß])', 'g');
  const wort = (s) => (LANG === 'en' ? s.replace(M_RE, (x) => MENGEN[x]).replace(/(\d),(\d)/g, '$1.$2').replace(/(^|\s)([2-9]|\d+[-–]\d+) (strip|slice|cube|piece|wedge|cup|glass|dash|splash|pinch|sprig)(?=$|\s)/g, (_, a, n, x) => `${a}${n} ${x}${/sh$|ch$|ss$/.test(x) ? 'es' : 's'}`) : s);
  const menge = (m, f) => wort(mengeDe(m, f));
  let ML = false;
  const mengeDe = (m, f) => {
    const s = (m || '').trim(); if (!s) return '';
    const v = /^(Saft von|juice of|Juice of)\s+(\d.*)$/.exec(s); if (v) return v[1] + ' ' + mengeDe(v[2], f);
    const t = s.match(MRE);
    if (!t) return s;
    let a = wert(t[1]), b = t[2] ? wert(t[2]) : null, rest = t[3] || '';
    let met = /^(cl|ml|l)\b/i.test(rest);
    if (/^oz\b/i.test(rest)) { a *= 3; if (b) b *= 3; rest = rest.replace(/^oz\b/i, 'cl'); met = true; }
    a *= f; if (b) b *= f;
    if (ML && met) { const k = /^cl/i.test(rest) ? 10 : /^l/i.test(rest) ? 1000 : 1; a *= k; if (b) b *= k; rest = rest.replace(/^(cl|ml|l)\b/i, 'ml'); }
    return (schoen(a, met) + (b ? '–' + schoen(b, met) : '') + (rest ? ' ' + rest : '')).trim();
  };
  // Flaschen, die man eintragen kann, auch wenn kein Rezept sie namentlich nennt
  const KATALOG = ['Amaro', 'Averna', 'Amaro Montenegro', 'Ramazzotti', 'Amaro Nonino', 'Cynar', 'Fernet Branca', 'Aperol', 'Campari', 'Limoncello',
    'Berliner Luft', 'Jägermeister', 'Sambuca', 'Ouzo', 'Pastis', 'Slivovitz', 'Rakija', 'Williams', 'Marillenschnaps', 'Eierlikör',
    'St-Germain', 'Lillet Blanc', 'Prosecco', 'Ginger beer', 'Ginger ale', 'Tonic water', 'Bitter lemon', 'White rum', 'Spiced rum', 'Bourbon'];
  const norm = (s) => (s || '').toLowerCase().trim();
  // Favoriten und Bewertungen: in einer To-do-Liste (alle Geräte sehen dasselbe) oder nur in diesem Browser
  const SPEICHER = 'barkeeper-card';
  class Merk {
    constructor(liste) { this.liste = liste; this.m = {}; }
    get(id) { return this.m[id] || { fav: false, note: 0 }; }
    _les(t) { try { return decodeURIComponent(t || ''); } catch (e) { return ''; } }
    async laden(hass) {
      if (!this.liste) {
        try { this.m = JSON.parse(localStorage.getItem(SPEICHER) || '{}') || {}; } catch (e) { /* Speicher gesperrt */ }
        return;
      }
      try {
        const r = await hass.callWS({ type: 'todo/item/list', entity_id: this.liste }), m = {};
        (r.items || []).forEach((i) => {
          const t = /^bar:([^;]+);fav=(\d);note=(\d)(?:;txt=(\S*))?/.exec(i.description || '');
          if (t) m[t[1]] = { uid: i.uid, fav: t[2] === '1', note: Number(t[3]), txt: this._les(t[4]) };
        });
        this.m = m;
      } catch (e) { /* Liste fehlt: bleibt leer */ }
    }
    async setzen(hass, id, name, neu) {
      const alt = this.m[id], w = Object.assign({ fav: false, note: 0 }, alt, neu), leer = !w.fav && !w.note && !w.txt;
      if (leer) delete this.m[id]; else this.m[id] = w;
      if (!this.liste) { try { localStorage.setItem(SPEICHER, JSON.stringify(this.m)); } catch (e) { /* Speicher gesperrt */ } return; }
      const ziel = { entity_id: this.liste }, description = `bar:${id};fav=${w.fav ? 1 : 0};note=${w.note}${w.txt ? ';txt=' + encodeURIComponent(w.txt) : ''}`;
      if (leer) { if (alt && alt.uid) await hass.callService('todo', 'remove_item', { item: alt.uid }, ziel); return; }
      if (alt && alt.uid) await hass.callService('todo', 'update_item', { item: alt.uid, description }, ziel);
      else { await hass.callService('todo', 'add_item', { item: name, description }, ziel); await this.laden(hass); }
    }
  }
  const HERZ = (an) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="${an ? '#ff5a6e' : 'none'}" stroke="${an ? '#ff5a6e' : 'currentColor'}" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5C5 15.6 2.5 12.2 2.5 8.6 2.5 5.9 4.6 4 7 4c2 0 3.8 1.1 5 3 1.2-1.9 3-3 5-3 2.4 0 4.5 1.9 4.5 4.6 0 3.6-2.5 7-9.5 11.9z"/></svg>`;
  const WUERFEL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" style="display:block"><rect x="3.500" y="3.500" width="17" height="17" rx="4"/><g fill="currentColor" stroke="none"><circle cx="8.500" cy="8.500" r="1.600"/><circle cx="15.500" cy="8.500" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="8.500" cy="15.500" r="1.600"/><circle cx="15.500" cy="15.500" r="1.600"/></g></svg>';
  const STERNE = (n) => `<div class="sterne" role="group" aria-label="${L('Bewertung')}">${[1, 2, 3, 4, 5].map((i) => `<button data-st="${i}" class="${i <= n ? 'an' : ''}" aria-label="${L(i > 1 ? '{0} Sterne' : '{0} Stern', i)}">★</button>`).join('')}</div>`;
  const CSS_GEM = `
  .herz { flex:none; width:44px; height:44px; border-radius:50%; border:0; background:rgba(255,255,255,0.11); color:#fff; cursor:pointer; display:grid; place-items:center; }
  .dkopf h2 { flex:1; min-width:0; }
  .sterne { display:flex; margin:10px 0 0 -6px; }
  .sterne button { border:0; background:none; color:rgba(255,255,255,0.26); font-size:28px; line-height:1; padding:6px; cursor:pointer; }
  .sterne button.an { color:#ffc94d; }
  .merk { position:absolute; top:8px; left:8px; display:flex; align-items:center; gap:5px; background:rgba(10,14,24,0.72); border-radius:999px; padding:4px 8px; font-size:12px; font-weight:700; color:#ffc94d; }
  .merk svg { width:14px; height:14px; }
  .knopf.rundk { flex:none; width:42px; height:42px; padding:0; display:grid; place-items:center; }`;
  const MARKE = (w) => (w.fav || w.note) ? `<div class="merk">${w.fav ? HERZ(true) : ''}${w.note ? '★ ' + w.note : ''}</div>` : '';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CSS = CSS_GEM + `
  :host { display:block; height:100%; font-family: var(--primary-font-family, 'Exo 2', sans-serif); color:#fff; }
  .wrap { height: calc(100vh - var(--header-height, 56px) - 24px); min-height:420px; color-scheme:dark; border-radius: var(--ha-card-border-radius, 12px);
    background: radial-gradient(120% 90% at 15% 0%, #3a2a3c 0%, rgba(58,42,60,0) 60%), radial-gradient(110% 90% at 100% 100%, #1d3a52 0%, rgba(29,58,82,0) 60%), #131722; display:flex; flex-direction:column; padding:16px 20px 12px; box-sizing:border-box; gap:12px; }
  .glass { background: linear-gradient(165deg, rgba(255,255,255,0.11), rgba(255,255,255,0.045)), rgba(12,18,32,0.34); border:0; box-shadow:0 12px 30px rgba(0,0,0,0.22);
    border-radius: 26px; backdrop-filter: blur(26px) saturate(165%); -webkit-backdrop-filter: blur(26px) saturate(165%); }
  .kopf { display:flex; align-items:center; gap:12px; padding:12px 16px; }
  .titel { font-size:22px; font-weight:600; margin-right:6px; white-space:nowrap; }
  .tabs { display:flex; gap:8px; }
  .tab, .knopf { border:1px solid transparent; background:rgba(255,255,255,0.11); color:#fff; border-radius:999px;
    padding:9px 16px; font: inherit; font-size:14px; letter-spacing:.03em; cursor:pointer; white-space:nowrap; }
  .tab.an { background: rgba(100,210,255,0.22); border-color: rgba(100,210,255,0.7); box-shadow: 0 0 14px rgba(100,210,255,0.35); }
  .knopf.gold { background: rgba(255,184,77,0.18); border-color: rgba(255,184,77,0.6); }
  .suche { flex:1; min-width:120px; background: rgba(255,255,255,0.11); border:1px solid transparent; border-radius:999px;
    color:#fff; padding:9px 16px; font: inherit; font-size:14px; outline:none; }
  .sfeld { position:relative; flex:1; min-width:120px; display:flex; } .sfeld .suche { width:100%; min-width:0; padding-right:44px; }
  .sweg { position:absolute; right:0; top:0; bottom:0; width:44px; padding:0; border:0; background:none; color:rgba(255,255,255,0.75); font-size:15px; line-height:1; cursor:pointer; } .sweg[hidden] { display:none; }
  .wrap { position:relative; }
  .fdecke { position:fixed; inset:0; z-index:8; } .fpanel { position:absolute; z-index:9; right:20px; width:min(680px, calc(100% - 40px)); box-sizing:border-box; display:flex; flex-direction:column; overflow:hidden;
    border-radius:24px; background:#1a2233; box-shadow:0 18px 50px rgba(0,0,0,0.55); animation:fauf .16s ease-out; } .fdecke[hidden], .fpanel[hidden] { display:none; }
  @keyframes fauf { from { opacity:0; transform:translateY(-8px); } }
  .finhalt { overflow-y:auto; overscroll-behavior:contain; padding:16px 18px 6px; -webkit-overflow-scrolling:touch; }
  .filter { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
  .ffuss { display:flex; justify-content:flex-end; gap:10px; padding:10px 18px 16px; }
  .knopf[data-a=filter].an { background:rgba(255,184,77,0.22); border-color:rgba(255,184,77,0.75); } .ftext { display:inline-block; max-width:130px; overflow:hidden; text-overflow:ellipsis; vertical-align:bottom; }
  .fchip { flex:none; border:1px solid transparent; background:rgba(255,255,255,0.11); color:#fff; border-radius:999px; padding:7px 14px; font:inherit; font-size:13.5px; cursor:pointer; white-space:nowrap; }
  .gtitel { font-size:13px; opacity:.65; margin:0 2px 8px; } .fchip:disabled { opacity:.35; }
  .ers { display:block; margin-top:3px; font-size:12.5px; color:#7ff0a0; } .paar { display:inline-flex; gap:6px; } .chip.nach { background:rgba(255,184,77,0.2); border-color:rgba(255,184,77,0.7); }
  .toast.hoch { bottom:calc(122px + env(safe-area-inset-bottom, 0px)); }
  .toast button { margin-left:12px; border:0; border-radius:999px; padding:5px 12px; font:inherit; font-size:13px; background:rgba(0,43,12,0.85); color:#fff; cursor:pointer; }
  .fchip.an { background: rgba(255,184,77,0.22); border-color: rgba(255,184,77,0.75); }
  .portion { margin-top:16px; padding:12px 14px; border-radius:16px; background:rgba(255,255,255,0.06); border:1px solid transparent; }
  .portion .pl { display:flex; justify-content:space-between; font-size:14px; margin-bottom:8px; }
  .portion input { -webkit-appearance:none; appearance:none; width:100%; height:32px; margin:0; background:none; cursor:pointer; }
  .portion input::-webkit-slider-runnable-track { height:6px; border-radius:6px; border:0; background:linear-gradient(90deg, #ffb84d var(--f,0%), rgba(255,255,255,0.22) var(--f,0%)); }
  .portion input::-webkit-slider-thumb { -webkit-appearance:none; appearance:none; width:26px; height:26px; margin-top:-10px; border-radius:50%; border:0; background:#fff; box-shadow:0 2px 8px rgba(0,0,0,0.45); }
  .portion .skala { display:flex; justify-content:space-between; font-size:12px; opacity:.6; padding:0 9px; }
  .zahl { opacity:.65; margin-left:4px; }
  .raster { flex:1; min-height:0; overflow-y:auto; display:flex; flex-wrap:wrap; gap:12px; align-content:flex-start; align-items:flex-start;
    padding: 2px 2px 20px; -webkit-overflow-scrolling: touch; }
  .karte { box-sizing:border-box; position:relative; flex:none; width:var(--kw, 150px); height:var(--kh, 177px); border-radius:18px; overflow:hidden; cursor:pointer; border:1px solid transparent;
    background:#111827; }
  .karte img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; display:block; }
  .karte .verlauf { position:absolute; inset:0; background: linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.88) 100%); }
  .karte .name { position:absolute; left:10px; right:10px; bottom:28px; font-size:15px; font-weight:600; line-height:1.15;
    overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
  .karte .info { position:absolute; left:10px; right:10px; bottom:9px; font-size:11.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .ok { color:#30d158; } .fehlt { color:#ffb84d; } .leer { color: rgba(255,255,255,0.55); }
  .marke { position:absolute; top:8px; right:8px; background: rgba(48,209,88,0.9); color:#002b0c; font-size:11px; font-weight:700;
    border-radius:999px; padding:3px 8px; }
  .wrap.klar { background:none; }
  @media (max-width: 1280px) { .kopf { gap:8px; } .tabs { gap:6px; } .tab, .knopf { padding:9px 13px; } .sfeld { min-width:100px; } }
  @media (max-width: 1000px) { .kopf { flex-wrap:wrap; } .sfeld { order:5; flex-basis:100%; } }
  @media (max-width: 700px) {
    .wrap { padding:10px; } .fpanel { right:10px; width:calc(100% - 20px); } .kopf { padding:10px; gap:8px; border-radius:20px; } .tabs { order:4; flex-basis:100%; overflow-x:auto; scrollbar-width:none; }
    .tab, .knopf { padding:9px 12px; } .overlay { padding:8px; } .dialog { max-height:calc(100vh - 16px); border-radius:20px; }
    .dinhalt { flex-direction:column; padding:14px; } .dbild { width:100%; position:static; } .dbild img { width:100%; height:240px; }
    .dkopf h2 { font-size:20px; } .zutat { flex-wrap:wrap; }
  }
  .hinweis { width:100%; text-align:center; padding:40px 20px; opacity:.75; font-size:16px; line-height:1.5; }
  .overlay { position:fixed; inset:0; z-index:20; background: rgba(4,8,16,0.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    display:flex; align-items:center; justify-content:center; padding:24px; box-sizing:border-box; }
  .dialog { width:min(980px, 100%); max-height: calc(100vh - 48px); overflow:hidden; display:flex; flex-direction:column;
    background: linear-gradient(135deg, rgba(30,38,56,0.92), rgba(14,18,28,0.94)); border:1px solid transparent; border-radius:26px; }
  .dkopf { display:flex; align-items:center; justify-content:space-between; padding:16px 20px; border-bottom:1px solid rgba(255,255,255,0.08); gap:12px; }
  .dkopf h2 { margin:0; font-size:24px; font-weight:500; }
  .zu { flex:none; width:40px; height:40px; border-radius:50%; border:1px solid rgba(255,255,255,0.2); background:rgba(255,255,255,0.08); color:#fff; font-size:20px; cursor:pointer; }
  .dinhalt { display:flex; gap:22px; padding:20px; overflow-y:auto; }
  .dbild { width:300px; flex:none; align-self:flex-start; position:sticky; top:0; }
  .knopf[data-nochmal] { flex:none; display:inline-flex; align-items:center; gap:8px; white-space:nowrap; }
  .dbild img { width:300px; height:300px; object-fit:cover; border-radius:20px; display:block; }
  .meta { margin-top:12px; font-size:13px; opacity:.8; line-height:1.6; }
  .drechts { flex:1; min-width:0; }
  .zutat { display:flex; align-items:center; gap:10px; padding:9px 0; border-bottom:1px solid rgba(255,255,255,0.07); font-size:15px; }
  .zutat .sym { width:22px; text-align:center; font-weight:700; }
  .zutat .zn { flex:1; } .zutat .mass { opacity:.7; font-size:13px; margin-right:6px; white-space:nowrap; }
  .still { opacity:.55; background:none; border-color:rgba(255,255,255,0.22); }
  .klein { padding:6px 12px; font-size:12.5px; }
  h3 { font-size:13px; letter-spacing:.16em; text-transform:uppercase; opacity:.65; margin:18px 0 8px; font-weight:600; }
  .anleitung { font-size:17px; line-height:1.55; white-space:pre-wrap; }
  .aktionen { display:flex; gap:10px; margin-top:14px; flex-wrap:wrap; }
  .chips { display:flex; flex-wrap:wrap; gap:8px; }
  .chip { border:1px solid transparent; background:rgba(255,255,255,0.11); color:#fff; border-radius:999px; padding:8px 12px;
    font: inherit; font-size:13.5px; cursor:pointer; }
  .chip.hab { background: rgba(48,209,88,0.18); border-color: rgba(48,209,88,0.6); }
  .chip .x { margin-left:8px; opacity:.7; }
  .chip small { opacity:.6; margin-left:4px; }
  .inv { padding:16px 20px 22px; overflow-y:auto; }
  .eingabe { display:flex; gap:10px; margin-bottom:6px; }
  .kaufzeile { display:flex; align-items:center; gap:14px; padding:12px 0; border-bottom:1px solid rgba(255,255,255,0.07); }
  .kaufzeile .nr { flex:none; width:34px; height:34px; border-radius:50%; display:grid; place-items:center; background:rgba(255,184,77,0.2); color:#ffcf8a; font-weight:700; }
  .kaufzeile .wt { flex:1; min-width:0; } .kaufzeile b { font-size:17px; font-weight:600; }
  .kaufzeile small { display:block; font-size:13px; opacity:.7; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .kaufzeile .plus { flex:none; font-size:15px; font-weight:600; color:#7ff0a0; white-space:nowrap; }
  .bilanz { font-size:16px; line-height:1.5; margin:0 0 6px; } .bilanz b { color:#7ff0a0; }
  .los { width:100%; display:flex; align-items:center; justify-content:center; gap:10px; border:0; border-radius:18px; padding:15px 18px; font:inherit; font-size:17px; font-weight:600; background:#fff; color:#10141f; cursor:pointer; }
  .notiz { margin-top:10px; font-size:14px; line-height:1.45; color:#ffcf8a; white-space:pre-wrap; overflow-wrap:anywhere; }
  .mix { position:fixed; inset:0; z-index:40; background:#0b101c; display:flex; flex-direction:column; gap:14px; box-sizing:border-box; padding:calc(22px + env(safe-area-inset-top, 0px)) 30px calc(24px + env(safe-area-inset-bottom, 0px)); }
  .mix .oben { display:flex; align-items:center; gap:16px; } .mix .oben b { flex:1; min-width:0; font-size:20px; font-weight:500; opacity:.8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .mix .nr { font-size:16px; opacity:.7; white-space:nowrap; }
  .mix .zahler { display:flex; align-items:center; gap:4px; background:rgba(255,255,255,0.1); border-radius:999px; padding:4px; font-size:16px; white-space:nowrap; } .mix .zahler button { width:44px; height:44px; border:0; border-radius:50%; background:rgba(255,255,255,0.12); color:#fff; font:inherit; font-size:22px; line-height:1; cursor:pointer; } .mix .zahler button:disabled { opacity:.3; } .mix .zahler span { min-width:78px; text-align:center; }
  .mix .balken { flex:none; height:5px; border-radius:5px; background:rgba(255,255,255,0.13); overflow:hidden; } .mix .balken i { display:block; height:100%; border-radius:5px; background:#ffb84d; transition:width .3s; }
  .mix .mitte { flex:1; min-height:0; overflow-y:auto; display:flex; -webkit-overflow-scrolling:touch; } .mix .mitte > div { margin:auto; width:100%; max-width:980px; text-align:center; }
  .mix .gross { font-size:96px; font-weight:600; line-height:1.08; letter-spacing:-.01em; overflow-wrap:anywhere; } .mix .gross.wort { font-size:68px; } .mix .was { font-size:44px; font-weight:500; line-height:1.2; margin-top:8px; }
  .mix .wohin { font-size:24px; line-height:1.4; opacity:.72; margin-top:14px; } .mix .satz { font-size:var(--sg, 40px); line-height:1.35; } .mix .rat { font-size:19px; line-height:1.4; color:#7ff0a0; margin-top:18px; } .mix .rat.tipp { color:#ffcf8a; }
  .mix .teile { display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:24px; } .mix .teile span { background:rgba(255,255,255,0.10); border-radius:999px; padding:10px 18px; font-size:21px; } .mix .teile b { color:#ffcf8a; font-weight:600; margin-right:7px; } .mix .teile .weg { opacity:.55; }
  .mix .uhr { margin-top:28px; border:0; border-radius:999px; padding:18px 34px; min-width:280px; font:inherit; font-size:26px; font-weight:600; font-variant-numeric:tabular-nums; background:rgba(255,184,77,0.2); color:#ffcf8a; cursor:pointer; } .mix .uhr.an { background:#ffb84d; color:#2b1a00; } .mix .uhr.aus { background:rgba(48,209,88,0.9); color:#002b0c; }
  .mix .unten { display:grid; grid-template-columns:1fr 2fr; gap:14px; } .mix .unten button { height:76px; border:0; border-radius:24px; font:inherit; font-size:23px; font-weight:600; background:rgba(255,255,255,0.13); color:#fff; cursor:pointer; } .mix .unten button.w { background:#fff; color:#10141f; } .mix .unten button:disabled { opacity:.35; }
  .mix .sterne { justify-content:center; margin:18px 0 0; } .mix .sterne button { font-size:46px; padding:8px; } .mix textarea { display:block; width:100%; max-width:620px; margin:20px auto 0; box-sizing:border-box; border:0; border-radius:18px; background:rgba(255,255,255,0.1); color:#fff; font:inherit; font-size:18px; line-height:1.4; padding:14px 18px; resize:none; outline:none; }
  .mix .leerz { display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:12px; } .mix .leerz button { border:0; border-radius:999px; padding:11px 18px; font:inherit; font-size:17px; background:rgba(255,255,255,0.11); color:#fff; cursor:pointer; } .mix .leerz button:disabled { background:rgba(48,209,88,0.2); color:#7ff0a0; } .mix .frage { margin-top:26px; font-size:18px; opacity:.7; }
  @media (max-width:700px), (max-height:560px) { .mix { padding:calc(14px + env(safe-area-inset-top, 0px)) 16px calc(16px + env(safe-area-inset-bottom, 0px)); } .mix .oben { gap:8px; flex-wrap:wrap; } .mix .oben b { font-size:17px; } .mix .nr { order:5; flex-basis:100%; font-size:14px; } .mix .zahler span { min-width:64px; font-size:14px; } .mix .zahler button { width:40px; height:40px; }
    .mix .gross { font-size:62px; } .mix .gross.wort { font-size:42px; } .mix .was { font-size:28px; } .mix .wohin { font-size:18px; } .mix .satz { font-size:min(var(--sg, 40px), 25px); } .mix .teile span { font-size:16px; padding:8px 14px; } .mix .rat { font-size:16px; } .mix .uhr { font-size:21px; padding:15px 24px; min-width:220px; margin-top:20px; } .mix .unten button { height:62px; font-size:19px; border-radius:20px; } .mix .sterne button { font-size:38px; padding:6px; } }
  .toast { position:fixed; left:50%; bottom:28px; transform:translateX(-50%); z-index:50; background: rgba(48,209,88,0.95); color:#002b0c;
    padding:10px 18px; border-radius:999px; font-weight:600; font-size:14px; }
  `;

  // Reine Dekoration (Schale, Scheibe, Minzzweig, Kirsche, Olive, Muskat zum Bestaeuben): Cocktail gilt auch ohne sie als mixbar
  const DEKO_NIE = '16986 13024 12752 12944 12988 12748 178313'.split(' ');
  const DEKO_ID = { 17836: /mint/, 17182: /lavender/, 11408: /^orange$/, 11417: /^orange$/, 11580: /^orange$/, 12093: /^orange$/, 12402: /^orange$/, 17197: /^orange$/, 12067: /^(orange|lemon)$/, 12071: /^lemon$/, 11844: /^lemon$/, 14594: /^lemon$/, 15691: /^lemon$/, 11433: /^pineapple$/, 12766: /^lime$/, 17255: /^lime$/, 178342: /^lime$/, 11320: /^lime$/, 11418: /^(pineapple|strawberries)$/, 17239: /blackberries/, 178315: /^(cucumber|lemon)$/ };
  const istDeko = (d, n, m) => {
    n = norm(n); m = norm(m);
    if (DEKO_NIE.includes(d.id) || /saft/.test(m)) return false;
    if (/garnieren|für den rand|garnish|for the rim/.test(m) || /peel$|spiral$|^nutmeg$/.test(n)) return true;
    if (/^(maraschino cherry|cherry|cherries|olive)$/.test(n)) return !/cl|ml/.test(m);
    if (/scheibe|spalte|zweig|streifen|slice|wedge|sprig|strip|twist/.test(m) && /^(blood orange|orange|lemon|lime|pineapple|apple|cucumber|mint|rosemary|ginger)$/.test(n)) return true;
    return !!(DEKO_ID[d.id] && DEKO_ID[d.id].test(n));
  };
  // ---- Alkohol, Geschmack und Ersatz: aus Zutaten und Mengen geschätzt
  const VOL = [[/everclear|grain alcohol/, 95], [/151|overproof/, 75], [/absinthe/, 60], [/green chartreuse/, 55], [/yellow chartreuse/, 43], [/root beer|ginger beer|vinegar|sirup of roses|extract|flavoring|essence/, 0],
    [/sloe gin/, 26], [/malibu|coconut liqueur/, 21], [/(apricot|cherry|peach|blackberry|coffee) brandy|heering/, 24], [/southern comfort/, 35], [/bitters/, 45],
    [/vodka|absolut|\bgin\b|\brum\b|tequila|mezcal|whisk|bourbon|scotch|\brye\b|brandy|cognac|cacha|pisco|applejack|jack daniel|crown royal|jim beam|johnnie|wild turkey|yukon|slivovitz|rakija|williams|marillenschnaps|bacardi|añejo/, 40],
    [/pastis|ricard|pernod|ouzo|sambuca|anis|goldschl|cointreau|grand marnier|drambuie|benedictine|galliano|fernet/, 39], [/jägermeister|jagermeister/, 35], [/triple sec|curacao/, 28], [/campari/, 25], [/aperol/, 11], [/cynar|suze/, 16],
    [/averna|amaro|ramazzotti|limoncello|licor 43|amaretto/, 29], [/pimm/, 25], [/berliner luft|baileys|irish cream|advocaat/, 17], [/vermouth|lillet|dubonnet/, 16], [/^(ruby )?port|sherry/, 18],
    [/kahlua|tia maria|frangelico|midori|chambord|passoa|pisang|st[. -]*germain|creme de|liqueur|schnapps|hot damn|firewater|apfelkorn/, 20], [/wine|^rose$|champagne|prosecco|^sekt/, 12], [/beer|lager|corona|guinness|cider|^zima/, 5]];
  const volVon = (n) => { n = norm(n); const x = VOL.find((v) => v[0].test(n)); return x ? x[1] : 0; };
  const SPRUDEL = /cola|soda|tonic|sprite|7-up|lemonade|limeade|ginger ale|ginger beer|root beer|dr\. pepper|surge|mountain dew|fresca|bitter lemon|champagne|prosecco|sekt|beer|lager|corona|guinness|cider|zima|sarsap|russchian/;
  // Menge in cl; ohne Angabe: Auffüller 10 cl, sonst 0
  const clVon = (n, m) => {
    n = norm(n); m = norm(m).replace(/^(saft von|juice of)\s*/, ''); const t = m.match(MRE);
    if (!t) return SPRUDEL.test(n) || /soda water|club soda|carbonated|auffüll|top up/.test(n + ' ' + m) ? 10 : /cream$/.test(n) && !/garnier|garnish/.test(m) ? 3 : 0;
    const v = t[2] ? (wert(t[1]) + wert(t[2])) / 2 : wert(t[1]), e = t[3] || '';
    const f = [[/^cl\b/, 1], [/^ml\b/, 0.1], [/^l\b/, 100], [/^oz\b/, 3], [/^(tl|tsp)\b/, 0.5], [/^(el|tbsp)\b/, 1.5], [/^(spritzer|dash|tropfen)/, 0.1], [/^(schuss|splash)/, 2], [/^(tasse|cup)/, 20], [/^(glas|glass)/, 15], [/^(teil|part)/, 3], [/^(flasche|bottle)/, 70], [/^(dose|can)\b|^dosen/, 33], [/^(shot|jigger)/, 4.5], [/^kugel|^scoop/, 5]].find((x) => x[0].test(e));
    if (f) return v * f[1];
    if (/^saft|^juice/.test(e) || /(lemon|lime) juice/.test(n)) return v * 3;
    return /^(egg|lemon$|lime$)/.test(n) ? v * 3 : /^\s*\d\/\d\s*$/.test(m) && volVon(n) ? v * 10 : 0;
  };
  const GESCHMACK = [['sauer', 'Sauer'], ['suess', 'Süß'], ['bitter', 'Bitter'], ['cremig', 'Cremig'], ['fruchtig', 'Fruchtig'], ['prickelnd', 'Prickelnd'], ['heiss', 'Heiß'], ['leicht', 'Leicht'], ['stark', 'Stark']];
  const profil = (d) => {
    const x = { ges: 0, alk: 0, sauer: 0, suess: 0, bitter: 0, cremig: 0, fruchtig: 0, prickelnd: 0 };
    d.ing.forEach(([n0, m], i) => {
      const n = norm(n0), v = clVon(n0, m); if (!v || d.dk[i] || /^ice\b(?!.*cream)|eiswürfel/.test(n)) return;
      const a = volVon(n); if (!/^(sugar|zucker)/.test(n)) x.ges += v; x.alk += v * a / 100;
      if (/(lemon|lime)( juice)?$|sweet and sour|sour mix/.test(n)) x.sauer += v; else if (/grapefruit juice|cranberry/.test(n)) x.sauer += v * 0.35;
      if (/syrup|sirup|grenadine|sugar|zucker|honey|agave|falernum|cordial|cream of coconut|condensed milk|kool|jello|ice-cream|sherbet/.test(n)) x.suess += v * 1.2;
      else if (/liqueur|creme de|schnapps|amaretto|triple sec|curacao|cointreau|kahlua|baileys|irish cream|limoncello|malibu|midori|chambord|frangelico|galliano|passoa|pisang|berliner luft|heering|(apricot|cherry|peach|blackberry) brandy|port|advocaat|licor 43|germain|southern comfort|drambuie/.test(n)) x.suess += v * 0.5;
      else if (/cola|sprite|7-up|lemonade|soda$|root beer|dr\. pepper|surge|mountain|ginger/.test(n) && !/soda water|club soda|carbonated/.test(n)) x.suess += v * 0.18; else if (/juice|nectar|punch/.test(n) && !/lemon|lime|grapefruit|tomato/.test(n)) x.suess += v * 0.15;
      if (/campari|averna|amaro|fernet|cynar|suze|ramazzotti|coffee|espresso|guinness/.test(n) && !/liqueur|brandy/.test(n)) x.bitter += v; else if (/aperol/.test(n)) x.bitter += v * 0.6; else if (/tonic|bitter lemon/.test(n)) x.bitter += v * 0.2; else if (/bitters/.test(n)) x.bitter += v * 2;
      if (/cream(?! de)|milk|baileys|yoghurt|yogurt|advocaat|egg yolk/.test(n) && !/creme de|cream soda/.test(n)) x.cremig += v;
      if ((/juice|nectar|fruit|mango|kiwi|papaya|banana|berr/.test(n) && !/lemon|lime|tomato/.test(n))) x.fruchtig += v;
      if (SPRUDEL.test(n) && !/pink lemonade|limeade/.test(n) || /soda water|club soda|carbonated/.test(n)) x.prickelnd += v;
    });
    const t = norm(d.de || d.en), g = new Set(), q = (k) => (x.ges ? x[k] / x.ges : 0);
    const wasser = d.s !== undefined ? [1, 1.08, 1.22][d.s] : /shake|rührglas|kalt rühren|mixing glass|stir until/.test(t) ? 1.22 : /eis\b|\bice\b/.test(t) ? 1.08 : 1;
    d.vol = d.alc === 'Non alcoholic' ? 0 : x.ges && x.alk ? Math.round(x.alk / (x.ges * wasser) * 100) : null;
    if (q('sauer') >= 0.13) g.add('sauer'); if (q('suess') >= 0.17 && q('suess') > q('sauer') * 0.9) g.add('suess'); if (q('bitter') >= 0.1) g.add('bitter'); if (q('cremig') >= 0.13) g.add('cremig');
    if (q('fruchtig') >= 0.25) g.add('fruchtig'); if (q('prickelnd') >= 0.25) g.add('prickelnd');
    if (d.h !== undefined ? d.h : /heiß|erhitz|\bhot\b|heat /.test(t) && !/ice-cream/.test(d.ing.map(([n]) => norm(n)).join()) && !/kalte milch|cold milk|abkühl|kalt stellen|kühlen lassen|cool|chill|ziehen lassen und kalt/.test(t) && !d.ing.some(([n]) => /^ice( cubes)?$/i.test(n))) g.add('heiss');
    if (d.vol !== null && d.vol > 0 && d.vol <= 9) g.add('leicht'); if (d.vol >= 22) g.add('stark');
    d.ges = g;
  };
  const STAERKE = (v) => (v <= 9 ? 'leicht' : v < 22 ? 'mittel' : 'stark');
  // Schlüssel der fehlenden Zutat: womit es auch geht, jeweils mit kurzem Hinweis
  const ERSATZ = { bluecuracao: ['orangenlikoer|ohne die blaue Farbe'], orangenlikoer: ['bluecuracao|der Drink wird blau'], 'limette/saft': ['zitrone/saft|etwas milder'], limette: ['zitrone|etwas milder'], 'zitrone/saft': ['limette/saft|etwas herber'], zitrone: ['limette|etwas herber'],
    limecordial: ['limette/saft|mit etwas Zucker'], sourmix: ['zitrone/saft|mit Zucker', 'limette/saft|mit Zucker'], wodka: ['gin|kräftiger im Geschmack', 'rum/weiss|etwas süßer'], gin: ['wodka|viel milder'], 'rum/weiss': ['cachaca|etwas grasiger', 'wodka|milder'], 'rum/braun': ['rum|leichter'], 'rum/gold': ['rum|'], rum: ['cachaca|etwas grasiger'], rumspiced: ['rum|mit einer Prise Zimt'], overproof: ['rum|weniger stark'], bacardilimon: ['rum/weiss|mit etwas Zitrone'], cachaca: ['rum/weiss|'], kokoslikoer: ['rum/weiss|mit etwas Kokoscreme'],
    tequila: ['mezcal|rauchiger'], mezcal: ['tequila|ohne den Rauch'], islay: ['whisky/scotch|weniger rauchig', 'whisky|ohne den Rauch'], 'weinbrand/cognac': ['weinbrand|', 'whisky|anderer Charakter'], weinbrand: ['whisky|anderer Charakter'], apfelbrand: ['weinbrand|'], pisco: ['weinbrand|', 'tequila|anderer Charakter'], southerncomfort: ['whisky|mit etwas Pfirsichlikör'], yukonjack: ['whisky|mit etwas Honig'], drambuie: ['whisky/scotch|mit etwas Honig', 'whisky|mit etwas Honig'], benedictine: ['drambuie|'],
    campari: ['aperol|milder und süßer'], aperol: ['campari|viel bitterer, nimm die Hälfte'], amaro: ['jaegermeister|würziger', 'fernet|viel bitterer, nimm die Hälfte'], fernet: ['amaro|milder'], jaegermeister: ['amaro|bitterer'], 'wermut/trocken': ['lillet|etwas süßer', 'sherry|nussiger', 'wein/weiss|leichter'], 'wermut/rot': ['dubonnet|', 'portwein|süßer', 'amaro|bitterer'], lillet: ['wermut/trocken|trockener', 'wein/weiss|leichter'], dubonnet: ['wermut/rot|'], portwein: ['wermut/rot|würziger'], sherry: ['wermut/trocken|'], pimms: ['wermut/rot|mit etwas Gin'],
    amaretto: ['haselnusslikoer|', 'mandelsirup|ohne Alkohol, süßer'], haselnusslikoer: ['amaretto|'], mandelsirup: ['amaretto|mit Alkohol'], kaffeelikoer: ['kaffee|stark und mit Zucker'], kakaolikoer: ['schokosirup|ohne Alkohol, nimm die Hälfte'], schokosirup: ['kakaolikoer|mit Alkohol'], irishcream: ['sahne|mit etwas Whiskey und Zucker'], himbeerlikoer: ['cassis|', 'brombeerlikoer|', 'himbeersirup|ohne Alkohol', 'kirschlikoer|', 'grenadine|ohne Alkohol, süßer'], himbeersirup: ['grenadine|', 'himbeerlikoer|mit Alkohol'], grenadine: ['himbeersirup|', 'kirschlikoer|mit Alkohol'], cassis: ['himbeerlikoer|', 'brombeerlikoer|', 'kirschlikoer|', 'johannisbeersirup|ohne Alkohol'], johannisbeersirup: ['cassis|mit Alkohol', 'grenadine|'], brombeerlikoer: ['cassis|', 'himbeerlikoer|', 'kirschlikoer|'], kirschlikoer: ['cassis|', 'himbeerlikoer|', 'grenadine|ohne Alkohol, süßer'], maraschino: ['kirschlikoer|färbt rot'], erdbeerlikoer: ['himbeerlikoer|', 'kirschlikoer|'], sloegin: ['kirschlikoer|süßer'], pfirsichlikoer: ['marillenlikoer|'], marillenlikoer: ['pfirsichlikoer|'],
    holunderlikoer: ['holundersirup|ohne Alkohol, süßer'], holundersirup: ['holunderlikoer|mit Alkohol'], anislikoer: ['ouzo|', 'pastis|'], pastis: ['ouzo|', 'anislikoer|süßer', 'absinth|stärker'], absinth: ['pastis|', 'ouzo|'], ouzo: ['anislikoer|', 'pastis|'], minzlikoer: ['minzsirup|ohne Alkohol'], minzsirup: ['minzlikoer|mit Alkohol'], 'licor 43': ['galliano|', 'vanillesirup|ohne Alkohol'], galliano: ['licor 43|'], vanillesirup: ['vanille|mit Zucker'], falernum: ['mandelsirup|mit etwas Limette'], limoncello: ['orangenlikoer|mit etwas Zitrone'],
    drpepper: ['cola|'], rootbeer: ['cola|'], mountaindew: ['zitronenlimo|'], pinklemonade: ['zitronenlimo|'], zitronenlimo: ['pinklemonade|'], limettenlimo: ['zitronenlimo|'], grapefruitlimo: ['zitronenlimo|mit etwas Grapefruitsaft'], tonic: ['bitterlemon|süßer'], bitterlemon: ['tonic|mit etwas Zitrone'], russchian: ['tonic|'], gingerbeer: ['gingerale|milder'], gingerale: ['gingerbeer|schärfer'], cider: ['apfelsaft|ohne Alkohol'], stout: ['bier|leichter'], 'wein/rose': ['wein/weiss|'],
    cranberrysaft: ['granatapfelsaft|', 'kirschsaft|'], granatapfelsaft: ['cranberrysaft|', 'kirschsaft|'], kirschsaft: ['cranberrysaft|'], grapefruitsaft: ['orange/saft|süßer'], maracujasaft: ['ananas/saft|', 'orange/saft|'], pfirsichnektar: ['marillennektar|', 'orange/saft|'], marillennektar: ['pfirsichnektar|', 'orange/saft|'], fruchtsaft: ['orange/saft|', 'ananas/saft|'], fruchtpunsch: ['cranberrysaft|', 'ananas/saft|'], 'ananas/saft': ['orange/saft|weniger süß'], 'orange/saft': ['ananas/saft|süßer'], 'blutorange': ['orange|'],
    honig: ['agavendicksaft|', 'ahornsirup|'], agavendicksaft: ['honig|'], ahornsirup: ['honig|'], sahne: ['milch|weniger cremig', 'kokosmilch|schmeckt nach Kokos'], milch: ['sahne|mit Wasser verdünnt'], kokoscreme: ['kokosmilch|mit Zucker'], kokosmilch: ['kokoscreme|süßer'], orangenbitter: ['angostura|würziger'], angostura: ['orangenbitter|', 'peychaud|'], peychaud: ['angostura|'], pfirsichbitter: ['angostura|'], eistee: ['tee|gekühlt'], heisseschokolade: ['kakao|mit heißer Milch'] };
  // ---- Schritt für Schritt: aus Zutaten und Zubereitung einzelne Schritte machen. Nur Sätze, die ganz verstanden werden,
  // werden zerlegt; alle anderen bleiben wörtlich stehen und zeigen dazu die Mengen der genannten Zutaten.
  const W_SATZ = /(?<=[a-zäöüß\d)”“"]{2}[.!])\s+(?=[A-ZÄÖÜ\d])/;
  const W_VOK = LANG === 'en'
    ? /^(a|an|the|of|in|into|on|over|to|up|with|and|then|first|again|without|fill|filled|add|pour|put|top|stir|stirred|briefly|gently|slowly|carefully|once|everything|until|cold|well|chilled|pre|ice|fresh|crushed|cubes|lots|plenty|shake|shaken|hard|vigorously|shortly|dry|strain|mixing|glass|glasses|highball|collins|old|fashioned|cocktail|martini|wine|margarita|sour|hurricane|champagne|flute|coupe|nick|nora|tumbler|tall|large|small|big|shot|copper|mug|balloon|beer|blend|blender|smooth|creamy|serving|strong|starter|fine|sieve|through|splash|dash|some|bit|top|then|finally|both|all|ingredients|remaining|other|together|it|build)$/
    : /^(ein|eine|einen|einem|der|die|das|den|dem|in|ins|im|auf|mit|und|dann|erst|zuerst|noch|einmal|ohne|viel|frisches|frischem|eis|crushed|füllen|hineingeben|hinein|geben|gießen|dazu|dazugeben|dazugießen|darübergießen|auffüllen|aufgießen|umrühren|rühren|verrühren|kurz|langsam|vorsichtig|vorsichtig|gut|ruhig|kräftig|sehr|kalt|kalte|kalten|kaltem|kalter|eiskaltem|eiskalten|gekühltes|gekühlter|gekühlte|vorgekühltes|vorgekühlte|vorgekühlten|shaken|shake|dry|abseihen|rührglas|glas|longdrinkglas|highballglas|collinsglas|cocktailglas|martiniglas|weinglas|margaritaglas|sourglas|hurricane|sektflöte|tumbler|coupe|schale|nick|nora|shotglas|bierglas|kupferbecher|ballonglas|hohes|großes|kleines|mixer|glatt|mixen|cremig|beide|beides|alle|alles|zutaten|übrigen|restlichen|andere|durchrühren|hineinseihen|toppen|durch|feines|sieb|zum|schluss|boden|unten|oben|nach|vom|her|von|starken|leicht|sofort|dazu|gefülltes|coupeglas|einfach|zusammen|hineingießen|schuss|etwas|zügig|anschließend)$/;
  const W_SYN = [[/^(whisky|bourbon|rye|scotch|southerncomfort)/, 'whiskey whisky'], [/^zitronenlimo|^pinklemonade/, 'limonade zitronenlimonade lemonade soda sprite'], [/^cola/, 'cola coke'], [/^wein\//, 'wein wine rotwein weißwein'], [/^sekt|^champagner|^prosecco/, 'champagner champagne prosecco sekt'], [/^bier|^stout/, 'bier beer'], [/bitter$|^angostura|^peychaud/, 'bitter bitters'],
    [/^zitrone(\/|$)/, 'zitronensaft zitrone lemon'], [/^limette(\/|$)/, 'limettensaft limette lime'], [/^orange\/saft/, 'orangensaft orange'], [/^kaffeelikoer|^kahlua/, 'kaffeelikör kahlúa kahlua'], [/^irishcream/, 'baileys'], [/^schokosirup/, 'schokosirup schokoladensirup'], [/^kakaolikoer/, 'schokolikör schokoladenlikör cacao'], [/^sahne/, 'sahne schlagsahne cream'], [/^tonic/, 'tonic'], [/^overproof/, 'rum'], [/^vanille/, 'vanille vanilla'], [/^ei$|^ei\//, 'ei eier eigelb eigelbe egg eggs'],
    [/^wermut/, 'wermut vermouth'], [/^rum/, 'rum'], [/^tequila/, 'tequila'], [/^weinbrand/, 'brandy weinbrand cognac'], [/^minze/, 'minze mint'], [/^tee|^eistee/, 'tee tea'], [/^kaffee$/, 'kaffee coffee espresso']];
  const W_MEHR = [[/^irishcream|baileys/, 'irish cream'], [/^kaffeelikoer|kahlua/, 'coffee liqueur;kaffeelikör'], [/maraschino liqueur/, 'maraschino'], [/^chartreuse|chartreuse$/, 'chartreuse'], [/green chartreuse/, 'chartreuse green'], [/yellow chartreuse/, 'chartreuse yellow'], [/malibu/, 'coconut rum;kokosrum'], [/^limecordial/, 'lime juice cordial'], [/sarsaparilla/, 'root beer;sarsaparille'], [/^holundersirup/, 'elderflower syrup;sirup;syrup'], [/^tee$/, 'apfeltee;apple tea'], [/^johannisbeerwodka|kurant/, 'wodka;vodka'], [/^cassissirup|blackcurrant cordial/, 'blackcurrant syrup'],
    [/corona|^lager$/, 'bier;beer'], [/^bacardilimon/, 'rum'], [/^goldschl|hot damn/, 'cinnamon liqueur;zimtlikör'], [/^angostura|angostura/, 'angostura'], [/gelatin|jello/, 'gelatinepulver;gelatin powder'], [/^stout/, 'guinness'], [/cocoa powder/, 'kakao;cocoa'], [/everclear|grain alcohol/, 'alkohol;alcohol;schnaps;schnapps'], [/sherbet/, 'sorbet;zitronensorbet'], [/crown royal/, 'whisky'], [/champagne|prosecco/, 'champagner;prosecco'], [/passion fruit juice/, 'passionsfruchtsaft'], [/^beer$/, 'weizenbier;wheat beer'], [/lemon-lime soda|sprite|7-up/, 'limonade']];
  const W_NAMEN = { 'soda water': 'soda', 'sugar syrup': 'syrup', 'powdered sugar': 'sugar', 'brown sugar': 'sugar', zuckersirup: 'sirup syrup zuckersirup', sodawasser: 'soda sodawasser', staubzucker: 'zucker sugar', 'brauner zucker': 'zucker sugar', eiweiß: 'eiweiß' };
  const wStamm = (x) => x.replace(/’/g, "'").replace(/ies$/, 'y').replace(/(en|er|es|em|e|n|s)$/, (m, _, i) => (i >= 3 ? '' : m));
  const wWorte = (s) => [...norm(s).replace(/lemon-lime/g, 'lemon_lime').matchAll(/[\p{L}\d'’_]+/gu)].map((m) => ({ w: m[0], s: wStamm(m[0]), a: m.index, e: m.index + m[0].length }));
  const HINWEIS = LANG === 'en' ? /^(very strong|careful:|caution|makes |enough for|classically|classic |traditionally|goes well|nice with|good with|nice garnish|pretty garnish|if you like|optional|best |the drink is|drink slowly|originally|serve (well )?(chilled|cold)|serve immediately|also good|very spicy|do not |don't |no ice|in bars|in the original|the original|tastes|layering|without vodka)/i
    : /^(sehr stark|vorsicht\b|ergibt|reicht für|klassisch|dazu passt|gut dazu|gut gekühlt servieren|kalt servieren|schön dazu|schöne deko|nach wunsch|nach belieben|je nach|optional|am besten|partymenge|eine norw|langsam trinken|original|der klassische|der drink|auch gut|sofort servieren|sehr scharf|nicht |kein eis|in bars|im original|schmeckt|schichten ist|den drink nicht|traditionell|ohne wodka|dazu ein)/i;
  const W_GARN = LANG === 'en' ? /^(garnish|sprinkle|dust|decorate)\b/i : /^mit (?!.*(verrühren|auffüllen|aufgießen|toppen|mixen|shaken)).*(garnieren|bestreuen|bestäuben|servieren)[.!]?$/i;
  // Nennungen der Zutaten im Text, von links nach rechts: { i: Zutat, a, e }
  const nennungen = (d, saetze) => {
    const F = d.ing.map(([n], i) => {
      const z = d.z[i], l = [z.t, n, z.en || ''].filter(Boolean).flatMap((x) => [x, x.replace(/\s*\([^)]*\)/g, ''), x.replace(/^(fresh|heavy|light|frischer?) /i, '')]).map((x) => wWorte(x).map((y) => y.s)).filter((x) => x.length);
      W_MEHR.forEach(([r, t]) => { if (r.test(z.k || '') || r.test(norm(n))) t.split(';').forEach((x) => l.push(wWorte(x).map((y) => y.s))); });
      const syn = ((W_SYN.find(([r]) => r.test(z.k || '')) || [])[1] || '').split(' ').concat((W_NAMEN[norm(z.t)] || '').split(' '), l.length ? [l[0][l[0].length - 1]] : []).filter(Boolean).map((x) => [wStamm(x)]);
      return { l, syn };
    });
    const eis = (i) => /^(ice|ice cubes|crushed ice|cubed ice|eis|eiswürfel)$/i.test(d.ing[i][0].trim()), da = new Set();
    const erg = saetze.map((s) => ({ w: HINWEIS.test(s) && !/auffüll|abseih|strain|top up/i.test(s) ? [] : wWorte(s), m: [] }));
    const suche = (form, i) => {
      for (const s of erg) for (let k = 0; k + form.length <= s.w.length; k++) {
        if (form.some((f, j) => s.w[k + j].z !== undefined || s.w[k + j].s !== f)) continue;
        form.forEach((_, j) => { s.w[k + j].z = i; }); s.m.push({ i, a: s.w[k].a, e: s.w[k + form.length - 1].e }); da.add(i); return true;
      }
      return false;
    };
    const paare = F.flatMap((f, i) => (eis(i) ? [] : f.l.map((x) => [x, i]))).sort((a, b) => b[0].length - a[0].length);
    for (const [x, i] of paare) if (!da.has(i)) suche(x, i);
    // Kurzformen nur, wenn sie zu genau einer noch nicht genannten Zutat passen
    F.forEach((f, i) => { if (da.has(i) || eis(i)) return; for (const x of f.syn) if (!F.some((g, j) => j !== i && !eis(j) && !da.has(j) && g.syn.some((y) => y[0] === x[0]))) if (suche(x, i)) break; });
    // Zusammensetzungen wie Orangenscheibe, Limettenspalte, Gurkenscheiben
    F.forEach((f, i) => { if (da.has(i) || eis(i) || !f.l.length || f.l[0].length > 1) return; const st = f.l[0][0]; if (st.length < 4) return;
      for (const x of erg) { const w = x.w.find((y) => y.z === undefined && y.w.startsWith(st) && /(scheiben?|spalten?|zweige?|zesten?|stücke?|würfel)$/.test(y.w)); if (w) { w.z = i; x.m.push({ i, a: w.a, e: w.e }); da.add(i); break; } } });
    // weitere Nennungen derselben Zutat
    for (const [x, i] of paare) while (suche(x, i));
    erg.forEach((s) => s.m.sort((a, b) => a.a - b.a));
    // Glasrand mit Zitrone anfeuchten: das ist nicht der abgemessene Saft
    erg.forEach((s, k) => { if (/rand|\brim\b/i.test(saetze[k])) s.m = s.m.filter((x) => !/\/saft/.test(d.z[x.i].k || '')); });
    // Garnitur nennt die Deko-Zutat, nicht den Saft gleichen Namens
    erg.forEach((s, k) => { s.garn = W_GARN.test(saetze[k].trim()); if (s.garn) s.m.forEach((x) => { if (d.dk[x.i]) return; const j = d.z.findIndex((z, q) => d.dk[q] && z.k.split('/')[0] === d.z[x.i].k.split('/')[0]); if (j >= 0) x.i = j; }); });
    return { erg, da, eis };
  };
  const schritte = (d) => {
    const en = LANG === 'en', text = ((en ? d.en || d.de : d.de || d.en) || '').trim().replace(/([a-zäöüß]{3,})- und ([a-zäöüß]{3,}?)(saft|likör|sirup)/gi, '$1$3 und $2$3'), saetze = (text ? text.split(W_SATZ) : []).flatMap((x) => {
      // "... und mit Orange garnieren" ist ein eigener Schritt
      const m = en ? /^(.{12,}?)(?:, then|,? and|,)\s+((?:garnish|sprinkle|dust) (?:with|the)(?:(?! top )[^,])*)$/i.exec(x) : /^(.{12,}?)(?:, dann|,| und)\s+(mit (?:(?!auffüllen|toppen|servieren und)[^,])*(?:garnieren|bestreuen|bestäuben)\.?)$/i.exec(x);
      return m ? [m[1] + '.', m[2][0].toUpperCase() + m[2].slice(1)] : [x];
    });
    const { erg, da, eis } = nennungen(d, saetze), l = [], tipps = [], benutzt = new Set(), low = norm(text);
    const zut = (i, k, extra) => { if (eis(i)) return; const neu = !benutzt.has(i); benutzt.add(i); l.push(Object.assign({ art: 'zutat', i, k, neu }, extra)); };
    const frei = () => d.ing.map((_, i) => i).filter((i) => !eis(i) && !d.dk[i] && !benutzt.has(i) && !erg.some((s) => !s.garn && s.m.some((m) => m.i === i)));
    const ziel = (s) => { const m = en ? /\b(?:strain|pour)(?: through a fine (?:sieve|strainer))? (into .*?|over .*?)(?=[,.;]| and |$)/i.exec(s) : /\b(in (?:ein|eine|einen|das|kleine|vorgekühlte)\b.*?)(?: abseihen| füllen| gießen)/i.exec(s.replace(/^.*?(shaken|rühren|mixen),? (und )?(?=in )/i, '')); return m && !/^into it$/i.test(m[1]) ? m[1][0].toUpperCase() + m[1].slice(1) : ''; };
    saetze.forEach((satz, nr) => {
      const s = erg[nr], sl = norm(satz), m = s.m;
      if (HINWEIS.test(satz) && !/auffüll|abseih|strain|top up/.test(sl)) { tipps.push(satz); return; }
      if (s.w.length <= 12 && m.length && s.garn && !/ and (stir|top|serve)| over ice/.test(sl)) { const a = m.map((x) => x.i); a.forEach((i) => benutzt.add(i)); l.push({ art: 'deko', z: [...new Set(a)], k: satz }); return; }
      // Schichten
      if (/^(langsam über einen löffelrücken|slowly layer|layer)/.test(sl) && /:/.test(sl) && m.length === d.ing.filter((_, i) => !eis(i) && !d.dk[i]).length) { m.forEach((x, k) => zut(x.i, k ? L('Langsam über einen Löffelrücken darauf') : L('Zuerst ins Glas'))); return; }
      let rest = sl.replace(/, damit es schön schaumig wird|, to get a good foam|, (so|until) it (gets|is|turns) (nice and )?(foamy|frothy)|\(dry shake\)| to equal parts| zu gleichen teilen/g, '');
      const alles = en ? /\b(everything|all (of )?(the )?((other|remaining) )?ingredients|both( of them| ingredients)|(the )?(other|remaining) ingredients|the ingredients)\b/.test(rest) : /\b(alles|beides|(alle|beide|die) (übrigen |restlichen )?zutaten)\b/.test(rest);
      const erstShake = !m.length && !benutzt.size && /^(erst ohne eis|shake hard first|shake first|first shake)/.test(sl);
      let aus = null; const ausM = /(bis auf|außer|except( for)?)( die| der| dem| den| das| the)? /.exec(sl); if (ausM) { aus = m.find((x) => x.a >= ausM.index && x.a - ausM.index - ausM[0].length < 8); rest = rest.replace(/(bis auf|außer|except( for)?)( die| der| dem| den| das| the)?( garnitur| limonade| garnish)?/, ' '); }
      const mm = m.filter((x) => x !== aus), wort1 = s.w.filter((w) => w.z === undefined && rest.includes(w.w));
      const flag = (r) => r.test(rest), shake = flag(/\bshak(e|en|ing)\b/), ruehr = flag(en ? /mixing glass|stir.*until cold|until cold/ : /rührglas|kalt rühren/), mix = flag(en ? /blend/ : /mixer|mixen/), seih = flag(en ? /strain|fine sieve/ : /abseihen|hineinseihen|feines sieb/);
      const auf = rest.search(en ? /top (it )?up|top with/ : /auffüllen|aufgießen/), um = rest.search(en ? /\bstir\b/ : /umrühren|verrühren|durchrühren/);
      const gruppe = mm.map((x) => x.i).concat(alles || erstShake ? frei() : []);
      const klar = !wort1.some((w) => !W_VOK.test(w.w)) && !/\d/.test(sl.replace(/no\. 1|licor 43|151/g, '')) && (gruppe.length || seih || (nr && /^(kurz |gently |briefly )?(umrühren|stir)( briefly| gently)?\.?$/.test(sl)) || (en ? /^fill an? [a-z ]*(glass|mug) with (crushed )?ice\.?$/ : /^(ein(en)? )?\S+ mit (crushed )?eis füllen\.?$/).test(sl)) && !(alles && !gruppe.length)
        && !gruppe.some((i, k) => gruppe.indexOf(i) !== k) && (shake || ruehr || mix || seih || auf >= 0 || um >= 0 || flag(/\b(eis|ice)\b/) || flag(en ? /\b(add|pour)\b/ : /geben|gießen/));
      if (!klar) {
        const z = [...new Set(m.filter((x) => x !== aus).map((x) => x.i).concat(alles ? frei() : []))], neu = z.filter((i) => !benutzt.has(i)); z.forEach((i) => benutzt.add(i));
        const min = /(\d+|einer|eine|a|one)(?: (?:bis|to) \d+)? minut/.exec(sl);
        l.push({ art: 'satz', z, neu, k: satz, uhr: shake ? (min ? (Number(min[1]) || 1) * 60 : 15) : 0 }); return;
      }
      const inGlas = !(shake || ruehr || mix), wo = shake ? L('In den Shaker') : ruehr ? L('Ins Rührglas') : mix ? L('In den Mixer') : L('Ins Glas');
      // Auffüller: Zutaten beim Verb "auffüllen"
      const oben = new Set(); if (auf >= 0) { const p = sl.search(en ? /top (it )?up|top with/ : /auffüllen|aufgießen/); let von, bis; if (en) { von = p; const q = sl.slice(p).search(/(,| and) add /); bis = q < 0 ? sl.length : p + q; } else { bis = p; von = sl.lastIndexOf('mit ', p); } mm.forEach((x) => { if (x.a >= von && x.a < bis) oben.add(x.i); }); }
      if (inGlas && !seih && flag(en ? /\bice\b(?!-)/ : /\beis\b/)) l.push({ art: 'eis', crushed: flag(/crushed/) });
      gruppe.filter((i) => !oben.has(i)).forEach((i) => zut(i, wo));
      if (shake) { const doppelt = /ohne( eis)?\b.*mit eis|without( ice)?\b.*with ice/.test(rest); if (doppelt) l.push({ art: 'shake', dry: true, uhr: 15 }); l.push({ art: 'shake', uhr: 15, nochmal: doppelt }); }
      if (ruehr) l.push({ art: 'ruehren', uhr: 30 });
      if (mix) { l.push({ art: 'mixen', uhr: 30, eis: flag(/\b(eis|ice)\b/) }); if (!seih) l.push({ art: 'giessen', k: ziel(satz) }); }
      if (seih) l.push({ art: 'seihen', k: ziel(satz) });
      const ruehrVor = um >= 0 && !ruehr && auf >= 0 && um < auf, langsam = flag(/langsam|slowly|vorsichtig|carefully/);
      if (ruehrVor) l.push({ art: 'um' });
      gruppe.filter((i) => oben.has(i)).forEach((i) => zut(i, langsam ? L('Langsam auffüllen') : L('Damit auffüllen')));
      if (um >= 0 && !ruehr && !ruehrVor) l.push({ art: 'um' });
    });
    const abs = l.find((x) => x.art === 'seihen');
    if (abs && !/eis|ice|heiß|hot|shot|kleine|small/i.test(abs.k) && /cocktail|martini|sour|margarita|flöte|flute|coupe|nick|glas$|glass$/i.test(abs.k) && !/hohes|tall|große|large|longdrink|highball|collins|tumbler|old.fashioned|hurricane/i.test(abs.k)) l.unshift({ art: 'kuehlen' });
    const dekoUeb = d.ing.map((_, i) => i).filter((i) => d.dk[i] && !eis(i) && !benutzt.has(i)); if (dekoUeb.length && l.length) l.push({ art: 'deko', z: dekoUeb, k: '' });
    let offen = d.ing.map((_, i) => i).filter((i) => !eis(i) && !d.dk[i] && !benutzt.has(i));
    // Sammelbegriffe ("beide Liköre", "alle drei Whiskeys"): gibt es nur einen Satz dafür, gehören die übrigen Zutaten dorthin
    const sam = l.filter((x) => x.art === 'satz' && (en ? /\b(both|all|two|three|four|five|spirits|juices|spices|liqueurs|equal|syrups)\b/i : /\b(beide[sn]?|allem?|alle|zwei|drei|vier|fünf|spirituosen|säfte|gewürze|sirupe)\b/i).test(x.k));
    if (offen.length && sam.length === 1) { sam[0].z = sam[0].z.concat(offen); sam[0].neu = sam[0].neu.concat(offen); offen = []; }
    if (offen.length || !l.length) l.unshift({ art: 'bereit', z: d.ing.map((_, i) => i).filter((i) => !eis(i)) });
    if (tipps.length) { const t = tipps.filter((x) => /^(ergibt|reicht für|makes|enough)/i.test(x)), u = tipps.filter((x) => !t.includes(x)); if (t.length) l[0].tipp = t.join(' '); if (u.length) l[l.length - 1].tipp = [l.length === 1 ? l[0].tipp : '', ...u].filter(Boolean).join(' '); }
    return l;
  };
  // Hinweis an fremde Dashboards; wer das Ereignis abbricht, übernimmt die Aktion selbst
  const melden = (card, action) => window.dispatchEvent(new CustomEvent('barkeeper-card', { cancelable: true, detail: { card, action } }));
  const KARTEN = new Set();
  class BarkeeperCard extends HTMLElement {
    setConfig(config) {
      const alt = this._cfg;
      this._cfg = Object.assign({ title: 'Bar', bottles: 'todo.bar', shopping_list: 'todo.shopping_list', favorites: '', recipes: '', builtin: true, photos: true, transparent: false, height: '', unit: 'cl' }, config || {});
      ML = this._cfg.unit === 'ml';
      this._tab = this._tab || 'kann';
      this._suche = this._suche || '';
      this._basis = this._basis || 'alle';
      this._stil();
      if (alt && this._hass) { this._merk = null; this._favStamp = this._invStamp = undefined; this._laden(); this.hass = this._hass; }
    }
    _stil() {
      const w = this._wrap; if (!w) return;
      w.classList.toggle('klar', !!this._cfg.transparent);
      w.style.height = this._cfg.height || '';
    }
    static getStubConfig(hass) {
      const l = Object.keys((hass && hass.states) || {}).filter((e) => e.startsWith('todo.'));
      return { bottles: l.find((e) => /bar|flasche|bottle/.test(e)) || 'todo.bar', shopping_list: l.find((e) => /shopping|einkauf/.test(e)) || 'todo.shopping_list' };
    }
    static getConfigForm() {
      const liste = { entity: { filter: { domain: 'todo' } } };
      const T = { title: 'Titel', bottles: 'Liste für deine Flaschen', shopping_list: 'Einkaufsliste', favorites: 'Liste für Favoriten (leer: nur in diesem Browser)',
        recipes: 'Eigene Rezepte (Adresse einer JSON-Datei)', builtin: 'Mitgelieferte Rezepte zeigen', photos: 'Fotos laden (von images.unsplash.com)', transparent: 'Ohne eigenen Hintergrund', height: 'Höhe (z. B. 700px)', unit: 'Mengen in' };
      return {
        schema: [{ name: 'title', selector: { text: {} } }, { name: 'bottles', required: true, selector: liste }, { name: 'shopping_list', selector: liste }, { name: 'favorites', selector: liste },
          { name: 'recipes', selector: { text: {} } }, { name: 'builtin', default: true, selector: { boolean: {} } }, { name: 'photos', default: true, selector: { boolean: {} } },
          { name: 'transparent', selector: { boolean: {} } }, { name: 'unit', default: 'cl', selector: { select: { mode: 'dropdown', options: ['cl', 'ml'] } } }, { name: 'height', selector: { text: {} } }],
        computeLabel: (s) => T[s.name] || s.name,
      };
    }
    getGridOptions() { return { columns: 'full', min_columns: 6 }; }
    getCardSize() { return 12; }
    connectedCallback() { if (this._ov) { KARTEN.add(this); melden(this, 'ready'); } }
    disconnectedCallback() { KARTEN.delete(this); if (this._ov && this._ov.innerHTML) this._schliessen(); }
    set hass(hass) {
      const erst = !this._hass;
      this._hass = hass;
      if (erst) { this._aufbauen(); this._laden(); }
      const ek = this.shadowRoot && this.shadowRoot.getElementById('ek'); if (ek && ek.textContent !== this._einkaufZahl()) ek.textContent = this._einkaufZahl();
      const fv = hass.states[this._cfg.favorites], fs = fv ? fv.last_updated : '';
      if (fs !== this._favStamp) { this._favStamp = fs; this._merk = this._merk || new Merk(this._cfg.favorites); this._merk.laden(hass).then(() => { this._render(); if (this._ovArt === 'detail') this._detail(this._ovId); }); }
      const st = hass.states[this._cfg.bottles];
      const stamp = st ? st.last_updated : '';
      if (stamp !== this._invStamp) { this._invStamp = stamp; this._bestandLaden(); }
    }
    _aufbauen() {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="wrap"><div class="kopf glass"></div><div class="raster"></div><div class="fdecke swiper" hidden></div><div class="fpanel swiper" hidden><div class="finhalt"><div class="gtitel">${L('Zutat')}</div><div class="filter"></div><div class="gtitel">${L('Geschmack')}</div><div class="filter geschm"></div></div><div class="ffuss"><button class="knopf" data-f="weg">${L('Zurücksetzen')}</button><button class="knopf gold" data-f="zu"></button></div></div></div><div id="ov" class="swiper"></div><div id="toast"></div>`;
      this._kopf = this.shadowRoot.querySelector('.kopf');
      this._wrap = this.shadowRoot.querySelector('.wrap'); this._stil();
      this._raster = this.shadowRoot.querySelector('.raster');
      this._filter = this.shadowRoot.querySelector('.filter'); this._geschm = this.shadowRoot.querySelector('.geschm');
      this._fpanel = this.shadowRoot.querySelector('.fpanel'); this._fdecke = this.shadowRoot.querySelector('.fdecke');
      this._fdecke.onclick = () => this._filterAuf(false);
      this._fpanel.querySelector('[data-f=zu]').onclick = () => this._filterAuf(false);
      this._fpanel.querySelector('[data-f=weg]').onclick = () => { this._basis = 'alle'; if (this._gs) this._gs.clear(); this._render(); this._raster.scrollTop = 0; };
      this._fesc = (e) => { if (e.key === 'Escape') this._filterAuf(false); };
      const mass = () => {
        const w = this._raster.clientWidth - 4; if (w <= 0) return;
        const sp = Math.max(2, Math.floor((w + 12) / 162));
        const kw = Math.floor((w - 12 * (sp - 1)) / sp);
        this._raster.style.setProperty('--kw', kw + 'px');
        this._raster.style.setProperty('--kh', Math.round(kw * 1.18) + 'px');
      };
      // Foto nicht erreichbar (offline, gesperrt): gezeichnetes Bild zeigen
      this.shadowRoot.addEventListener('error', (e) => {
        const i = e.target; if (!i.dataset || !i.dataset.bild || i.dataset.ersatz) return;
        const d = (this._drinks || []).find((x) => x.id === i.dataset.bild); if (d) { i.dataset.ersatz = '1'; i.src = bild(Object.assign({}, d, { img: '' }), false); }
      }, true);
      if (window.ResizeObserver) new ResizeObserver(mass).observe(this._raster);
      window.addEventListener('resize', mass);
      requestAnimationFrame(mass); setTimeout(mass, 500);
      this._ov = this.shadowRoot.getElementById('ov');
      this._raster.addEventListener('click', (e) => { const k = e.target.closest('.karte'); if (k) this._detail(k.dataset.id); });
      KARTEN.add(this); melden(this, 'ready');
    }
    async _laden() {
      let l = this._cfg.builtin === false ? [] : REZEPTE.map((d) => Object.assign({}, d)); this._fehler = '';
      if (this._cfg.recipes) {
        try {
          const r = await fetch(this._cfg.recipes, { cache: 'no-cache' }), eigen = r.ok ? await r.json() : null;
          if (!Array.isArray(eigen)) throw new Error('keine Liste');
          const da = new Set(eigen.map((d) => norm(d.n)));
          l = l.filter((d) => !da.has(norm(d.n))).concat(eigen.filter((d) => d && d.n && Array.isArray(d.ing)).map((d, i) => Object.assign({}, d, { id: String(d.id || 'x' + i) })));
        } catch (e) { if (!l.length) this._fehler = L('Rezepte konnten nicht geladen werden: ') + this._cfg.recipes; else this._toast(L('Eigene Rezepte konnten nicht geladen werden')); }
      }
      this._drinks = l;
      this._drinks.sort((a, b) => a.n.localeCompare(b.n));
      const zaehl = {};
      this._drinks.forEach((d) => {
        d.z = d.ing.map(([n]) => kanon(n));
        d.dk = d.ing.map(([n, m]) => istDeko(d, n, m)); d.muss = d.z.filter((e, i) => !d.dk[i]); profil(d);
        d.q = norm([d.n].concat(d.ing.map(([n]) => n), d.z.map((e) => (e.frei ? e.t : e.t + ' ' + e.en))).join(' | '));
        new Set(d.z.map((e) => e.t)).forEach((t) => { zaehl[t] = zaehl[t] || { n: t, c: 0 }; zaehl[t].c++; });
      });
      KATALOG.forEach((n) => { const t = kanon(n).t; if (!zaehl[t]) zaehl[t] = { n: t, c: 0 }; });
      this._zutaten = Object.values(zaehl).sort((a, b) => b.c - a.c);
      this._render();
    }
    async _bestandLaden() {
      if (!this._hass) return;
      try {
        const r = await this._hass.callWS({ type: 'todo/item/list', entity_id: this._cfg.bottles });
        this._bestand = (r.items || []).filter((i) => i.status !== 'completed').map((i) => i.summary);
      } catch (e) { this._bestand = this._bestand || []; }
      this._render();
      if (this._ovArt === 'inv') this._inventar();
      if (this._ovArt === 'detail') this._detail(this._ovId);
    }
    _habK(k, liste) { return k === '*' || (liste || this._keys()).some((h) => deckt(h, k)); }
    _keys() {
      const b = this._bestand || [];
      if (this._kFuer !== b) { this._kFuer = b; this._kListe = [...new Set(b.map((n) => kanon(n).k))]; }
      return this._kListe;
    }
    _hab(zutat) { return this._habK(kanon(zutat).k); }
    _fehlend(d) { return [...new Set(d.muss.filter((e) => !this._habK(e.k)).map((e) => e.t))]; }
    // Ersatz aus dem eigenen Bestand; bei alkoholfreien Drinks nie etwas mit Alkohol
    _ersatz(d, e) {
      const l = (/^wodka./.test(e.k) ? ['wodka|ohne das Aroma'] : /^whisky\//.test(e.k) ? ['whisky|anderer Charakter'] : ERSATZ[e.k] || []).concat(/\/./.test(e.k) && /^(rum|weinbrand)\//.test(e.k) ? [e.k.split('/')[0] + '|'] : []);
      for (const x of l) {
        if (d.z.some((z, i) => !d.dk[i] && deckt(z.k, x.split('|')[0]))) continue; // steckt schon im Drink
        const [k, hinweis] = x.split('|'), hat = (this._bestand || []).map((n) => kanon(n)).find((b) => deckt(b.k, k));
        if (!hat || (d.alc === 'Non alcoholic' && volVon(hat.en || hat.t))) continue;
        return { t: hat.t, h: hinweis ? L(hinweis) : '' };
      }
      return null;
    }
    _ersetzbar(d) { const f = d.muss.filter((e) => !this._habK(e.k)), l = f.map((e) => this._ersatz(d, e)); return f.length && l.every(Boolean) ? [...new Set(l.map((x) => x.t))] : null; }
    _ohne(d) { return [...new Set(d.z.filter((e, i) => d.dk[i] && !this._habK(e.k)).map((e) => e.t))]; }
    // Welche Einkaeufe schalten die meisten neuen Cocktails frei?
    _kaufRechnen() {
      const hab = this._keys(), obst = (k) => { const f = k.split('/')[0]; return ['zitrone', 'limette', 'orange'].includes(f) ? f : k; };
      let offen = this._drinks.map((d) => ({ d, f: [...new Set(d.muss.map((e) => e.k).filter((k) => !this._habK(k, hab)))] }));
      const start = offen.filter((x) => !x.f.length).length;
      offen = offen.filter((x) => x.f.length);
      const runde = () => {
        const g = {};
        offen.forEach((x) => { new Set(x.f.map(obst)).forEach((k) => { if (x.f.every((n) => deckt(k, n))) (g[k] = g[k] || []).push(x.d); }); });
        return Object.keys(g).map((k) => ({ k, t: (TITEL.get(k) || g[k][0].z.find((e) => e.k === k) || { t: k }).t, d: g[k] })).sort((a, b) => b.d.length - a.d.length || a.t.localeCompare(b.t));
      };
      const einzeln = runde(), paket = []; let stand = start;
      for (let i = 0; i < 5; i++) {
        const b = i ? runde()[0] : einzeln[0]; if (!b) break;
        stand += b.d.length; paket.push(Object.assign({ stand }, b));
        offen = offen.map((x) => ({ d: x.d, f: x.f.filter((n) => !deckt(b.k, n)) })).filter((x) => x.f.length);
      }
      return { start, paket, einzeln };
    }
    _kaufen() {
      const r = this._kaufRechnen(); this._ovArt = 'kauf';
      const wo = (l) => l.slice(0, 6).map((d) => d.n).join(', ') + (l.length > 6 ? ' …' : '');
      const im = new Set(r.paket.map((x) => x.k)), rest = r.einzeln.filter((x) => !im.has(x.k)).slice(0, 14);
      const dlg = this._dialog(L('Was kaufen?'), `<div class="inv">${r.paket.length ? `
        <p class="bilanz">${L('Jetzt kannst du <b>{0}</b> Cocktails mixen. Mit diesen {1} Sachen wären es <b>{2}</b>.', r.start, r.paket.length, r.paket[r.paket.length - 1].stand)}</p>
        ${r.paket.map((x, i) => `<div class="kaufzeile"><span class="nr">${i + 1}</span><div class="wt"><b>${esc(x.t)}</b><small>${esc(wo(x.d))}</small></div><span class="plus">+${x.d.length} → ${x.stand}</span><button class="knopf klein gold" data-kauf="${esc(x.t)}">＋ ${L('Einkaufsliste')}</button></div>`).join('')}
        <div class="aktionen"><button class="knopf gold" data-paket="1">${L('Alle {0} auf die Einkaufsliste', r.paket.length)}</button></div>
        ${rest.length ? `<h3>${L('Lohnt sich auch')}</h3><div class="chips">${rest.map((x) => `<button class="chip" data-kauf="${esc(x.t)}">${esc(x.t)}<small>+${x.d.length}</small></button>`).join('')}</div>` : ''}` : `<div class="hinweis">${L('Du hast schon alles, was die Rezepte brauchen.')}</div>`}</div>`);
      dlg.querySelectorAll('[data-kauf]').forEach((b) => { b.onclick = () => this._einkaufen([b.dataset.kauf]); });
      const p = dlg.querySelector('[data-paket]'); if (p) p.onclick = () => this._einkaufen(r.paket.map((x) => x.t));
    }
    _zufall() {
      let l = this._liste().map((x) => x.d);
      if (this._tab !== 'kann' && this._tab !== 'fav') { const k = this._gefiltert().filter((d) => !this._fehlend(d).length); if (k.length) l = k; }
      if (l.length > 1) l = l.filter((d) => d.id !== this._ovId);
      if (!l.length) { this._toast(L('Hier gibt es gerade nichts zum Überraschen')); return; }
      this._detail(l[Math.floor(Math.random() * l.length)].id, true);
    }
    _passt(d, key) {
      const b = BASEN.find((x) => x[0] === key);
      if (!b || !b[2]) return true;
      if (b[2] === 'ohne') return d.alc === 'Non alcoholic';
      return d.ing.some(([n]) => b[2].test(norm(n)));
    }
    _schmeckt(d, ohne) { return [...(this._gs || [])].every((g) => g === ohne || d.ges.has(g)); }
    _gefiltert() { return (this._drinks || []).filter((d) => this._passt(d, this._basis) && this._schmeckt(d)); }
    _filterAuf(auf) {
      if (auf) {
        const s = this.shadowRoot.activeElement; if (s && s.classList.contains('suche')) { s.blur(); this._render(); }
      }
      this._fpanel.hidden = this._fdecke.hidden = !auf; window[auf ? 'addEventListener' : 'removeEventListener']('keydown', this._fesc); this._filterKnopf();
    }
    _filterKnopf() {
      const k = this._kopf.querySelector('[data-a=filter]'); if (!k) return;
      const w = [...BASEN.filter(([b, , t]) => t && b === this._basis), ...GESCHMACK.filter(([g]) => this._gs && this._gs.has(g))].map(([, t]) => L(t));
      k.classList.toggle('an', w.length > 0); k.setAttribute('aria-expanded', String(!this._fpanel.hidden));
      k.innerHTML = `<ha-icon icon="mdi:tune-variant" style="--mdc-icon-size:18px;vertical-align:-4px;margin-right:6px"></ha-icon><span class="ftext">${w.length === 1 ? w[0] : L('Filter')}</span>${w.length > 1 ? `<span class="zahl">${w.length}</span>` : ''}`;
      if (!this._fpanel.hidden) { const y = this._kopf.offsetTop + this._kopf.offsetHeight + 8; this._fpanel.style.top = y + 'px'; this._fpanel.style.maxHeight = Math.max(180, this._raster.parentNode.clientHeight - y - 10) + 'px'; }
    }
    _filterRender() {
      if (!this._filter || !this._drinks) return;
      this._filter.innerHTML = BASEN.map(([k, t]) => {
        const n = this._drinks.filter((d) => this._passt(d, k) && this._schmeckt(d)).length;
        return `<button class="fchip ${this._basis === k ? 'an' : ''}" data-b="${k}">${L(t)}<span class="zahl">${n}</span></button>`;
      }).join('');
      this._geschm.innerHTML = GESCHMACK.map(([k, t]) => {
        const an = this._gs && this._gs.has(k), n = this._drinks.filter((d) => this._passt(d, this._basis) && this._schmeckt(d) && d.ges.has(k)).length;
        return `<button class="fchip ${an ? 'an' : ''}" data-g="${k}" ${n || an ? '' : 'disabled'}>${L(t)}<span class="zahl">${n}</span></button>`;
      }).join('');
      this._geschm.querySelectorAll('.fchip').forEach((b) => b.onclick = () => {
        const g = b.dataset.g; this._gs = this._gs || new Set();
        if (this._gs.has(g)) this._gs.delete(g); else { this._gs.add(g); if (g === 'leicht') this._gs.delete('stark'); if (g === 'stark') this._gs.delete('leicht'); }
        this._render(); this._raster.scrollTop = 0;
      });
      this._filter.querySelectorAll('.fchip').forEach((b) => b.onclick = () => { this._basis = this._basis === b.dataset.b ? 'alle' : b.dataset.b; this._render(); this._raster.scrollTop = 0; });
      this._fpanel.querySelector('[data-f=weg]').hidden = this._basis === 'alle' && !(this._gs && this._gs.size);
    }
    _wert(id) { return this._merk ? this._merk.get(id) : { fav: false, note: 0 }; }
    async _merken(d, neu) {
      this._merk = this._merk || new Merk(this._cfg.favorites);
      try { const p = this._merk.setzen(this._hass, d.id, d.n, neu); this._render(); this._detail(d.id, this._ueb); await p; } catch (e) { this._toast(L('Fehler beim Speichern')); }
    }
    _liste() {
      const q = norm(this._suche);
      let l = this._gefiltert().map((d) => ({ d, f: this._fehlend(d) }));
      if (q) l = l.filter((x) => x.d.q.includes(q));
      if (this._tab === 'kann') l = l.filter((x) => x.f.length === 0);
      else if (this._tab === 'fast') l = l.filter((x) => x.f.length === 1);
      else if (this._tab === 'fav') l = l.filter((x) => { const w = this._wert(x.d.id); return w.fav || w.note; });
      if (this._tab === 'fav') l.sort((a, b) => this._wert(b.d.id).note - this._wert(a.d.id).note || a.d.n.localeCompare(b.d.n));
      else if (this._tab !== 'alle') l.sort((a, b) => a.d.n.localeCompare(b.d.n));
      return l;
    }
    _render() {
      if (!this._kopf || !this._drinks) return;
      const basis = this._gefiltert();
      const alle = basis.map((d) => this._fehlend(d).length);
      this._filterRender();
      const nKann = alle.filter((x) => x === 0).length, nFast = alle.filter((x) => x === 1).length;
      const aktiv = this.shadowRoot.activeElement && this.shadowRoot.activeElement.classList.contains('suche');
      if (!aktiv) {
        this._kopf.innerHTML = `
          <div class="titel">${esc(this._cfg.title)}</div>
          <div class="tabs">
            <button class="tab ${this._tab === 'kann' ? 'an' : ''}" data-t="kann">${L('Kann ich mixen')}<span class="zahl">${nKann}</span></button>
            <button class="tab ${this._tab === 'fast' ? 'an' : ''}" data-t="fast">${L('Fehlt 1')}<span class="zahl">${nFast}</span></button>
            <button class="tab ${this._tab === 'alle' ? 'an' : ''}" data-t="alle">${L('Alle')}<span class="zahl">${basis.length}</span></button>
            <button class="tab ${this._tab === 'fav' ? 'an' : ''}" data-t="fav" aria-label="${L('Favoriten')}">♥<span class="zahl">${basis.filter((d) => { const w = this._wert(d.id); return w.fav || w.note; }).length}</span></button>
          </div>
          <div class="sfeld"><input class="suche" placeholder="${L('Suchen …')}" value="${esc(this._suche)}"><button class="sweg" aria-label="${L('Suche löschen')}" ${this._suche ? '' : 'hidden'}>✕</button></div>
          <button class="knopf" data-a="filter" aria-label="${L('Filter')}"></button>
          <button class="knopf rundk" data-a="zufall" aria-label="${L('Überrasch mich')}">${WUERFEL}</button>
          <button class="knopf" data-a="kaufen">${L('Was kaufen?')}</button>
          <button class="knopf gold" data-a="inv">${L('Meine Flaschen')}<span class="zahl">${(this._bestand || []).length}</span></button>
          <button class="knopf" data-a="einkauf" aria-label="${L('Einkaufsliste')}"><ha-icon icon="mdi:cart-outline" style="--mdc-icon-size:18px;vertical-align:-4px"></ha-icon><span class="zahl" id="ek">${this._einkaufZahl()}</span></button>`;
        this._kopf.querySelectorAll('.tab').forEach((b) => b.onclick = () => { this._tab = b.dataset.t; this._render(); this._raster.scrollTop = 0; });
        this._kopf.querySelector('[data-a=filter]').onclick = () => this._filterAuf(this._fpanel.hidden);
        this._kopf.querySelector('[data-a=inv]').onclick = () => this._inventar();
        this._kopf.querySelector('[data-a=zufall]').onclick = () => this._zufall();
        this._kopf.querySelector('[data-a=kaufen]').onclick = () => this._kaufen();
        this._kopf.querySelector('[data-a=einkauf]').onclick = () => { if (!melden(this, 'cart')) return; history.pushState(null, '', '/todo?entity_id=' + encodeURIComponent(this._cfg.shopping_list)); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); };
        const s = this._kopf.querySelector('.suche');
        const x = this._kopf.querySelector('.sweg');
        s.oninput = () => { this._suche = s.value; x.hidden = !s.value; this._rasterRender(); };
        x.onclick = () => { s.value = ''; s.oninput(); s.blur(); this._raster.scrollTop = 0; this._render(); };
      }
      this._filterKnopf(); this._rasterRender();
    }
    _rasterRender() {
      const l = this._liste(); this._fpanel.querySelector('[data-f=zu]').textContent = l.length === 1 ? L('1 Cocktail anzeigen') : L('{0} Cocktails anzeigen', l.length);
      if (this._fehler) { this._raster.innerHTML = `<div class="hinweis">${esc(this._fehler)}</div>`; return; }
      if (this._hass && !this._hass.states[this._cfg.bottles] && this._tab !== 'alle') {
        this._raster.innerHTML = `<div class="hinweis">${L('Die Liste <b>{0}</b> gibt es noch nicht.<br>Lege sie in Home Assistant unter <b>To-do-Listen</b> an oder wähle in den Einstellungen der Karte eine andere.', esc(this._cfg.bottles))}</div>`; return;
      }
      if (!l.length) {
        const leer = !(this._bestand || []).length;
        this._raster.innerHTML = `<div class="hinweis">${leer && this._tab !== 'alle'
          ? L('Noch keine Flaschen eingetragen.<br>Tippe auf <b>Meine Flaschen</b> und füge hinzu, was du zu Hause hast.')
          : (this._gs && this._gs.size) || this._basis !== 'alle' || (this._q && this._q.trim()) ? L('Hier passt nichts zu dieser Auswahl.<br>Nimm einen Filter weg oder schau unter <b>Alle</b>.')
          : this._tab === 'kann' ? L('Mit deinen Flaschen geht noch kein Cocktail ganz auf.<br>Schau unter <b>Fehlt 1</b>, was dir am wenigsten fehlt.')
          : this._tab === 'fav' ? L('Noch keine Favoriten.<br>Öffne einen Cocktail und tippe auf das Herz oder die Sterne.')
          : L('Nichts gefunden.')}</div>`;
        return;
      }
      this._raster.innerHTML = l.map(({ d, f }) => `
        <div class="karte" data-id="${esc(d.id)}">
          <img loading="lazy" data-bild="${esc(d.id)}" src="${esc(bild(d, this._cfg.photos))}" alt="">
          <div class="verlauf"></div>
          ${MARKE(this._wert(d.id))}
          ${f.length === 0 && this._tab !== 'kann' ? '<div class="marke">✓ ' + L('Alles da') + '</div>' : ''}
          <div class="name">${esc(d.n)}</div>
          <div class="info ${f.length === 1 ? 'fehlt' : 'leer'}">${f.length === 0 ? (this._ohne(d).length ? L('Ohne Deko: ') + esc(this._ohne(d).join(', ')) : d.alc === 'Non alcoholic' ? L('Alkoholfrei') : esc(d.z.filter((e) => e.k !== '*').map((e) => e.t).filter((t, i, a) => a.indexOf(t) === i).slice(0, 3).join(', '))) : (f.length < 3 && this._ersetzbar(d) ? '<span class="ok">' + L('Geht mit: ') + esc(this._ersetzbar(d).join(', ')) + '</span>' : L('Fehlt: ') + esc(f.join(', ')))}</div>
        </div>`).join('');
    }
    _einkaufZahl() { const e = this._hass && this._hass.states[this._cfg.shopping_list]; return e && !isNaN(e.state) ? e.state : ''; }
    _schliessen() { this._mixEnde(); melden(this, 'close'); this._wahl = null; this._invQ = ''; this._invFokus = false; this._ovArt = null; this._ov.innerHTML = ''; }
    _dialog(titel, inhalt, extra) {
      melden(this, 'open');
      this._ov.innerHTML = `<div class="overlay"><div class="dialog"><div class="dkopf"><h2>${titel}</h2>${extra || ''}<button class="zu">✕</button></div>${inhalt}</div></div>`;
      const o = this._ov.querySelector('.overlay');
      o.onclick = (e) => { if (e.target === o) this._schliessen(); };
      this._ov.querySelector('.zu').onclick = () => this._schliessen();
      return this._ov.querySelector('.dialog');
    }
    _detail(id, ueb) {
      const d = (this._drinks || []).find((x) => x.id === id);
      if (!d) return;
      this._ovArt = 'detail'; this._ovId = id; this._ueb = !!ueb;
      const w = this._wert(id);
      const f = this._fehlend(d);
      if (this._portionId !== id) { this._portionId = id; this._portionen = 1; }
      const pTxt = (p) => p === 1 ? '1 Cocktail' : p + ' Cocktails';
      const zeilen = d.ing.map(([n, m], i) => {
        const e = kanon(n), hab = this._habK(e.k), dk = d.dk[i], ers = hab || dk ? null : this._ersatz(d, e);
        return `<div class="zutat"><span class="sym ${hab ? 'ok' : dk ? 'leer' : 'fehlt'}">${hab ? '✓' : dk ? '○' : '✗'}</span><span class="zn">${esc(e.t)}${dk ? ` <small class="leer">${L('Deko, geht auch ohne')}</small>` : ''}${ers ? `<small class="ers">${L('Geht auch mit: {0}', esc(ers.t))}${ers.h ? ' – ' + esc(ers.h) : ''}</small>` : ''}</span>
          <span class="mass" data-m="${esc(m)}">${esc(menge(m, this._portionen))}</span>
          ${hab ? (e.k === '*' ? '' : `<button class="knopf klein still" data-leer="${esc(e.t)}">${L('Leer')}</button>`) : `<button class="knopf klein" data-hab="${esc(e.t)}">${L('Hab ich')}</button><button class="knopf klein gold" data-kauf="${esc(e.t)}">＋ ${L('Einkaufsliste')}</button>`}</div>`;
      }).join('');
      const text = (LANG === 'en' ? d.en || d.de : d.de || d.en) || '';
      const dlg = this._dialog(esc(d.n), `<div class="dinhalt">
        <div class="dbild"><img data-bild="${esc(d.id)}" src="${esc(bild(d, this._cfg.photos))}" alt=""><div class="meta">${esc([L(KATEGORIE[d.cat] || d.cat), d.alc === 'Non alcoholic' ? L('Alkoholfrei') : d.alc === 'Alcoholic' ? L('Mit Alkohol') : d.alc].filter(Boolean).join(' · '))}<br>${d.glas ? L('Glas: ') + esc(GLAS[norm(d.glas)] || d.glas) : ''}${d.vol ? `<br>${L('Etwa {0} % Vol.', d.vol)} · ${L(STAERKE(d.vol))}` : ''}${d.ges.size ? '<br>' + esc(GESCHMACK.filter(([k]) => d.ges.has(k) && k !== 'leicht' && k !== 'stark').map(([, t]) => L(t)).join(', ')) : ''}${d.iba ? '<br>IBA: ' + esc(d.iba) : ''}</div>
          ${STERNE(w.note)}${w.txt ? `<div class="notiz">${esc(w.txt)}</div>` : ''}
          <div class="portion"><div class="pl"><span>${L('Menge')}</span><b id="pz">${pTxt(this._portionen)}</b></div>
            <input type="range" id="pr" min="1" max="4" step="1" value="${this._portionen}" style="--f:${(this._portionen - 1) / 3 * 100}%" aria-label="${L('Anzahl Cocktails')}">
            <div class="skala"><span>1</span><span>2</span><span>3</span><span>4</span></div></div></div>
        <div class="drechts">${text ? `<button class="los" data-mix="1">${L('Schritt für Schritt mixen')}</button>` : ''}<h3>${L('Zutaten')}</h3>${zeilen}
          ${f.length > 1 ? `<div class="aktionen"><button class="knopf gold" data-alle="1">${L('Alle {0} fehlenden auf die Einkaufsliste', f.length)}</button></div>` : ''}
          <h3>${L('Zubereitung')}</h3><div class="anleitung">${esc(text)}</div></div></div>`,
        `${ueb ? `<button class="knopf" data-nochmal="1">${WUERFEL}<span>${L('Nochmal')}</span></button>` : ''}<button class="herz" aria-label="${L('Favorit')}">${HERZ(w.fav)}</button>`);
      const mx = dlg.querySelector('[data-mix]'); if (mx) mx.onclick = () => this._mixen(d);
      dlg.querySelector('.herz').onclick = () => this._merken(d, { fav: !w.fav });
      dlg.querySelectorAll('[data-st]').forEach((b) => { b.onclick = () => this._merken(d, { note: Number(b.dataset.st) === w.note ? 0 : Number(b.dataset.st) }); });
      const nm = dlg.querySelector('[data-nochmal]'); if (nm) nm.onclick = () => this._zufall();
      dlg.querySelectorAll('[data-kauf]').forEach((b) => b.onclick = () => this._einkaufen([b.dataset.kauf]));
      dlg.querySelectorAll('[data-hab]').forEach((b) => b.onclick = () => this._hinzu(b.dataset.hab));
      dlg.querySelectorAll('[data-leer]').forEach((b) => b.onclick = () => this._leer(b.dataset.leer));
      const a = dlg.querySelector('[data-alle]'); if (a) a.onclick = () => this._einkaufen(f);
      const pr = dlg.querySelector('#pr');
      pr.oninput = () => {
        pr.style.setProperty('--f', (pr.value - 1) / 3 * 100 + '%');
        this._portionen = parseInt(pr.value, 10) || 1;
        dlg.querySelector('#pz').textContent = pTxt(this._portionen);
        dlg.querySelectorAll('.mass[data-m]').forEach((el) => { el.textContent = menge(el.dataset.m, this._portionen); });
      };
    }
    // ---- Schritt für Schritt mixen: ein Schritt pro Seite, Mengen für 1 bis 4 Drinks, Bildschirm bleibt an
    _wach() {
      this._mixEnde();
      const an = async () => { try { if (navigator.wakeLock && !document.hidden) { const w = await navigator.wakeLock.request('screen'); if (this._ovArt === 'mix') this._wl = w; else w.release(); } } catch (e) { /* nicht verfügbar */ } };
      an(); this._wv = () => { if (!document.hidden) an(); }; document.addEventListener('visibilitychange', this._wv);
      // Bildschirmschoner, die auf Bewegung achten, nicht starten lassen
      this._wt = setInterval(() => window.dispatchEvent(new MouseEvent('mousemove', { bubbles: true })), 10000);
    }
    _mixEnde() {
      clearInterval(this._wt); this._wt = null; clearInterval(this._mu); this._mu = null;
      if (this._wv) { document.removeEventListener('visibilitychange', this._wv); this._wv = null; }
      if (this._wl) { this._wl.release().catch(() => {}); this._wl = null; }
    }
    _ton(nurWecken) {
      try {
        this._ac = this._ac || new (window.AudioContext || window.webkitAudioContext)(); this._ac.resume(); if (nurWecken) return;
        [0, 0.25, 0.5].forEach((t) => { const o = this._ac.createOscillator(), g = this._ac.createGain(), a = this._ac.currentTime + t; o.frequency.value = 880; g.gain.setValueAtTime(0.25, a); g.gain.exponentialRampToValueAtTime(0.001, a + 0.2); o.connect(g); g.connect(this._ac.destination); o.start(a); o.stop(a + 0.22); });
      } catch (e) { /* kein Ton möglich */ }
    }
    async _merkenStill(d, neu) {
      this._merk = this._merk || new Merk(this._cfg.favorites);
      // nacheinander, damit Sterne und Notiz im selben Eintrag landen
      try { const m = this._merk; await (this._mk = (this._mk || Promise.resolve()).catch(() => {}).then(() => m.setzen(this._hass, d.id, d.n, neu))); this._render(); } catch (e) { this._toast(L('Fehler beim Speichern')); }
    }
    _mixSeite(d, x, l) {
      const p = this._portionen || 1, name = (i) => esc(d.z[i].t), mass = (i) => esc(/^\s*\d\/\d\s*$/.test(d.ing[i][1] || '') && volVon(d.ing[i][0]) ? menge(d.ing[i][1], 1) + ' ' + L('Glas') : menge(d.ing[i][1], p));
      const rat = (i) => { const e = d.z[i]; if (this._habK(e.k)) return ''; if (d.dk[i]) return L('Deko, geht auch ohne'); const r = this._ersatz(d, e); return r ? L('Geht auch mit: {0}', esc(r.t)) + (r.h ? ' – ' + esc(r.h) : '') : ''; };
      const teile = (z, neu) => (z.length ? `<div class="teile">${z.map((i) => `<span>${mass(i) && (!neu || neu.includes(i)) ? `<b>${mass(i)}</b>` : ''}${name(i)}</span>`).join('')}</div>` : '');
      const raete = (z) => { const r = z.map((i) => [i, rat(i)]).filter((y) => y[1]); return r.length ? `<div class="rat">${r.map(([i, t]) => (z.length > 1 ? name(i) + ': ' : '') + t).join('<br>')}</div>` : ''; };
      const kopf = (g, k) => `<div class="gross wort">${g}</div>${k ? `<div class="wohin">${k}</div>` : ''}`;
      const runden = p > 2 ? ' ' + L('Bei {0} Drinks in zwei Runden.', p) : '';
      const uhr = x.uhr ? `<button class="uhr" data-uhr="${x.uhr}"></button>` : '';
      let h = '';
      if (x.art === 'zutat') { const m = x.neu ? mass(x.i) : ''; h = (m ? `<div class="gross ${m.length > 12 ? 'wort' : ''}">${m}</div><div class="was">${name(x.i)}</div>` : `<div class="gross wort">${name(x.i)}</div>`) + `<div class="wohin">${esc(x.k)}</div>` + raete([x.i]); }
      else if (x.art === 'satz') h = `<div class="satz" style="--sg:${x.k.length > 170 ? 30 : x.k.length > 90 ? 36 : 44}px">${esc(x.k)}</div>` + teile(x.z, x.neu) + raete(x.z) + (x.uhr ? runden && `<div class="wohin">${runden}</div>` : '') + uhr;
      else if (x.art === 'bereit') h = kopf(L('Bereitlegen')) + teile(x.z) + raete(x.z);
      else if (x.art === 'kuehlen') h = kopf(p > 1 ? L('{0} Gläser kühlen', p) : L('Glas kühlen'), L('Mit Eis füllen und stehen lassen, bis der Drink fertig ist'));
      else if (x.art === 'eis') h = kopf(x.crushed ? L('Crushed Ice') : L('Eis'), p > 1 ? L('In {0} Gläser füllen', p) : L('Ins Glas füllen'));
      else if (x.art === 'shake') h = kopf(x.dry ? L('Ohne Eis shaken') : x.nochmal ? L('Mit Eis shaken') : L('Shaken'), (x.dry ? L('Erst ohne Eis kräftig schütteln, damit es schaumig wird.') : L('Eis in den Shaker geben und kräftig schütteln.')) + runden) + uhr;
      else if (x.art === 'ruehren') h = kopf(L('Kalt rühren'), L('Eis ins Rührglas geben und ruhig rühren')) + uhr;
      else if (x.art === 'mixen') h = kopf(L('Im Mixer mixen'), x.eis ? L('Eis dazugeben und mixen, bis alles glatt ist') : L('Mixen, bis alles glatt ist')) + uhr;
      else if (x.art === 'um') h = kopf(L('Umrühren'), L('Kurz und sanft'));
      else if (x.art === 'deko') { const t = [...new Set(x.z)]; h = kopf(L('Garnieren'), x.k ? esc(x.k) : '') + teile(t, t.filter((i) => d.dk[i])) + raete(t); }
      else if (x.art === 'seihen' || x.art === 'giessen') h = kopf(x.art === 'seihen' ? L('Abseihen') : L('Eingießen'), [esc(x.k) || (x.art === 'seihen' ? L('Durch ein Sieb ins Glas') : L('Ins Glas')), p > 1 ? L('Gleichmäßig auf {0} Gläser verteilen', p) : '', l[0].art === 'kuehlen' ? L('Vorher das Eis aus dem Glas nehmen') : ''].filter(Boolean).join('<br>'));
      return h + (x.tipp ? `<div class="rat tipp">${esc(x.tipp)}</div>` : '');
    }
    _mixen(d) {
      const l = schritte(d), n = l.length; if (!n) return;
      let i = this._mixSt && this._mixSt.id === d.id ? Math.min(this._mixSt.i, n) : 0;
      if (this._portionId !== d.id) { this._portionId = d.id; this._portionen = 1; }
      this._ovArt = 'mix'; this._ovId = d.id; this._wach(); this._ton(true);
      const notiz = () => { const t = this._ov.querySelector('textarea'); if (!t) return; const v = t.value.trim(); if (v !== (this._wert(d.id).txt || '')) this._merkenStill(d, { txt: v }); };
      const zeig = () => {
        clearInterval(this._mu); this._mu = null; this._mixSt = { id: d.id, i };
        const ende = i === n, x = l[i], p = this._portionen || 1, w = this._wert(d.id);
        const flaschen = ende ? d.ing.map((_, k) => k).filter((k) => d.z[k].k !== '*' && !d.dk[k] && this._habK(d.z[k].k)).map((k) => d.z[k].t).filter((t, k, a) => a.indexOf(t) === k) : [];
        this._ov.innerHTML = `<div class="mix"><div class="oben"><b>${esc(d.n)}</b><span class="nr">${ende ? '' : L('Schritt {0} von {1}', i + 1, n)}</span>
            ${ende ? '' : `<div class="zahler" role="group" aria-label="${L('Anzahl Cocktails')}"><button data-p="-1" aria-label="${L('Weniger')}" ${p <= 1 ? 'disabled' : ''}>−</button><span>${p > 1 ? L('{0} Drinks', p) : L('1 Drink')}</span><button data-p="1" aria-label="${L('Mehr')}" ${p >= 4 ? 'disabled' : ''}>+</button></div>`}<button class="zu" aria-label="${L('Mixen beenden')}">✕</button></div>
          <div class="balken"><i style="width:${(i / n * 100).toFixed(1)}%"></i></div>
          <div class="mitte"><div aria-live="polite">${ende ? `<div class="gross wort">${L('Prost!')}</div>${STERNE(w.note)}<textarea rows="2" maxlength="300" aria-label="${L('Notiz')}" placeholder="${L('Notiz fürs nächste Mal, z. B. weniger Zucker')}">${esc(w.txt || '')}</textarea>${flaschen.length ? `<div class="frage">${L('Ist etwas leer geworden?')}</div><div class="leerz">${flaschen.map((t) => `<button data-l="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}` : this._mixSeite(d, x, l)}</div></div>
          <div class="unten"><button data-r="-1" ${i ? '' : 'disabled'}>${L('Zurück')}</button><button class="w" data-r="1">${ende ? L('Fertig') : L('Weiter')}</button></div></div>`;
        const q = (s) => this._ov.querySelector(s), alle = (s, f) => this._ov.querySelectorAll(s).forEach(f);
        q('.zu').onclick = () => { notiz(); this._mixEnde(); this._detail(d.id); };
        alle('[data-r]', (b) => { b.onclick = () => { notiz(); i += Number(b.dataset.r); if (i > n) { this._mixSt = null; this._schliessen(); return; } zeig(); }; });
        alle('[data-p]', (b) => { b.onclick = () => { this._portionen = Math.min(4, Math.max(1, p + Number(b.dataset.p))); zeig(); }; });
        alle('[data-st]', (b) => { b.onclick = () => { const v = Number(b.dataset.st), neu = v === this._wert(d.id).note ? 0 : v; this._merkenStill(d, { note: neu }); alle('[data-st]', (c) => c.classList.toggle('an', Number(c.dataset.st) <= neu)); }; });
        alle('[data-l]', (b) => { b.onclick = () => { b.disabled = true; this._leer(b.dataset.l); }; });
        const u = q('.uhr'); if (u) this._mixUhr(u);
      };
      zeig();
    }
    _mixUhr(u) {
      const sek = Number(u.dataset.uhr), txt = (s) => (s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : L('{0} Sekunden', s));
      const ruhe = () => { clearInterval(this._mu); this._mu = null; u.className = 'uhr'; u.textContent = '▶ ' + txt(sek); };
      ruhe();
      u.onclick = () => {
        if (this._mu) { ruhe(); return; }
        this._ton(true); const bis = Date.now() + sek * 1000; u.className = 'uhr an'; u.setAttribute('aria-live', 'off');
        const tick = () => { const r = Math.ceil((bis - Date.now()) / 1000); if (r > 0) { u.textContent = txt(r); return; } clearInterval(this._mu); this._mu = null; this._ton(); u.className = 'uhr aus'; u.textContent = '✓ ' + L('Fertig'); };
        this._mu = setInterval(tick, 200); tick();
      };
    }
    _invTreffer(q) {
      const invN = (this._bestand || []).map((n) => kanon(n).t);
      const frei = (this._zutaten || []).filter((z) => !invN.includes(z.n) && kanon(z.n).k !== '*');
      q = norm(q);
      if (!q) return frei.filter((z) => !this._hab(z.n)).slice(0, 60);
      const rang = (n) => { n = norm(n); if (n.startsWith(q)) return 0; if (n.split(/[\s\-\/]+/).some((w) => w.startsWith(q))) return 1; return n.includes(q) ? 2 : 9; };
      return frei.map((z) => { const e = kanon(z.n); return { z, r: e.frei ? rang(z.n) : Math.min(rang(e.t), rang(e.en)) }; }).filter((x) => x.r < 9)
        .sort((a, b) => a.r - b.r || b.z.c - a.z.c || a.z.n.localeCompare(b.z.n)).slice(0, 48).map((x) => x.z);
    }
    _invVorschlaege(dlg) {
      const q = (this._invQ || '').trim();
      const l = this._invTreffer(q);
      const exakt = q && (this._zutaten || []).concat((this._bestand || []).map((n) => ({ n: kanon(n).t }))).some((z) => norm(z.n) === norm(kanon(q).t));
      dlg.querySelector('#vsh').textContent = q ? L('Treffer für „{0}“ ({1})', q, l.length) : L('Häufige Zutaten – tippen zum Hinzufügen');
      const box = dlg.querySelector('#vs');
      box.innerHTML = (l.length ? l.map((z) => `<button class="chip" data-neu="${esc(z.n)}">${esc(z.n)}<small>${z.c}</small></button>`).join('')
          : (q ? '' : `<span class="leer">${L('Alles Wichtige ist schon da.')}</span>`))
        + (q && !exakt ? `<button class="chip hab" data-neu="${esc(q)}">＋ ${L('„{0}“ hinzufügen', esc(q))}</button>` : '');
      box.querySelectorAll('[data-neu]').forEach((b) => b.onclick = () => { this._invQ = ''; this._invFokus = false; this._hinzu(b.dataset.neu); });
    }
    _inventar() {
      this._ovArt = 'inv';
      const inv = this._bestand || [];
      const fokus = this._invFokus;
      const dlg = this._dialog(L('Meine Flaschen'), `<div class="inv">
        <div class="eingabe"><input class="suche" id="neu" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${L('Flasche oder Zutat suchen (z. B. Wodka, Limette) …')}"><button class="knopf gold" id="neuok">${L('Hinzufügen')}</button></div>
        <h3 id="vsh"></h3>
        <div class="chips" id="vs"></div>
        <h3>${L('Zu Hause ({0})', inv.length)}</h3>
        <div class="chips">${inv.length ? inv.map((n) => n === this._wahl ? `<span class="paar"><button class="chip nach" data-nach="${esc(n)}">${esc(kanon(n).t)}: ${L('leer, nachkaufen')}</button><button class="chip" data-weg="${esc(n)}">${L('nur entfernen')}</button></span>` : `<button class="chip hab" data-wahl="${esc(n)}">${esc(kanon(n).t)}<span class="x">✕</span></button>`).join('') : `<span class="leer">${L('Noch nichts eingetragen.')}</span>`}</div>
        <div class="meta" style="margin-top:14px">${L('Eis, Wasser, Zucker, Salz und Sodawasser gelten immer als vorhanden. „Limette“ zählt auch für Saft und Schale, „Rum“ auch für weißen und braunen Rum.')}</div>
      </div>`);
      const neu = dlg.querySelector('#neu');
      neu.value = this._invQ || '';
      this._invVorschlaege(dlg);
      if (fokus) { neu.focus(); neu.setSelectionRange(neu.value.length, neu.value.length); }
      const ok = () => {
        const v = neu.value.trim(); if (!v) return;
        const t = this._invTreffer(v);
        const name = t.length && norm(t[0].n).startsWith(norm(v)) && norm(t[0].n) !== norm(v) && t.filter((z) => norm(z.n).startsWith(norm(v))).length === 1 ? t[0].n : v;
        this._invQ = ''; this._hinzu(name);
      };
      neu.oninput = () => { this._invQ = neu.value; this._invVorschlaege(dlg); };
      neu.onfocus = () => { this._invFokus = true; };
      neu.onblur = () => { this._invFokus = false; };
      dlg.querySelector('#neuok').onclick = ok;
      neu.onkeydown = (e) => { if (e.key === 'Enter') ok(); };
      dlg.querySelectorAll('[data-wahl]').forEach((b) => b.onclick = () => { this._wahl = b.dataset.wahl; const y = dlg.querySelector('.inv').scrollTop; this._inventar(); this._ov.querySelector('.inv').scrollTop = y; });
      dlg.querySelectorAll('[data-nach]').forEach((b) => b.onclick = () => this._leer(b.dataset.nach));
      dlg.querySelectorAll('[data-weg]').forEach((b) => b.onclick = () => this._weg(b.dataset.weg));
    }
    async _hinzu(name) {
      name = kanon(name).t;
      if ((this._bestand || []).some((n) => kanon(n).t === name)) return;
      this._bestand = (this._bestand || []).concat([name]);
      this._render(); if (this._ovArt === 'inv') this._inventar(); if (this._ovArt === 'detail') this._detail(this._ovId);
      try { await this._hass.callService('todo', 'add_item', { item: name }, { entity_id: this._cfg.bottles }); } catch (e) { this._toast(L('Fehler beim Speichern')); }
    }
    async _weg(name) {
      this._bestand = (this._bestand || []).filter((n) => n !== name);
      this._render(); if (this._ovArt === 'inv') this._inventar();
      try { await this._hass.callService('todo', 'remove_item', { item: name }, { entity_id: this._cfg.bottles }); } catch (e) { this._toast(L('Fehler beim Entfernen')); }
    }
    // Flasche leer: aus dem Bestand nehmen und auf die Einkaufsliste setzen, mit Rückgängig
    async _leer(name) {
      const e = kanon(name), b = this._bestand || [], n = b.find((x) => x === name) || b.find((x) => kanon(x).k === e.k) || b.find((x) => deckt(kanon(x).k, e.k)); if (!n) return;
      const t = kanon(n).t; await this._weg(n); if (this._ovArt === 'detail') this._detail(this._ovId, this._ueb);
      const neu = await this._einkaufen([t], true);
      this._toast(L('{0} ist leer und steht auf der Einkaufsliste', t), async () => {
        if (neu && neu.length) try {
          // nur den offenen Eintrag, nicht einen gleichnamigen erledigten
          const r = await this._hass.callWS({ type: 'todo/item/list', entity_id: this._cfg.shopping_list }), i = (r.items || []).find((x) => x.status !== 'completed' && x.summary === t);
          if (i) await this._hass.callService('todo', 'remove_item', { item: i.uid }, { entity_id: this._cfg.shopping_list });
        } catch (e) { /* bleibt auf der Liste */ }
        await this._hinzu(n);
      });
    }
    async _einkaufen(namen, still) {
      let vorhanden = [];
      try {
        const r = await this._hass.callWS({ type: 'todo/item/list', entity_id: this._cfg.shopping_list });
        vorhanden = (r.items || []).filter((i) => i.status !== 'completed').map((i) => norm(kanon(i.summary.replace(/\s*\(\d[^)]*\)$/, '')).t));
      } catch (e) { /* weiter */ }
      const neu = namen.filter((n) => !vorhanden.includes(norm(n)));
      for (const n of neu) {
        try { await this._hass.callService('todo', 'add_item', { item: n }, { entity_id: this._cfg.shopping_list }); } catch (e) { this._toast(L('Fehler: Einkaufsliste')); return; }
      }
      if (still) return neu;
      this._toast(neu.length ? (neu.length === 1 ? L('{0} auf die Einkaufsliste gesetzt', neu[0]) : L('{0} Zutaten auf die Einkaufsliste gesetzt', neu.length)) : L('Steht schon auf der Einkaufsliste'));
    }
    _toast(t, zurueck) {
      const el = this.shadowRoot.getElementById('toast');
      el.innerHTML = `<div class="toast ${this._ovArt === 'mix' ? 'hoch' : ''}">${esc(t)}${zurueck ? `<button>${L('Rückgängig')}</button>` : ''}</div>`;
      if (zurueck) el.querySelector('button').onclick = () => { el.innerHTML = ''; zurueck(); };
      clearTimeout(this._tt); this._tt = setTimeout(() => { el.innerHTML = ''; }, zurueck ? 6000 : 2600);
    }
  }
  // Für andere Karten und Skripte: Zutaten erkennen, Gekauftes in die Flaschenliste übernehmen
  window.barkeeperCard = {
    version: VERSION, cards: KARTEN, kanon, deckt, schritte,
    async gekauft(hass, name, liste) {
      const e = kanon(name); if (e.frei || e.k === '*') return null;
      const r = await hass.callWS({ type: 'todo/item/list', entity_id: liste });
      if ((r.items || []).some((i) => i.status !== 'completed' && kanon(i.summary).t === e.t)) return null;
      await hass.callService('todo', 'add_item', { item: e.t }, { entity_id: liste });
      return e.t;
    },
  };
  if (!customElements.get('barkeeper-card')) customElements.define('barkeeper-card', BarkeeperCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: 'barkeeper-card', name: 'Barkeeper', description: 'Enter your bottles, find the cocktails you can mix, add what is missing to your shopping list', preview: false, documentationURL: 'https://github.com/caterashi/barkeeper-card' });
  console.info(`%c BARKEEPER-CARD %c ${VERSION} `, 'background:#ffb84d;color:#1a1206', 'background:#1a1f2e;color:#fff');
})();
