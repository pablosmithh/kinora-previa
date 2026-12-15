/* STELO v4 — página com as fotos reais. Textos escritos direto em en/de/fr/it (ver COPY.md). */
(function(){
"use strict";
var CORES=[
 {id:"pinot-noir",nome:"Pinot",acab:"g",c:"#7a1c27",ac:"#7a1c27",bg:"#f4e8e3",bg2:"#ecd5ce",ink:"#2a1416",tink:"#fff",cbg:"#f1dcd7"},
 {id:"mia-pink",nome:"Blush",acab:"g",c:"#e9c3c5",ac:"#a3505a",bg:"#f9efef",bg2:"#f2dddd",ink:"#3a2220",tink:"#3a2220",tt:"#ffffff",cbg:"#f7e4e4"},
 {id:"lucky-jade",nome:"Jade",acab:"g",c:"#0f5a47",ac:"#0f5a47",bg:"#e7f0eb",bg2:"#d3e4db",ink:"#12261f",tink:"#fff",cbg:"#d9e8e0"},
 {id:"love-sparks",nome:"Opal",acab:"i",c:"#d63c8f",ac:"#b0287a",bg:"#f9ebf3",bg2:"#f1d5e5",ink:"#3a1428",tink:"#fff",cbg:"#f5dcea",grad:"linear-gradient(100deg,#e2449a,#b866d6 38%,#ef8fbf 68%,#e2449a)"},
 {id:"espresso",nome:"Espresso",acab:"m",c:"#6b4a3c",ac:"#6b4a3c",bg:"#f2eae3",bg2:"#e5d7cb",ink:"#2a1a12",tink:"#fff",cbg:"#e8dbd0"},
 {id:"darknight",nome:"Noir",acab:"m",c:"#2b2a2c",ac:"#2b2a2c",bg:"#edecea",bg2:"#dddbd7",ink:"#18181a",tink:"#fff",cbg:"#e2e0dc"}
];
var T={
en:{nav1:"The click",nav2:"Colours",nav3:"Questions",langLabel:"Language",
eyebrow:"Stainless-steel wine glass · magnetic stem",h1a:"Stem on for dinner.",h1b:"Stem off for the lake.",
lead:"A double-wall steel wine glass whose stem holds on with a magnet. Pull it off, click on the lid, and the same glass goes in your bag – to the boat, the pool or the balcony, where glass usually stays at home.",
colour:"Colour",fg:"gloss",fm:"matte",fi:"iridescent",buyC:"Order {c}",vat:"incl. VAT · free tracked shipping",
t1:"Free tracked shipping · We ship to all of Europe",t4:"Due to high demand, shipping may be delayed by 7–8 days",t2:"14 days to return",t3:"Secure card payment",
soon:"Our shop opens in a few days. Write to hello@kinorastudio.ch and we will put one aside for you.",
seloK:"Stem off",seloT:"a travel cup in one pull",
f1:"Double-wall stainless steel",f2:"Magnetic stem that comes off",f3:"Lid with splash-proof spout",f4:"Holds temperature 7–12 h",
ima_k:"01 · The stem",ima_h:"Pull the stem. It lets go.",ima_p:"There is no thread to screw and no rubber ring to lose. One magnet sits under the cup, another in the top of the stem. Pull straight down and the stem comes off. Bring it close and it finds its place by itself – you hear the click.",
s1:"Pull straight down",s2:"Bring it close",s3:"Click – a wine glass again",click:"click",
via_k:"02 · Without the stem",via_h:"Without the stem, it's a cup for the road.",via_p:"Put the lid on and the glass becomes a low, steady tumbler. It fits in a tote bag, a cup holder or a picnic basket, and it stays upright when the boat rocks.",
via_l1:"Lid with a sliding, splash-proof spout",via_l2:"Low centre of gravity: hard to knock over",via_l3:"The stem travels flat in your bag",
cmp_k:"03 · Glass or steel",cmp_h:"Everything a wine glass does, minus the shards.",cmp_a:"Ordinary wine glass",
rows:[["If it falls on stone","It breaks","It won't shatter"],["In your bag","Wrapped in a towel – still a risk","Lid on, stem flat, done"],["On a warm evening","The wine warms up in your hand","Two steel walls keep it cool"],["On the table","Drops and rings on the wood","Stays dry on the outside"],["At the pool or on the boat","Often not allowed","Steel – no problem"]],
lug_k:"04 · Where it goes",lug_h:"Bring your wine where glass isn't allowed.",lug_p:"Lake shores, pool decks, sailing boats and campsites share one rule: no glass. STELO is steel, so it comes along – and still looks like it belongs on a laid table.",
places:["On the balcony","On the boat","By the lake","In the garden"],
den_k:"05 · Inside",den_h:"Inside: brushed steel and a layer of air.",den_p:"The cup is made of two steel walls with an insulating gap between them. The cold stays in the wine, not in your hand, and the outside stays dry. Inside is plain brushed stainless steel: it doesn't hold smells and doesn't change the taste.",
den_l1:"Food-safe stainless steel inside",den_l2:"Works for coffee and tea too",den_l3:"Wash by hand with warm water",den_nl:"cold or hot (manufacturer's figure)",
cor_k:"06 · Colours",cor_h:"Six colours, two finishes.",cor_p:"Gloss for Pinot, Blush and Jade, a shimmer that changes with the light for Opal, soft matte for Espresso and Noir. Tap a colour and the page changes with it.",
choose:"Choose",chosen:"Selected",
pre_k:"07 · As a gift",pre_h:"For the friend who already owns every glass.",pre_p:"Wine lovers have glasses. Not one they can take to the lake. Order two in different colours – one to give, one for the evening you share the bottle.",pre_b:"Pick two colours",
cx_k:"08 · In the parcel",cx_h:"Three parts. One glass.",
parts:[["The cup","Double-wall stainless steel, magnet in the base."],["The stem","Magnet on top, a wide foot that stands steady."],["The lid","Splash-proof spout with a slider."]],
faq_h:"Before you order",
faq:[["Does the stem really stay on?","Yes, in normal use: drinking, toasting, putting the glass down. It only comes off when you pull it straight down on purpose."],["Can I see the colour of the wine?","No – the cup is steel, not glass. In return it doesn't break, keeps the wine cool and stays dry on the outside."],["Can it go in the dishwasher?","We recommend washing it by hand with warm water and a soft sponge. That keeps the colour as it is."],["Is it only for wine?","No. The double wall also keeps coffee and tea warm, and with the lid it works as a travel cup."],["How is it shipped?","Shipping is free. As soon as your glass is on its way, you get the tracking number by e-mail."],["What if I don't like it?","You have 14 days to send it back. Write to hello@kinorastudio.ch and we will tell you how."]],
fin_h:"Your next glass by the lake, in {c}.",fin_p:"Free tracked shipping and 14 days to return.",
thanks:"Thank you! Your order is confirmed. You will receive the tracking number by e-mail.",imprint:"Imprint",privacy:"Privacy",terms:"Terms & returns"},
de:{nav1:"Der Klick",nav2:"Farben",nav3:"Fragen",langLabel:"Sprache",
eyebrow:"Weinglas aus Edelstahl · magnetischer Stiel",h1a:"Mit Stiel zum Znacht.",h1b:"Ohne Stiel an den See.",
lead:"Ein doppelwandiges Weinglas aus Edelstahl, dessen Stiel mit einem Magneten hält. Stiel abziehen, Deckel drauf – und dasselbe Glas kommt mit aufs Boot, an den Pool oder auf den Balkon, wo Glas sonst zu Hause bleibt.",
colour:"Farbe",fg:"glänzend",fm:"matt",fi:"schimmernd",buyC:"{c} bestellen",vat:"inkl. MwSt. · gratis Versand mit Tracking",
t1:"Gratis Versand mit Tracking · Wir liefern in ganz Europa",t4:"Wegen hoher Nachfrage kann sich der Versand um 7–8 Tage verzögern",t2:"14 Tage Rückgaberecht",t3:"Sichere Kartenzahlung",
soon:"Unser Shop öffnet in wenigen Tagen. Schreiben Sie an hello@kinorastudio.ch – wir legen Ihnen eines zur Seite.",
seloK:"Ohne Stiel",seloT:"in einem Zug zum Becher",
f1:"Doppelwandiger Edelstahl",f2:"Magnetischer Stiel zum Abnehmen",f3:"Deckel mit Spritzschutz",f4:"Hält 7–12 h die Temperatur",
ima_k:"01 · Der Stiel",ima_h:"Stiel abziehen. Er lässt los.",ima_p:"Kein Gewinde, kein Gummiring, der verloren geht. Ein Magnet sitzt unter dem Becher, ein zweiter oben im Stiel. Ziehen Sie gerade nach unten, und der Stiel löst sich. Halten Sie ihn wieder darunter, findet er seinen Platz von selbst – mit einem hörbaren Klick.",
s1:"Gerade nach unten ziehen",s2:"Wieder ansetzen",s3:"Klick – wieder ein Weinglas",click:"Klick",
via_k:"02 · Ohne Stiel",via_h:"Ohne Stiel wird es zum Becher für unterwegs.",via_p:"Deckel drauf, und aus dem Glas wird ein niedriger, standfester Becher. Er passt in die Tasche, in den Becherhalter oder in den Picknickkorb und bleibt stehen, wenn das Boot schaukelt.",
via_l1:"Deckel mit verschiebbarer, spritzgeschützter Trinköffnung",via_l2:"Tiefer Schwerpunkt: kippt kaum",via_l3:"Der Stiel reist flach in der Tasche",
cmp_k:"03 · Glas oder Stahl",cmp_h:"Alles, was ein Weinglas kann – nur ohne Scherben.",cmp_a:"Gewöhnliches Weinglas",
rows:[["Fällt es auf Stein","Es zerbricht","Es zerbricht nicht"],["In der Tasche","In ein Tuch gewickelt – trotzdem ein Risiko","Deckel drauf, Stiel flach, fertig"],["An einem warmen Abend","Der Wein wird in der Hand warm","Zwei Stahlwände halten ihn kühl"],["Auf dem Tisch","Tropfen und Ränder auf dem Holz","Bleibt aussen trocken"],["Am Pool oder auf dem Boot","Oft nicht erlaubt","Stahl – kein Problem"]],
lug_k:"04 · Wohin damit",lug_h:"Nehmen Sie Ihren Wein dorthin mit, wo Glas verboten ist.",lug_p:"Seeufer, Badis, Segelboote und Campingplätze haben eine Regel gemeinsam: kein Glas. STELO ist aus Stahl, darf also mit – und sieht trotzdem aus, als gehöre es auf den gedeckten Tisch.",
places:["Auf dem Balkon","Auf dem Boot","Am See","Im Garten"],
den_k:"05 · Innen",den_h:"Innen: gebürsteter Stahl und eine Schicht Luft.",den_p:"Der Becher besteht aus zwei Stahlwänden mit einem isolierenden Zwischenraum. Die Kälte bleibt im Wein statt in Ihrer Hand, und aussen bildet sich kein Kondenswasser. Innen ist schlichter gebürsteter Edelstahl: Er nimmt keine Gerüche an und verändert den Geschmack nicht.",
den_l1:"Lebensmittelechter Edelstahl innen",den_l2:"Auch für Kaffee und Tee",den_l3:"Von Hand mit warmem Wasser spülen",den_nl:"kalt oder warm (Herstellerangabe)",
cor_k:"06 · Farben",cor_h:"Sechs Farben, zwei Oberflächen.",cor_p:"Glänzend in Pinot, Blush und Jade, ein Schimmer, der mit dem Licht wechselt, in Opal, samtig matt in Espresso und Noir. Tippen Sie auf eine Farbe – die Seite wechselt mit.",
choose:"Wählen",chosen:"Gewählt",
pre_k:"07 · Als Geschenk",pre_h:"Für alle, die schon jedes Glas besitzen.",pre_p:"Weinliebhaber haben Gläser. Aber keines, das mit an den See darf. Bestellen Sie zwei in verschiedenen Farben – eines zum Verschenken, eines für den Abend, an dem Sie die Flasche teilen.",pre_b:"Zwei Farben wählen",
cx_k:"08 · Im Paket",cx_h:"Drei Teile. Ein Glas.",
parts:[["Der Becher","Doppelwandiger Edelstahl, Magnet im Boden."],["Der Stiel","Magnet oben, breiter Fuss für sicheren Stand."],["Der Deckel","Spritzgeschützte Trinköffnung mit Schieber."]],
faq_h:"Bevor Sie bestellen",
faq:[["Hält der Stiel wirklich?","Ja, im normalen Gebrauch: trinken, anstossen, abstellen. Er löst sich nur, wenn Sie ihn bewusst gerade nach unten ziehen."],["Sieht man die Farbe des Weins?","Nein – der Becher ist aus Stahl, nicht aus Glas. Dafür zerbricht er nicht, hält den Wein kühl und bleibt aussen trocken."],["Darf es in die Spülmaschine?","Wir empfehlen, es von Hand mit warmem Wasser und einem weichen Schwamm zu spülen. So bleibt die Farbe, wie sie ist."],["Nur für Wein?","Nein. Die doppelte Wand hält auch Kaffee und Tee warm, und mit Deckel ist es ein Becher für unterwegs."],["Wie wird versendet?","Der Versand ist gratis. Sobald Ihr Glas unterwegs ist, erhalten Sie die Trackingnummer per E-Mail."],["Und wenn es mir nicht gefällt?","Sie haben 14 Tage Zeit, es zurückzusenden. Schreiben Sie an hello@kinorastudio.ch – wir sagen Ihnen, wie."]],
fin_h:"Ihr nächstes Glas am See – in {c}.",fin_p:"Gratis Versand mit Tracking und 14 Tage Rückgaberecht.",
thanks:"Vielen Dank! Ihre Bestellung ist bestätigt. Die Trackingnummer erhalten Sie per E-Mail.",imprint:"Impressum",privacy:"Datenschutz",terms:"AGB & Rückgabe"},
fr:{nav1:"Le clic",nav2:"Couleurs",nav3:"Questions",langLabel:"Langue",
eyebrow:"Verre à vin en inox · pied magnétique",h1a:"Avec le pied pour le dîner.",h1b:"Sans le pied pour le lac.",
lead:"Un verre à vin en inox à double paroi, dont le pied tient grâce à un aimant. Retirez le pied, posez le couvercle : le même verre vous suit sur le bateau, au bord de la piscine ou sur le balcon, là où le verre reste d'habitude à la maison.",
colour:"Couleur",fg:"brillant",fm:"mat",fi:"irisé",buyC:"Commander {c}",vat:"TVA incluse · livraison offerte avec suivi",
t1:"Livraison offerte avec suivi · Nous livrons dans toute l'Europe",t4:"En raison d'une forte demande, la livraison peut être retardée de 7 à 8 jours",t2:"14 jours pour retourner",t3:"Paiement sécurisé par carte",
soon:"Notre boutique ouvre dans quelques jours. Écrivez à hello@kinorastudio.ch et nous vous en mettons un de côté.",
seloK:"Sans le pied",seloT:"un gobelet en un geste",
f1:"Inox à double paroi",f2:"Pied magnétique amovible",f3:"Couvercle anti-éclaboussures",f4:"Garde la température 7–12 h",
ima_k:"01 · Le pied",ima_h:"Tirez sur le pied. Il se détache.",ima_p:"Pas de filetage à visser, pas de joint à perdre. Un aimant se trouve sous la coupe, un autre en haut du pied. Tirez bien droit vers le bas et le pied se libère. Approchez-le et il retrouve sa place tout seul – avec un clic qu'on entend.",
s1:"Tirer droit vers le bas",s2:"Approcher",s3:"Clic – de nouveau un verre à vin",click:"clic",
via_k:"02 · Sans le pied",via_h:"Sans le pied, c'est un gobelet pour la route.",via_p:"Posez le couvercle et le verre devient un gobelet bas et stable. Il se glisse dans un sac, un porte-gobelet ou un panier de pique-nique, et reste debout quand le bateau tangue.",
via_l1:"Couvercle à bec coulissant anti-éclaboussures",via_l2:"Centre de gravité bas : difficile à renverser",via_l3:"Le pied voyage à plat dans le sac",
cmp_k:"03 · Verre ou acier",cmp_h:"Tout ce que fait un verre à vin, sans les éclats.",cmp_a:"Verre à vin classique",
rows:[["S'il tombe sur la pierre","Il se brise","Il ne se brise pas"],["Dans le sac","Enveloppé dans un torchon – toujours un risque","Couvercle posé, pied à plat, c'est rangé"],["Un soir d'été","Le vin se réchauffe dans la main","Deux parois d'acier le gardent frais"],["Sur la table","Gouttes et auréoles sur le bois","Reste sec à l'extérieur"],["À la piscine ou sur le bateau","Souvent interdit","De l'acier – aucun souci"]],
lug_k:"04 · Où l'emporter",lug_h:"Emportez votre vin là où le verre est interdit.",lug_p:"Rives du lac, piscines, voiliers et campings partagent une même règle : pas de verre. STELO est en acier, il a donc le droit de venir – et il garde pourtant toute sa place sur une table dressée.",
places:["Sur le balcon","Sur le bateau","Au bord du lac","Au jardin"],
den_k:"05 · À l'intérieur",den_h:"À l'intérieur : de l'acier brossé et une couche d'air.",den_p:"La coupe est faite de deux parois d'acier séparées par un espace isolant. Le froid reste dans le vin, pas dans votre main, et l'extérieur reste sec. L'intérieur est en inox brossé, tout simplement : il ne garde pas les odeurs et ne change pas le goût.",
den_l1:"Inox alimentaire à l'intérieur",den_l2:"Aussi pour le café et le thé",den_l3:"Lavage à la main à l'eau tiède",den_nl:"au frais ou au chaud (donnée du fabricant)",
cor_k:"06 · Couleurs",cor_h:"Six couleurs, deux finitions.",cor_p:"Brillant pour Pinot, Blush et Jade, un reflet qui change avec la lumière pour Opal, un mat velouté pour Espresso et Noir. Touchez une couleur : la page change avec elle.",
choose:"Choisir",chosen:"Choisi",
pre_k:"07 · À offrir",pre_h:"Pour l'ami qui a déjà tous les verres.",pre_p:"Les amateurs de vin ont des verres. Aucun qu'ils puissent emporter au lac. Commandez-en deux de couleurs différentes : un à offrir, un pour le soir où vous partagerez la bouteille.",pre_b:"Choisir deux couleurs",
cx_k:"08 · Dans le colis",cx_h:"Trois pièces. Un verre.",
parts:[["La coupe","Inox à double paroi, aimant dans le fond."],["Le pied","Aimant en haut, base large qui tient bien."],["Le couvercle","Bec anti-éclaboussures avec curseur."]],
faq_h:"Avant de commander",
faq:[["Le pied tient-il vraiment ?","Oui, pour un usage normal : boire, trinquer, poser le verre. Il ne se détache que si vous le tirez volontairement bien droit vers le bas."],["Voit-on la couleur du vin ?","Non : la coupe est en acier, pas en verre. En échange, elle ne casse pas, garde le vin frais et reste sèche à l'extérieur."],["Va-t-il au lave-vaisselle ?","Nous conseillons de le laver à la main, à l'eau tiède avec une éponge douce. La couleur reste ainsi intacte."],["Seulement pour le vin ?","Non. La double paroi garde aussi le café et le thé au chaud, et avec le couvercle, c'est un gobelet de voyage."],["Comment est-il expédié ?","La livraison est offerte. Dès que votre verre part, vous recevez le numéro de suivi par e-mail."],["Et s'il ne me plaît pas ?","Vous avez 14 jours pour le renvoyer. Écrivez à hello@kinorastudio.ch, nous vous expliquons comment."]],
fin_h:"Votre prochain verre au bord du lac, en {c}.",fin_p:"Livraison offerte avec suivi et 14 jours pour retourner.",
thanks:"Merci ! Votre commande est confirmée. Vous recevrez le numéro de suivi par e-mail.",imprint:"Mentions légales",privacy:"Confidentialité",terms:"CGV & retours"},
it:{nav1:"Il clic",nav2:"Colori",nav3:"Domande",langLabel:"Lingua",
eyebrow:"Calice in acciaio inox · stelo magnetico",h1a:"Con lo stelo per la cena.",h1b:"Senza stelo per il lago.",
lead:"Un calice in acciaio inox a doppia parete, con lo stelo che si aggancia grazie a un magnete. Togli lo stelo, metti il coperchio: lo stesso calice viene con te in barca, a bordo piscina o sul balcone, dove il vetro di solito resta a casa.",
colour:"Colore",fg:"lucido",fm:"opaco",fi:"iridescente",buyC:"Ordina {c}",vat:"IVA inclusa · spedizione gratuita tracciata",
t1:"Spedizione gratuita tracciata · Spediamo in tutta Europa",t4:"A causa dell'elevata richiesta, la spedizione può subire un ritardo di 7–8 giorni",t2:"14 giorni per il reso",t3:"Pagamento sicuro con carta",
soon:"Il nostro negozio apre tra pochi giorni. Scrivi a hello@kinorastudio.ch e te ne teniamo uno da parte.",
seloK:"Senza stelo",seloT:"un bicchiere da viaggio in un gesto",
f1:"Acciaio inox a doppia parete",f2:"Stelo magnetico removibile",f3:"Coperchio antischizzo",f4:"Mantiene la temperatura 7–12 h",
ima_k:"01 · Lo stelo",ima_h:"Tira lo stelo. Si stacca.",ima_p:"Niente filetto da avvitare, niente guarnizione da perdere. Un magnete è sotto la coppa, un altro in cima allo stelo. Tira dritto verso il basso e lo stelo si libera. Avvicinalo e ritrova il suo posto da solo, con un clic che si sente.",
s1:"Tira dritto verso il basso",s2:"Avvicina",s3:"Clic: di nuovo un calice",click:"clic",
via_k:"02 · Senza stelo",via_h:"Senza stelo è un bicchiere da viaggio.",via_p:"Metti il coperchio e il calice diventa un bicchiere basso e stabile. Entra in borsa, nel portabicchieri o nel cestino da picnic, e resta in piedi quando la barca dondola.",
via_l1:"Coperchio con beccuccio scorrevole antischizzo",via_l2:"Baricentro basso: difficile da rovesciare",via_l3:"Lo stelo viaggia piatto in borsa",
cmp_k:"03 · Vetro o acciaio",cmp_h:"Tutto quello che fa un calice, senza i cocci.",cmp_a:"Calice di vetro",
rows:[["Se cade sulla pietra","Si rompe","Non si frantuma"],["In borsa","Avvolto in un canovaccio, e resta un rischio","Coperchio, stelo piatto, fatto"],["In una sera d'estate","Il vino si scalda in mano","Due pareti d'acciaio lo tengono fresco"],["Sul tavolo","Gocce e aloni sul legno","Fuori resta asciutto"],["In piscina o in barca","Spesso vietato","È acciaio: nessun problema"]],
lug_k:"04 · Dove portarlo",lug_h:"Porta il tuo vino dove il vetro è vietato.",lug_p:"Rive del lago, piscine, barche a vela e campeggi hanno una regola in comune: niente vetro. STELO è d'acciaio, quindi può venire, e sta comunque bene su una tavola apparecchiata.",
places:["Sul balcone","In barca","Al lago","In giardino"],
den_k:"05 · Dentro",den_h:"Dentro: acciaio spazzolato e uno strato d'aria.",den_p:"La coppa è fatta di due pareti d'acciaio con un'intercapedine isolante. Il fresco resta nel vino, non nella tua mano, e fuori non si forma condensa. L'interno è semplice acciaio inox spazzolato: non trattiene odori e non cambia il sapore.",
den_l1:"Acciaio inox per alimenti all'interno",den_l2:"Anche per caffè e tè",den_l3:"Lavare a mano con acqua tiepida",den_nl:"freddo o caldo (dato del produttore)",
cor_k:"06 · Colori",cor_h:"Sei colori, due finiture.",cor_p:"Lucido per Pinot, Blush e Jade, un riflesso che cambia con la luce per Opal, opaco vellutato per Espresso e Noir. Tocca un colore: la pagina cambia con lui.",
choose:"Scegli",chosen:"Scelto",
pre_k:"07 · Da regalare",pre_h:"Per chi ha già tutti i bicchieri.",pre_p:"Chi ama il vino ha già i calici. Nessuno da portare al lago. Ordinane due di colori diversi: uno da regalare, uno per la sera in cui dividerete la bottiglia.",pre_b:"Scegli due colori",
cx_k:"08 · Nel pacco",cx_h:"Tre pezzi. Un calice.",
parts:[["La coppa","Acciaio inox a doppia parete, magnete nel fondo."],["Lo stelo","Magnete in cima, base larga e stabile."],["Il coperchio","Beccuccio antischizzo con cursore."]],
faq_h:"Prima di ordinare",
faq:[["Lo stelo tiene davvero?","Sì, nell'uso normale: bere, brindare, appoggiare il calice. Si stacca solo se lo tiri apposta dritto verso il basso."],["Si vede il colore del vino?","No: la coppa è d'acciaio, non di vetro. In cambio non si rompe, tiene il vino fresco e fuori resta asciutta."],["Va in lavastoviglie?","Consigliamo di lavarlo a mano con acqua tiepida e una spugna morbida. Così il colore resta com'è."],["Solo per il vino?","No. La doppia parete tiene caldi anche caffè e tè, e con il coperchio diventa un bicchiere da viaggio."],["Come viene spedito?","La spedizione è gratuita. Appena il tuo calice parte, ricevi il numero di tracciamento via e-mail."],["E se non mi piace?","Hai 14 giorni per rimandarlo indietro. Scrivi a hello@kinorastudio.ch e ti spieghiamo come."]],
fin_h:"Il tuo prossimo calice al lago, in {c}.",fin_p:"Spedizione gratuita tracciata e 14 giorni per il reso.",
thanks:"Grazie! Il tuo ordine è confermato. Riceverai il numero di tracciamento via e-mail.",imprint:"Note legali",privacy:"Privacy",terms:"Condizioni e resi"}
};
var LANGS=["en","de","fr","it"];
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var TK={
en:{p1:"1 glass",p2:"2 glasses",p3:"3 glasses",save:"Save {x}",kitT:"Your colours:",kitH:"Tap a colour above to change the highlighted one.",buyN:"Order {n} glasses",packs:"How many?"},
de:{p1:"1 Glas",p2:"2 Gläser",p3:"3 Gläser",save:"Sie sparen {x}",kitT:"Ihre Farben:",kitH:"Tippen Sie oben auf eine Farbe, um die markierte zu ändern.",buyN:"{n} Gläser bestellen",packs:"Wie viele?"},
fr:{p1:"1 verre",p2:"2 verres",p3:"3 verres",save:"Économisez {x}",kitT:"Vos couleurs :",kitH:"Touchez une couleur ci-dessus pour changer celle qui est encadrée.",buyN:"Commander {n} verres",packs:"Combien ?"},
it:{p1:"1 calice",p2:"2 calici",p3:"3 calici",save:"Risparmi {x}",kitT:"I tuoi colori:",kitH:"Tocca un colore qui sopra per cambiare quello evidenziato.",buyN:"Ordina {n} calici",packs:"Quanti?"}
};
Object.keys(TK).forEach(function(l){if(T[l])for(var k in TK[l])T[l][k]=TK[l][k]});
var lang="en",cor=CORES[0],N=1,KIT=[],VAGA=0;
try{var s=localStorage.getItem("stelo-lang"),q=(location.search.match(/[?&]lang=(\w\w)/)||[])[1];
 if(q&&LANGS.indexOf(q)>-1)lang=q;else if(s&&LANGS.indexOf(s)>-1)lang=s;else{var L=navigator.languages||[navigator.language||""];for(var i=0;i<L.length;i++){var c=(L[i]||"").slice(0,2).toLowerCase();if(LANGS.indexOf(c)>-1){lang=c;break}}}
 var sc=localStorage.getItem("stelo-cor");CORES.forEach(function(x){if(x.id===sc)cor=x});
}catch(e){}
var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var reg=((navigator.languages||[navigator.language||""]).join(" ").match(/-(CH|LI)\b/i)||[])[1];
var MOEDA=(/Zurich|Vaduz|Busingen/.test(tz)||reg)?"CHF":"EUR";
var P=(window.STELO&&window.STELO.preco)||{CHF:39,EUR:39};
var PK=(window.STELO&&window.STELO.pacotes)||{2:{CHF:69,EUR:69},3:{CHF:95,EUR:95}};
function valor(n){return n===1?P[MOEDA]:PK[n][MOEDA]}
function fmt(v){return MOEDA==="CHF"?"CHF "+v+".–":"€ "+v}
function preco(n){return fmt(valor(n||N))}
function t(k){return (T[lang]&&T[lang][k]!=null)?T[lang][k]:T.en[k]}
function acab(x){return t(x.acab==="m"?"fm":x.acab==="i"?"fi":"fg")}

/* amostras e cartões de cor */
function fazAmostras(ul){CORES.forEach(function(x){var li=document.createElement("li"),b=document.createElement("button");b.className="amostra";b.type="button";b.dataset.cor=x.id;b.style.setProperty("--sw",x.grad||x.c);b.setAttribute("aria-label",x.nome);b.addEventListener("click",function(){escolhe(x)});li.appendChild(b);ul.appendChild(li)})}
fazAmostras($("#amostras"));fazAmostras($("#amostras2"));
var grade=$("#grade-cores");
CORES.forEach(function(x){var b=document.createElement("button");b.type="button";b.className="cartao revela";b.dataset.cor=x.id;b.style.setProperty("--cbg",x.cbg);
 b.innerHTML='<img src="img/marca/taca-'+x.id+'.webp" alt="STELO '+x.nome+'" width="431" height="1034"><b translate="no">'+x.nome+'</b><small data-acab="'+x.acab+'"></small><span class="esc"></span>';
 b.addEventListener("click",function(){escolhe(x);document.getElementById("comprar").scrollIntoView({behavior:"smooth"})});grade.appendChild(b)});
CORES.forEach(function(x){var i=new Image();i.src="img/marca/taca-"+x.id+".webp"});

var A=$("#taca-a"),B=$("#taca-b"),primeira=true;
function escolhe(x){
 if(N>1&&!primeira){KIT[VAGA]=x;VAGA=(VAGA+1)%N}
 var mudou=x!==cor;cor=x;try{localStorage.setItem("stelo-cor",x.id)}catch(e){}
 var R=document.documentElement.style;
 R.setProperty("--c",x.c);R.setProperty("--ac",x.ac);R.setProperty("--bg",x.bg);R.setProperty("--bg2",x.bg2);R.setProperty("--ink",x.ink);R.setProperty("--tink",x.tink);
 R.setProperty("--topo",x.grad||x.c);R.setProperty("--topo-txt",x.tt||x.c);
 var mt=$('meta[name="theme-color"]');if(mt)mt.content=x.c;
 var nova="img/marca/taca-"+x.id+".webp";
 if(primeira){A.src=nova}
 else if(mudou){B.src=nova;B.classList.remove("sai");A.classList.add("sai");var tmp=A;A=B;B=tmp}
 var fx=CORES[(CORES.indexOf(x)+3)%CORES.length],fr=$("#frente");fr.style.opacity=0;setTimeout(function(){fr.src="img/marca/taca-"+fx.id+".webp";fr.style.opacity=.92},primeira?0:300);
 $("#nome-cor").textContent=x.nome;$("#mini-nome").textContent=x.nome;
 $$(".amostra,.cartao").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.cor===x.id?"true":"false")});
 primeira=false;textos();
}
function textos(){
 $$("[data-t='buy']").forEach(function(s){s.textContent=N>1?t("buyN").replace("{n}",N):t("buyC").replace("{c}",cor.nome)});
 $$("[data-preco]").forEach(function(el){el.textContent=preco()});
 $$("[data-pp]").forEach(function(el){el.textContent=preco(+el.dataset.pp)});
 $$("[data-save]").forEach(function(el){var n=+el.dataset.save,s=n*P[MOEDA]-valor(n);el.textContent=s>0?t("save").replace("{x}",fmt(s)):""});
 $("#pacotes").setAttribute("aria-label",t("packs"));
 $$(".pac").forEach(function(b){b.setAttribute("aria-checked",+b.dataset.n===N?"true":"false")});
 var k=$("#kit");k.hidden=N<2;if(N>1){$("#kit-cores").innerHTML=KIT.map(function(x,i){return '<span class="ch'+(i===VAGA?" prox":"")+'" style="--sw:'+(x.grad||x.c)+'"><i></i>'+x.nome+"</span>"}).join(" ")}
 $("#fin-h").innerHTML=t("fin_h").replace("{c}",'<em translate="no">'+cor.nome+"</em>");
 $$(".cartao").forEach(function(b){b.querySelector(".esc").textContent=b.dataset.cor===cor.id?t("chosen"):t("choose")});
 $$("[data-acab]").forEach(function(s){s.textContent=t(s.dataset.acab==="m"?"fm":s.dataset.acab==="i"?"fi":"fg")});
 $("#acab-cor").textContent=acab(cor);
}

/* idioma */
function aplica(l){
 lang=l;document.documentElement.lang=l;$("#lingua").value=l;$("#lingua").setAttribute("aria-label",t("langLabel"));try{localStorage.setItem("stelo-lang",l)}catch(e){}
 $$("[data-t]").forEach(function(el){var v=t(el.dataset.t);if(typeof v==="string")el.textContent=v});
 $$("[data-preco]").forEach(function(el){el.textContent=preco()});
 $("#linhas").innerHTML=t("rows").map(function(r){return "<tr><td>"+r[0]+"</td><td>"+r[1]+"</td><td>"+r[2]+"</td></tr>"}).join("");
 $$("#mosaico figcaption").forEach(function(f,i){f.textContent=t("places")[i]});
 $$("#pecas article").forEach(function(a,i){a.querySelector("h3").textContent=t("parts")[i][0];a.querySelector("p").textContent=t("parts")[i][1]});
 $("#lista-faq").innerHTML=t("faq").map(function(f){return "<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>"}).join("");
 document.title="STELO – "+t("h1a")+" "+t("h1b");
 $$(".titulo [data-t]").forEach(function(el){var n=0;el.innerHTML=el.textContent.split(/\s+/).filter(Boolean).map(function(w){return '<span class="pal" style="--i:'+(n++)+'"><span>'+w+"</span></span>"}).join(" ")});
 var de=l==="de",lk=$$(".rodape nav a");lk[0].href="legal/"+(de?"impressum":"imprint")+".html";lk[1].href="legal/"+(de?"datenschutz":"privacy")+".html";lk[2].href="legal/"+(de?"agb":"terms")+".html";
 textos();
}
$("#lingua").addEventListener("change",function(e){aplica(e.target.value)});

/* kit: 1, 2 ou 3 taças (um de cada cor, a pessoa troca) */
$$(".pac").forEach(function(b){b.addEventListener("click",function(){
 N=+b.dataset.n;VAGA=0;var i=CORES.indexOf(cor);KIT=[];for(var j=0;j<N;j++)KIT.push(CORES[(i+j)%CORES.length]);
 if(N>1)VAGA=1%N;textos();
})});

/* compra */
$$("[data-compra]").forEach(function(a){a.addEventListener("click",function(e){
 var S=window.STELO||{},link=(N===1?S.checkout:S["checkout"+N])||"";
 e.preventDefault();
 if(!link){$("#aviso-loja").hidden=false;document.getElementById("comprar").scrollIntoView({behavior:"smooth"});return}
 try{var PR=(S.pacotes&&S.pacotes[N])||S.preco||{};window.steloCheckout&&window.steloCheckout(PR.CHF||39)}catch(_){}
 location.href=link+(link.indexOf("?")>-1?"&":"?")+"client_reference_id="+encodeURIComponent(N>1?KIT.map(function(x){return x.id}).join("_"):cor.id)+"&locale="+lang;
})});

/* revelar ao rolar */
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("vista");$$(".titulo",en.target).forEach(function(h){h.classList.add("vista")});io.unobserve(en.target)}})},{rootMargin:"0px 0px -8% 0px"});
$$(".revela,.titulo").forEach(function(el,i){if(el.classList.contains("revela"))el.style.transitionDelay=(i%3)*0.08+"s";io.observe(el)});

/* rolagem: topo, barra, ímã, paralaxe */
var topo=$("#topo"),bc=$("#barra-compra"),heroi=$("#comprar"),ima=$("#ima"),haste=$("#haste"),anel=$("#anel"),clic=$("#clic"),passos=$$("#passos li"),fotos=$$(".foto img,.mosaico img,.final .fundo img");
var reduz=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function cl(v){return v<0?0:v>1?1:v}
function sv(v){return v*v*(3-2*v)}
function volta(v){var c1=1.9,c3=c1+1;return 1+c3*Math.pow(v-1,3)+c1*Math.pow(v-1,2)}
function quadro(){
 var y=scrollY,vh=innerHeight;
 topo.classList.toggle("solido",y>30);
 bc.classList.toggle("vista",y>heroi.offsetHeight*.7);
 var r=ima.getBoundingClientRect(),tot=ima.offsetHeight-vh,p=cl(-r.top/tot);
 var h=haste.parentNode.offsetHeight,off;
 /* 0–.30 solta · .30–.55 afastada · .55–.77 volta com mola · clique perto de .8 */
 if(p<.30)off=-.104+sv(p/.30)*.224;
 else if(p<.55)off=.12+Math.sin((p-.30)/.25*Math.PI)*.012;
 else off=.12-volta(cl((p-.55)/.22))*.224;
 haste.style.transform="translateY("+(off*h)+"px)";
 var c=cl(1-Math.abs(p-.8)/.08);anel.style.opacity=c*.9;anel.style.transform="scale("+(1+(1-c)*.6)+")";clic.style.opacity=c;clic.style.transform="translateY("+((1-c)*10)+"px)";
 var at=p<.36?0:p<.7?1:2;passos.forEach(function(li,i){li.classList.toggle("ativo",i===at)});
 if(!reduz)fotos.forEach(function(im){var b=im.parentNode.getBoundingClientRect();if(b.bottom<0||b.top>vh)return;var d=(b.top+b.height/2-vh/2)/vh;im.style.transform="translateY("+(d*-6)+"%) scale(1.12)"});
}
/* herói: as camadas seguem o cursor (profundidade) */
var cams=$$(".palco .camada");
if(!reduz&&matchMedia("(pointer:fine)").matches){heroi.addEventListener("pointermove",function(e){var nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;cams.forEach(function(c){var k=+c.dataset.prof;c.style.transform="translate("+(-nx*k)+"px,"+(-ny*k*.6)+"px)"})});heroi.addEventListener("pointerleave",function(){cams.forEach(function(c){c.style.transform=""})})}
var pend=false;function pede(){if(!pend){pend=true;requestAnimationFrame(function(){pend=false;quadro()})}}
addEventListener("scroll",pede,{passive:true});addEventListener("resize",pede);

aplica(lang);escolhe(cor);quadro();
if(/[?&]ok=1/.test(location.search)){$("#obrigado").hidden=false}
})();
