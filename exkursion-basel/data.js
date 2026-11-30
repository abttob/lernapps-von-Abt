/* Daten: Baumkataster Basel-Stadt (data.bs.ch, Datensatz 100052), Stand Abruf 30.11.2026 */
window.EXK_DATA={
event:"basel-2026-12-15",
datum:"Dienstag, 15. Dezember 2026",
teams:"",          // Teams-Adresse der Lehrperson, z. B. "vorname.nachname@bbzbl.ch"
tel:"",            // optional Handynummer als Ersatz
groups:{G1:"Gruppe 1",G2:"Gruppe 2",G3:"Gruppe 3",G4:"Gruppe 4",G5:"Gruppe 5",G6:"Gruppe 6"},
wolf:{name:"Wolfgottesacker",box:[47.5384,47.5420,7.6053,7.6112],center:[47.5402,7.6080]},
bg:{name:"Botanischer Garten",lat:47.5584,lon:7.5818,r:90},
hebel:{name:"Hebelplatz",lat:47.56483,lon:7.57605,r:45,anzahl:24},
/* pro Gruppe: A Aeschengraben, B St. Alban-Anlage, C Münsterplatz/Pfalz, E Bonus Hebelstrasse */
trees:{
G1:{A:{nr:"BS012376",lat:47.549468,lon:7.591916,la:"Zelkova serrata",de:["Japanische Zelkove","Zelkove","Keaki"],ort:"Aeschengraben",alt:36,q:"zelkova",nb:["Ginkgo biloba|Ginkgo, Mädchenhaarbaum","Corylus colurna|Baum-Hasel","Tilia cordata|Winter-Linde"]},
    B:{nr:"BS041128",lat:47.552082,lon:7.598644,la:"Davidia involucrata",de:["Taschentuchbaum","Taubenbaum"],ort:"St. Alban-Anlage",alt:20,q:"davidia",nb:["Cladrastis lutea|Gelbholz, Kentucky-Gelbholz","Ginkgo biloba|Ginkgo, Mädchenhaarbaum","Celtis occidentalis|Amerikanischer Zürgelbaum, Zürgelbaum","Cornus mas|Kornelkirsche"]},
    C:{nr:"BS028900",lat:47.555323,lon:7.591953,la:"Fagus sylvatica",de:["Rot-Buche","Rotbuche","Buche"],ort:"Münsterplatz",alt:91,q:"fagus",nb:["Ginkgo biloba|Ginkgo, Mädchenhaarbaum","Gleditsia triacanthos|Gleditschie, Lederhülsenbaum","Pinus sylvestris|Wald-Kiefer, Waldföhre, Föhre","Cladrastis lutea|Gelbholz","Taxus baccata|Eibe"]},
    E:{nr:"BS033218",lat:47.560107,lon:7.583718,la:"Parrotia persica",de:["Eisenholzbaum","Parrotie","Persischer Eisenholzbaum"],ort:"Hebelstrasse",alt:46,q:"parrotia"}},
G2:{A:{nr:"BS043416",lat:47.549528,lon:7.592613,la:"Quercus cerris",de:["Zerr-Eiche","Zerreiche"],ort:"Aeschengraben",alt:22,q:"qcerris",nb:[],count:2},
    B:{nr:"BS033357",lat:47.551735,lon:7.596836,la:"Diospyros lotus",de:["Lotuspflaume","Dattelpflaume"],ort:"St. Alban-Anlage",alt:25,q:"diospyros",nb:["Celtis australis|Südlicher Zürgelbaum, Zürgelbaum","Aralia elata|Japanische Aralie, Aralie","Pterocarya fraxinifolia|Kaukasische Flügelnuss, Flügelnuss"]},
    C:{nr:"BS013311",lat:47.555939,lon:7.5924,la:"Koelreuteria paniculata",de:["Blasenbaum","Blasenesche","Rispiger Blasenbaum"],ort:"Münsterplatz",alt:90,q:"koelreuteria",nb:["Tilia x euchlora|Krim-Linde, Linde"]},
    E:{nr:"BS001973",lat:47.560883,lon:7.580714,la:"Acer griseum",de:["Zimt-Ahorn","Zimtahorn"],ort:"Hebelstrasse",alt:34,q:"griseum"}},
G3:{A:{nr:"BS015388",lat:47.550261,lon:7.592125,la:"Gleditsia triacanthos",de:["Dornlose Gleditschie","Gleditschie","Lederhülsenbaum","Christusdorn"],ort:"Aeschengraben",alt:81,q:"gleditsia",nb:["Fraxinus angustifolia|Schmalblättrige Esche, Purpur-Esche","Carpinus betulus|Hainbuche, Weissbuche","Acer campestre|Feld-Ahorn","Ostrya carpinifolia|Hopfenbuche"]},
    B:{nr:"BS041129",lat:47.551928,lon:7.597841,la:"Melia azedarach",de:["Zederachbaum","Indischer Zederachbaum","Chinesischer Holunder","Paternosterbaum"],ort:"St. Alban-Anlage",alt:20,q:"melia",nb:["Tilia cordata|Winter-Linde","Acer triflorum|Dreiblütiger Ahorn","Celtis occidentalis|Amerikanischer Zürgelbaum, Zürgelbaum","Acer palmatum|Fächer-Ahorn"]},
    C:{nr:"BS045485",lat:47.556811,lon:7.591459,la:"Aesculus indica",de:["Indische Rosskastanie"],ort:"Münsterplatz",alt:13,q:"aindica",nb:["Aesculus hippocastanum|Gemeine Rosskastanie, Rosskastanie"]},
    E:{nr:"BS030147",lat:47.559735,lon:7.584069,la:"Liquidambar styraciflua",de:["Amberbaum","Amerikanischer Amberbaum"],ort:"Hebelstrasse",alt:46,q:"liquidambar"}},
G4:{A:{nr:"BS011383",lat:47.549397,lon:7.591836,la:"Corylus colurna",de:["Baum-Hasel","Baumhasel","Türkische Hasel"],ort:"Aeschengraben",alt:51,q:"colurna",nb:["Ginkgo biloba|Ginkgo, Mädchenhaarbaum","Tilia cordata|Winter-Linde"]},
    B:{nr:"BS015197",lat:47.551819,lon:7.596886,la:"Pterocarya fraxinifolia",de:["Kaukasische Flügelnuss","Flügelnuss"],ort:"St. Alban-Anlage",alt:61,q:"pterocarya",nb:["Celtis australis|Südlicher Zürgelbaum, Zürgelbaum","Aralia elata|Japanische Aralie, Aralie","Diospyros lotus|Lotuspflaume, Dattelpflaume"]},
    C:{nr:"BS047842",lat:47.555237,lon:7.591495,la:"Sorbus torminalis",de:["Elsbeere","Elsbeerbaum"],ort:"Münsterplatz",alt:11,q:"torminalis",nb:["Betula pendula|Hänge-Birke, Sand-Birke, Birke"]},
    E:{nr:"BS033224",lat:47.559885,lon:7.583724,la:"Cornus controversa",de:["Pagoden-Hartriegel","Etagen-Hartriegel","Pagodenhartriegel","Etagenhartriegel"],ort:"Hebelstrasse",alt:36,q:"controversa"}},
G5:{A:{nr:"BS042068",lat:47.54979,lon:7.592363,la:"Tsuga canadensis",de:["Kanadische Hemlocktanne","Hemlocktanne","Schierlingstanne"],ort:"Aeschengraben",alt:18,q:"tsuga",nb:["Cornus mas|Kornelkirsche","Koelreuteria paniculata|Blasenbaum, Blasenesche","Acer campestre|Feld-Ahorn"]},
    B:{nr:"BS014940",lat:47.551958,lon:7.59803,la:"Ostrya carpinifolia",de:["Hopfenbuche","Europäische Hopfenbuche"],ort:"St. Alban-Anlage",alt:38,q:"ostrya",nb:["Magnolia kobus|Kobushi-Magnolie, Magnolie","Tilia cordata|Winter-Linde","Celtis occidentalis|Amerikanischer Zürgelbaum, Zürgelbaum"]},
    C:{nr:"BS045801",lat:47.556429,lon:7.593391,la:"Juglans regia",de:["Walnuss","Echte Walnuss","Nussbaum"],ort:"Pfalz (beim Münster)",alt:null,q:"juglans",nb:["Acer pseudoplatanus|Berg-Ahorn","Carpinus betulus|Hainbuche, Weissbuche"]},
    E:{nr:"BS030148",lat:47.559815,lon:7.584025,la:"Ginkgo biloba",de:["Ginkgo","Mädchenhaarbaum","Fächerblattbaum"],ort:"Hebelstrasse",alt:30,q:"ginkgo"}},
G6:{A:{nr:"BS012375",lat:47.549815,lon:7.592569,la:"Catalpa ovata",de:["Trompetenbaum","Gelber Trompetenbaum","Chinesischer Trompetenbaum"],ort:"Aeschengraben",alt:31,q:"catalpa",nb:["Acer carpinifolium|Hainbuchen-Ahorn","Cornus mas|Kornelkirsche","Celtis occidentalis|Amerikanischer Zürgelbaum, Zürgelbaum","Acer campestre|Feld-Ahorn"]},
    B:{nr:"BS030171",lat:47.551765,lon:7.597027,la:"Celtis australis",de:["Südlicher Zürgelbaum","Zürgelbaum","Europäischer Zürgelbaum"],ort:"St. Alban-Anlage",alt:31,q:"celtis",nb:["Tilia tomentosa|Silber-Linde, Hänge-Silber-Linde","Pterocarya fraxinifolia|Kaukasische Flügelnuss, Flügelnuss","Diospyros lotus|Lotuspflaume"]},
    C:{nr:"BS044195",lat:47.556907,lon:7.592842,la:"Populus tremula",de:["Zitter-Pappel","Zitterpappel","Espe","Aspe"],ort:"Pfalz (beim Münster)",alt:16,q:"tremula",nb:["Aesculus hippocastanum|Gemeine Rosskastanie, Rosskastanie","Acer campestre|Feld-Ahorn"]},
    E:{nr:"BS033223",lat:47.559932,lon:7.58367,la:"Prunus serrulata",de:["Japanische Blütenkirsche","Japanische Zierkirsche","Zierkirsche","Blütenkirsche"],ort:"Hebelstrasse",alt:38,q:"serrulata"}}
},
/* Merkmalsfragen (Winterzustand), richtige Antwort = Index c */
mq:{
zelkova:{q:"Mit welcher Gattung ist die Zelkove nahe verwandt?",o:["Ulme (Ulmus)","Buche (Fagus)","Ahorn (Acer)","Esche (Fraxinus)"],c:0},
davidia:{q:"Woher hat der Baum seinen deutschen Namen?",o:["Grosse weisse Hochblätter um die Blüte im Mai","Weisse Rinde, die sich wie Papier ablöst","Die Blätter riechen nach Waschmittel","Die Früchte werden als Taschentuch-Ersatz genutzt"],c:0},
fagus:{q:"Welche Knospen hat dieser Baum?",o:["Lang, spindelförmig, spitz, wechselständig","Kurz, kugelig, gegenständig","Klebrig, gross, gegenständig","Nackte Knospen ohne Schuppen"],c:0},
parrotia:{q:"Zu welcher Pflanzenfamilie gehört der Baum?",o:["Zaubernussgewächse (Hamamelidaceae)","Rosengewächse (Rosaceae)","Ahorngewächse","Buchengewächse (Fagaceae)"],c:0},
qcerris:{q:"Woran erkennt ihr diese Eiche im Winter?",o:["Knospen mit fadenförmigen, gekräuselten Nebenblättern («Bärtchen»)","Gegenständige, klebrige Knospen","Nackte, behaarte Knospen ohne Schuppen","Glatte, silbergraue Rinde"],c:0},
diospyros:{q:"Mit welcher Obstart ist der Baum verwandt?",o:["Kaki","Pflaume","Feige","Kirsche"],c:0},
koelreuteria:{q:"Wie sehen die Früchte aus, die oft noch im Winter hängen?",o:["Aufgeblasene, lampionartige Kapseln","Lange, gedrehte Hülsen","Stachelige Kugeln","Geflügelte Doppelfrüchte"],c:0},
griseum:{q:"Woran erkennt ihr diesen Ahorn sofort, auch im Winter?",o:["Zimtbraune Rinde, die sich in dünnen Fetzen abrollt","Dornen am Stamm","Lange, braune Hülsen","Korkleisten an den Zweigen"],c:0},
gleditsia:{q:"Was bedeutet der Sortenname «Inermis»?",o:["Ohne Dornen","Mit hängenden Ästen","Mit gelbem Laub","Schmal säulenförmig"],c:0},
melia:{q:"Was hängt im Winter oft noch am Baum?",o:["Gelbliche, runde Steinfrüchte (giftig!)","Lampionartige Kapseln","Lange Schoten","Zapfen"],c:0},
aindica:{q:"Wie unterscheiden sich die Früchte von der Gemeinen Rosskastanie daneben?",o:["Fruchtschale ohne Stacheln","Früchte sind blau","Früchte sind geflügelt","Kein Unterschied"],c:0},
liquidambar:{q:"Welche Früchte findet ihr am oder unter dem Baum?",o:["Stachelige, kugelige Fruchtstände","Lange, gedrehte Hülsen","Lampionartige Kapseln","Kleine, schwarze Beeren"],c:0},
colurna:{q:"Was seht ihr jetzt schon an den Zweigen?",o:["Männliche Kätzchen für die Blüte im Februar","Reife Nüsse","Frische Blätter","Hülsenfrüchte"],c:0},
pterocarya:{q:"Was ist besonders an den Knospen?",o:["Nackte Knospen ohne Knospenschuppen, oft gestielt","Klebrige Knospen","Knospen mit «Bärtchen»","Knospen gegenständig und kugelig"],c:0},
torminalis:{q:"Welche Knospen hat dieser Baum?",o:["Kugelige, glänzend grüne Knospen, wechselständig","Lange, spitze, braune Knospen","Gegenständige, klebrige Knospen","Nackte, behaarte Knospen"],c:0},
controversa:{q:"Was ist bei diesem Hartriegel anders als bei den meisten Cornus-Arten?",o:["Wechselständige Knospen, Äste in Etagen","Er hat Dornen","Er ist immergrün","Er bildet Zapfen"],c:0},
tsuga:{q:"Woran erkennt ihr die Hemlocktanne?",o:["Kurze, flache Nadeln mit zwei weissen Streifen unten, sehr kleine Zapfen","Lange Nadeln zu zweit","Schuppenblätter wie beim Lebensbaum","Nadeln in Büscheln an Kurztrieben"],c:0},
ostrya:{q:"Mit welchem Baum ist die Hopfenbuche nahe verwandt?",o:["Hainbuche","Rot-Buche","Hopfen","Esche"],c:0},
juglans:{q:"Schneidet man einen Zweig längs auf (nicht hier!): Wie sieht das Mark aus?",o:["Gekammert (wie eine Leiter)","Massiv weiss","Hohl","Sternförmig"],c:0},
ginkgo:{q:"Warum pflanzt man in Städten vor allem männliche Ginkgos?",o:["Die Samen der weiblichen Bäume riechen stark nach Buttersäure","Männliche Bäume wachsen doppelt so schnell","Weibliche Bäume sind giftig für Hunde","Männliche Bäume sind immergrün"],c:0},
catalpa:{q:"Was hängt im Winter noch am Baum?",o:["Lange, schmale Schoten","Lampionartige Kapseln","Zapfen","Rote Beeren"],c:0},
celtis:{q:"Warum pflanzt die Stadt Basel vermehrt Zürgelbäume?",o:["Sie ertragen Hitze und Trockenheit gut","Sie wachsen nur 3 m hoch","Sie blühen im Winter","Sie brauchen keinen Wurzelraum"],c:0},
tremula:{q:"Warum heisst der Baum «Zitter»-Pappel?",o:["Seitlich abgeflachte Blattstiele lassen das Laub schon bei wenig Wind zittern","Die Rinde vibriert bei Frost","Die Äste brechen leicht","Der Baum wächst nur im Gebirge"],c:0},
serrulata:{q:"Woran erkennt ihr die Rinde dieser Kirsche?",o:["Glänzend mit quer verlaufenden Korkporen (Lentizellen-Bändern)","Abrollende, zimtbraune Fetzen","Tief längsgefurcht und korkig","Weiss mit schwarzen Flecken"],c:0}
},
wolfArten:["Aesculus hippocastanum","Juniperus virginiana","Pinus nigra","Carpinus betulus","Acer pseudoplatanus","Styphnolobium japonicum","Acer campestre","Fraxinus excelsior","Taxus baccata","Taxodium distichum","Platycladus orientalis","Tilia platyphyllos","Pinus sylvestris","Ilex aquifolium","Prunus avium","Tilia cordata","Liquidambar styraciflua","Magnolia acuminata","Tilia tomentosa","Quercus robur","Fagus sylvatica","Cuprocyparis leylandii","Tilia euchlora","Cornus mas","Gymnocladus dioicus","Pinus strobus","Thuja plicata","Xanthocyparis nootkatensis","Liriodendron tulipifera","Platanus hispanica","Robinia pseudoacacia","Celtis occidentalis","Aesculus flava","Acer platanoides","Catalpa ovata","Fraxinus angustifolia","Tilia henryana","Platycarya strobilacea","Sorbus torminalis","Thuja occidentalis","Ulmus minor","Picea abies","Sorbus aucuparia"],
/* Sträucher: w = Wuchsform, h = Blüte am «ein» (einjährigen = diesjährigen Trieb) oder «mehr» (mehrjährigen = vorjährigen und älteren Holz); null = Lehrperson prüft */
str:{
"forsythia":{w:"mesoton",h:"mehr"},"kolkwitzia amabilis":{w:"mesoton",h:"mehr"},"amelanchier lamarckii":{w:"basiton",h:"mehr"},
"corylus avellana":{w:"basiton",h:"mehr"},"ligustrum vulgare":{w:"basiton",h:null},"acer palmatum":{w:"mesoton",h:null},
"magnolia":{w:"akroton",h:"mehr"},"cornus kousa":{w:"akroton",h:"mehr"},"philadelphus":{w:"basiton",h:"mehr"},"deutzia":{w:"basiton",h:"mehr"},
"weigela":{w:null,h:"mehr"},"spiraea vanhouttei":{w:"basiton",h:"mehr"},"spiraea japonica":{w:"basiton",h:"ein"},"buddleja davidii":{w:null,h:"ein"},
"hydrangea paniculata":{w:null,h:"ein"},"hydrangea arborescens":{w:"basiton",h:"ein"},"hydrangea macrophylla":{w:null,h:"mehr"},
"hibiscus syriacus":{w:null,h:"ein"},"potentilla fruticosa":{w:"basiton",h:"ein"},"syringa vulgaris":{w:null,h:"mehr"},"cornus mas":{w:null,h:"mehr"},
"viburnum":{w:null,h:"mehr"},"chaenomeles":{w:null,h:"mehr"},"ribes sanguineum":{w:"basiton",h:"mehr"},"kerria japonica":{w:"basiton",h:"mehr"},
"hamamelis":{w:null,h:"mehr"},"prunus laurocerasus":{w:null,h:"mehr"},"mahonia":{w:"basiton",h:"mehr"},"berberis":{w:"basiton",h:"mehr"},
"caryopteris":{w:null,h:"ein"},"perovskia":{w:null,h:"ein"},"symphoricarpos":{w:"basiton",h:"ein"},"hypericum":{w:null,h:"ein"},
"cotoneaster":{w:null,h:"mehr"},"pyracantha":{w:null,h:"mehr"},"rhododendron":{w:null,h:"mehr"},"lonicera":{w:null,h:"mehr"}
}
};
