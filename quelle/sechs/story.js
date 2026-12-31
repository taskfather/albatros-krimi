/* Sechs Richtige: alle Texte. {0}..{5} = Spielername. Gerader Index = Mann, ungerader = Frau. */
const GAME={id:'sechs',titel:'Sechs Richtige',PN:6,zahl:'sechs',opfer:'Norbert',datei:'Sechs-Richtige'};
const W=i=>i%2===1;
const ROLES=[
{t:'Heimwerker',job:'bohrt am liebsten am Sonntag',pub:'Er hat beim Bohren die Wasserleitung getroffen. Der Schaden kostet 80.000 Euro.'},
{t:'Yogalehrerin',job:'singt jeden Morgen um sechs',pub:'Sie hat schon ein Yogahaus in Portugal angezahlt.'},
{t:'Schlagzeuger',job:'übt mitten in der Nacht',pub:'Er hat sich schon ein vergoldetes Schlagzeug bestellt.'},
{t:'Maklerin',job:'will das ganze Haus verkaufen',pub:'Sie hat hohe Schulden, weil niemand ihre Villa kaufen will.'},
{t:'Finanzbeamter',job:'kontrolliert sogar die Mülltonnen',pub:'Er hat schon gekündigt, mit einem sehr frechen Brief.'},
{t:'Kioskbesitzerin',job:'nimmt alle Pakete an',pub:'Sie hat ihren Kiosk schon verkauft und eine Weltreise gebucht.'}];
const ICH=[
{msg:'Samstag Hütte. Gewinn feiern. Bring kein Werkzeug mit!',warum:'Du hast beim Bohren die Hauptwasserleitung getroffen. Der Schaden kostet 80.000 Euro. Ohne den Gewinn bist du erledigt.',wer:'Du bist hilfsbereit, laut und hältst jedes Problem für eine lockere Schraube.',spiel:'Klopf auf Möbel und sag: „Das hätte ich stabiler gebaut.“',an:'Du hast sofort die quietschende Tür zum Schlafraum repariert. Seitdem quietscht sie doppelt so laut.',essen:'Norbert sagte, du hättest in acht Jahren nichts repariert, das danach noch ging.',frueh:'Du hast als Erster an Norberts Tür geklopft. Danach war die Tür kaputt.'},
{msg:'Samstag Hütte. Gewinn feiern. Bitte ohne Räucherstäbchen!',warum:'Du hast ein Yogahaus in Portugal angezahlt. Den Rest wolltest du mit dem Gewinn bezahlen.',wer:'Du bist sanft und ruhig, bis dir jemand widerspricht.',spiel:'Atme immer tief ein, bevor du jemanden beschuldigst.',an:'Du hast die Hütte mit Räucherstäbchen gereinigt. Der Rauchmelder fand das nicht gut.',essen:'Norbert machte dein Singen nach. Leider klang es genau richtig.',frueh:'Du hast gesagt, Norberts Aura sei heute sehr ruhig.'},
{msg:'Samstag Hütte. Gewinn feiern. Die Trommeln bleiben daheim!',warum:'Du hast am Donnerstag ein vergoldetes Schlagzeug bestellt. Man kann es nicht zurückgeben.',wer:'Du bist locker, kommst immer zu spät und kannst nicht still sitzen.',spiel:'Trommle mit den Fingern, sobald du nervös wirst.',an:'Du hast auf allen Töpfen getrommelt, bis Norbert die Kochlöffel versteckt hat.',essen:'Norbert sagte, ein Presslufthammer habe mehr Gefühl als du.',frueh:'Du hast eine Schweigeminute vorgeschlagen und nach zehn Sekunden mit dem Fuß gewippt.'},
{msg:'Samstag Hütte. Gewinn feiern. Nein, sie ist nicht zu verkaufen!',warum:'Du sitzt auf einer teuren Villa, die niemand haben will. Die Bank ruft jeden Tag an.',wer:'Du bist elegant und schnell, und du redest alles schön.',spiel:'Mach aus jedem Nachteil einen Vorteil: „Der Tatort hat viel Charakter.“',an:'Du hast die Hütte vermessen und im Kopf schon verkauft.',essen:'Norbert sagte, du würdest sogar deine Oma verkaufen. Du hast gefragt, in welcher Lage.',frueh:'Du hast gesagt: „Jetzt ist die Hütte ja doch zu haben.“ Keiner hat gelacht.'},
{msg:'Samstag Hütte. Gewinn feiern. Du musst dort nichts kontrollieren!',warum:'Du hast am Donnerstag gekündigt. In deinem Brief steht: „Ihr könnt mich alle!“ Es gibt kein Zurück.',wer:'Du bist genau und höflich, und du vergisst keinen Fehler. Vor allem keinen fremden.',spiel:'Verlange für jede Behauptung einen Beleg.',an:'Du hast die Feuerlöscher gezählt. Es fehlt einer.',essen:'Norbert rechnete dir vor, dass du beim Trinkgeld immer schummelst. Vor allen.',frueh:'Du hast die Uhrzeit aufgeschrieben und von allen unterschreiben lassen.'},
{msg:'Samstag Hütte. Gewinn feiern. Bring Chips mit!',warum:'Du hast am Donnerstag deinen Kiosk verkauft, viel zu billig. Dafür hast du eine Weltreise gebucht.',wer:'Du weißt alles über jeden, und du erzählst es gern weiter.',spiel:'Fang Sätze oft so an: „Ich will ja nichts sagen, aber …“',an:'Du hast Chips verteilt und heimlich notiert, wer wie viele genommen hat.',essen:'Norbert sagte, deine Semmeln seien älter als er. Alle haben genickt.',frueh:'Du hast gesagt: „Ich will ja nichts sagen, aber der war gestern schon blass.“'}];
// Was die Nachbarn voneinander halten: 'a-b':[[a über b],[b über a]]
const PAAR={
'0-1':[['Empfindlich','Wenn du bohrst, klopft sie mit dem Besen. Du dachtest jahrelang, das sei Applaus.'],['Rücksichtslos','Er bohrt immer dann, wenn du meditierst. Beim Klopfen sind dir schon drei Besen zerbrochen.']],
'0-2':[['Undankbar','Du hast ihm gratis eine Wand gedämmt. Jetzt hört ihn auch das Nachbarhaus.'],['Gefährlich','Er hat dir eine Wand gedämmt. Seitdem fehlt dir ein Fenster.']],
'0-3':[['Überheblich','Sie nennt deine Arbeit „kreativ“. Das war kein Lob.'],['Teuer','Jedes Mal, wenn er bohrt, ist das Haus weniger wert.']],
'0-4':[['Kleinlich','Er schreibt deine Bohrzeiten auf, auf die Sekunde genau.'],['Uneinsichtig','Du hast ihm die Ruhezeiten ausgedruckt. Er hat damit ein Loch gestopft.']],
'0-5':[['Geschäftstüchtig','Sie verkauft dir Schrauben einzeln, zum Preis einer ganzen Packung.'],['Treu','Er kauft jeden Tag bei dir ein. Bezahlt hat er zuletzt im März.']],
'1-2':[['Laut','Er trommelt nachts direkt über deinem Bett. Dein Herz schlägt schon im selben Takt.'],['Merkwürdig','Sie singt jeden Morgen um sechs. Da kommst du gerade erst heim.']],
'1-3':[['Gierig','Sie wollte deine Wohnung als „Wellness-Studio mit Bewohnerin“ anbieten.'],['Weltfremd','Du hast ihr einen Käufer gebracht. Sie hat mit ihm geatmet, bis er weinend ging.']],
'1-4':[['Verkrampft','Du wolltest ihm eine Übung zum Entspannen zeigen. Er verlangte eine Rechnung.'],['Verdächtig','Sie nimmt für ihre Kurse nur Bargeld. Das hast du dir gemerkt.']],
'1-5':[['Neugierig','Sie weiß immer, was in deinen Paketen ist.'],['Unehrlich','Sie predigt gesundes Essen. Bei dir kauft sie nachts Leberkäse.']],
'2-3':[['Hinterlistig','Sie bringt Käufer nur ins Haus, wenn du schläfst. Also mittags.'],['Geschäftsschädigend','Bei jeder Besichtigung fängt er an zu trommeln.']],
'2-4':[['Seltsam','Er hat deine Trommelschläge gezählt und dir die Zahl geschickt.'],['Unbelehrbar','Er trommelt nach 22 Uhr. Im Schnitt 4.812 Schläge.']],
'2-5':[['Gutmütig','Sie lässt dich immer anschreiben. Langsam wird ihr Heft voll.'],['Charmant','Er zahlt nie, aber er lächelt so nett.']],
'3-4':[['Lästig','Er fragt sogar im Aufzug, ob du alles versteuerst.'],['Auffällig','Ihr Auto ist sehr teuer. Ihre Steuererklärung ist sehr bescheiden.']],
'3-5':[['Geschwätzig','Du hast ihr etwas im Vertrauen erzählt. Am Abend wusste es die ganze Straße.'],['Eingebildet','Sie nannte deinen Kiosk „Erdgeschoss mit Potenzial“.']],
'4-5':[['Unordentlich','Ihre Kassa stimmt nie. Du hast ungefragt nachgerechnet.'],['Misstrauisch','Er lässt sich für einen Kaugummi eine Rechnung geben.']]};
const imp=(a,b)=>a<b?PAAR[a+'-'+b][0]:PAAR[b+'-'+a][1];
// Räume: Kennung, Name, wo, woher, Spur (4. Fall), warum, Versteck der Uhr
const ORTE=[
['stu','Stube','in der Stube','aus der Stube','klebrigen Fonduekäse','Dort ist beim Stromausfall der Käsetopf umgekippt.','hinter dem Ofen'],
['kue','Küche','in der Küche','aus der Küche','weißes Mehl','Dort ist im Dunkeln ein Mehlsack geplatzt.','im großen Nudeltopf'],
['kel','Keller','im Keller','aus dem Keller','Rotwein','Dort tropft ein Weinfass.','hinter dem Weinfass'],
['sch','Schuppen','im Schuppen','aus dem Schuppen','Sägespäne','Dort liegt der ganze Boden voll davon.','unter dem Holzstapel'],
['bad','Bad','im Bad','aus dem Bad','rosa Badesalz','Dort ist im Dunkeln ein Glas davon zerbrochen.','im Wäschekorb'],
['dac','Dachboden','auf dem Dachboden','vom Dachboden','weiße Federn','Dort ist eine uralte Bettdecke geplatzt.','in einem alten Skischuh']];
// Harmlose Tätigkeiten, zwei je Raum. "Du hast ..." und "ich habe ..."
const AKT=[['nach Kerzen gesucht','Holz im Ofen nachgelegt'],['ein Glas Wasser getrunken','nach einer Taschenlampe gesucht'],['nach dem Sicherungskasten gesucht','probiert, ob dort noch ein Licht geht'],['Brennholz geholt','nach einer Schneeschaufel gesucht'],['Käse von den Händen gewaschen','nach einem Handtuch gesucht'],['nach einer zweiten Decke gesucht','aus dem Fenster in den Sturm geschaut']];
// Heimlichkeiten, zwei je Raum: [Du hast ..., Fund für alle, was ein Zeuge im Dunkeln bemerkt hat, 1 = verboten, warum du lügst]
const TAT=[
['Norberts Sparschwein geschüttelt und 40 Euro herausgeholt','In der Stube ist Norberts Sparschwein leer. Darin liegt nur noch ein Knopf.','Du hast Münzen klimpern gehört.',1,'Das ist Diebstahl.'],
['dem ausgestopften Hirsch dein Herz ausgeschüttet und ihm einen Schal umgebunden','In der Stube trägt der ausgestopfte Hirsch plötzlich einen Schal.','Du hast gehört, wie jemand leise mit dem Hirsch redet.',0,'Das ist dir furchtbar peinlich.'],
['Norberts Schokolade gefunden und alle acht Tafeln gegessen','In der Küche liegen acht leere Schokoladenpapiere, ordentlich gefaltet.','Es hat lange geraschelt und geschmatzt.',0,'Beim Abendessen hast du noch gesagt, du seist satt.'],
['Zucker in den Salzstreuer gefüllt, um Norbert zu ärgern','In der Küche ist Zucker im Salzstreuer. Die Frühstückseier waren grauenhaft.','Du hast etwas rieseln und jemanden kichern gehört.',0,'Alle sind noch wütend wegen der Eier.'],
['Norberts teuersten Wein in deine Thermosflasche umgefüllt','Im Keller ist Norberts teuerste Weinflasche leer. Daneben liegt ein Trichter.','Es hat lange gegluckert.',1,'Das ist Diebstahl. Die Flasche kostete 900 Euro.'],
['ganz allein Walzer getanzt','Im Keller sind Tanzschritte in den verschütteten Rotwein getreten. Es war eindeutig ein Walzer.','Jemand hat gesummt und im Dreivierteltakt gestampft.',0,'Das ist dir furchtbar peinlich.'],
['Norberts Schlitten angesägt','Im Schuppen ist Norberts Schlitten angesägt.','Du hast eine Säge gehört.',1,'Das war gefährlich und verboten.'],
['drei Zigaretten geraucht, obwohl du angeblich aufgehört hast','Im Schuppen liegen drei Zigarettenstummel, direkt neben dem trockenen Holz.','Es hat nach Zigaretten gerochen.',0,'Du prahlst seit drei Jahren damit, dass du nicht mehr rauchst.'],
['mit Norberts Zahnbürste das Klo geputzt','Im Bad riecht Norberts Zahnbürste nach Klo. Er hat sie zum Glück nicht mehr benutzt.','Jemand hat geschrubbt und dabei leise gelacht.',0,'Das war gemein, und Norbert ist jetzt tot.'],
['Norberts Toupet aufgesetzt und dabei zerrissen','Im Bad liegt ein zerrissenes Toupet. Niemand wusste, dass Norbert eines trug.','Erst war es still. Dann ist etwas laut gerissen.',0,'Das ist dir furchtbar peinlich.'],
['vor Wut in ein Kissen geschrien und hineingebissen','Auf dem Dachboden liegt ein Kissen mit einem Gebissabdruck.','Jemand hat in ein Kissen geschrien.',0,'Das sieht heute sehr nach Mordlust aus.'],
['Norberts alte Lederhose anprobiert, bis sie hinten geplatzt ist','Auf dem Dachboden liegt Norberts alte Lederhose. Sie ist hinten geplatzt.','Jemand hat gestöhnt. Dann ist eine Naht geplatzt.',0,'Das ist dir furchtbar peinlich.']];
// Norberts Kassabuch: [Eintrag, Wahrheit, w = zugeben / l = abstreiten, Tipp-Satz, Auflösung]
const BUCH=[
['„{0} wollte wissen, wie schwer meine Kuhglocke ist.“','Du wolltest nur einen stabileren Haken montieren.','w','Ich wollte nur einen besseren Haken anbringen. Hätte er mich gelassen!','Er wollte nur einen besseren Haken anbringen.'],
['„{1} hat mir Tee gebracht. Er war grün und hat gedampft, obwohl er kalt war.“','Das war dein Beruhigungstee. Du hast dich in der Dose geirrt.','w','Das war nur Kräutertee. Er reinigt den Körper von innen.','Es war wirklich nur sehr alter Kräutertee.'],
['„{2} hat gedroht, dass er bald auf meinem Kopf trommelt.“','Das hast du wirklich gesagt.','l','Er hat sich verhört. Ich sagte: auf meinem Topf.','Er hat es gesagt, aber nur im Zorn.'],
['„{3} hat meine Wohnung verkauft. Ich wohne aber noch darin.“','Das stimmt. Du hast schon 5.000 Euro Anzahlung genommen.','l','Das war nur eine unverbindliche Marktanalyse.','Sie hat wirklich eine Anzahlung für Norberts Wohnung genommen.'],
['„{4} durchsucht seit Jahren meinen Müll. Er führt eine Liste.“','Das stimmt. Die Liste hat 212 Seiten.','l','Das war eine einzige kleine Stichprobe.','Die Liste gibt es wirklich. Sie hat 212 Seiten.'],
['„{5} hat den Lottoschein fotografiert, bevor ich ihn eingesteckt habe.“','Du wolltest das Foto nur in deinem Kiosk aufhängen.','w','Das Foto wollte ich nur im Kiosk aufhängen, als Werbung.','Sie wollte das Foto nur als Werbung aufhängen.']];
// Nachbarschaftsstreit: v = was du vorwirfst, d = derselbe Vorwurf aus Sicht des Beschuldigten. Alles stimmt
const FEIND=[4,2,1,5,0,3];
const FEHDE=[
{v:'Er hat dich bei der Hausverwaltung angezeigt. Vierzehnmal.',d:'Du hast ihn bei der Hausverwaltung angezeigt. Vierzehnmal.'},
{v:'Er hat sich deine teuren Klangschalen ausgeborgt und darin Nudeln gekocht.',d:'Du hast dir ihre teuren Klangschalen ausgeborgt und darin Nudeln gekocht.'},
{v:'Sie hat heimlich deine Trommelstöcke verbrannt. Angeblich reinigt das die Luft.',d:'Du hast heimlich seine Trommelstöcke verbrannt, um die Luft zu reinigen.'},
{v:'Sie hat ein Paket von dir geöffnet und allen erzählt, was darin war.',d:'Du hast ein Paket von ihr geöffnet und allen erzählt, was darin war.'},
{v:'Er hat ein Loch in deine Badezimmerdecke gebohrt und es mit Kaugummi zugeklebt.',d:'Du hast ein Loch in seine Badezimmerdecke gebohrt und es mit Kaugummi zugeklebt.'},
{v:'Sie hat dir beim Verkauf deines Kiosks geholfen und ein Drittel selbst eingesteckt.',d:'Du hast beim Verkauf ihres Kiosks ein Drittel selbst eingesteckt.'}];
// Geheime Aufträge, einer je Person in Runde 1 und 3
const AUF=['Frag dreimal in die Runde, ob noch jemand Fondue möchte.','Nenne Norbert einmal aus Versehen „Herbert“.','Schüttle jemandem die Hand und sag: „Mein Beileid zum Geld.“','Rechne laut vor, wie viel jeder bekommt, wenn es einer weniger ist.','Flüstere so laut, dass es alle hören: „Ich weiß, was du getan hast.“','Sag, dass du mit sechs Millionen ganz bescheiden bleiben würdest. Zähl dann auf, was du alles kaufst.','Schau jemandem zehn Sekunden lang auf die Füße und sag nichts.','Biete jemandem 10.000 Euro, wenn er sofort gesteht.','Verteidige jemanden, den gerade niemand beschuldigt.','Behaupte, dass Norbert dich von allen am liebsten hatte.','Sag mitten im Gespräch: „Genau das hat Norbert auch immer gesagt.“','Seufze laut und sag: „Geld verdirbt den Charakter. Meinen nicht.“'];
