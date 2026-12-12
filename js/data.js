/* Fitness & Life Tracker – Daten: Lebensmittel-Datenbank & Basis-Rezepte (global, wird vor app.js geladen) */
/* Lebensmittel je 100 g/ml: Name|kcal|Protein|KH|Fett|Ballast|Zucker|Salz|Kategorie|Stückgewicht|Stück-Bezeichnung|Einheit */
var FOOD_RAW=`Apfel|52|0.3|11.4|0.2|2.4|10.4|0|o|180
Banane|93|1.1|20|0.2|2|17|0|o|120
Birne|57|0.4|12.4|0.3|3.1|9.8|0|o|170
Orange|47|0.9|9|0.2|2.2|8.5|0|o|150
Mandarine|50|0.7|10|0.3|1.8|9|0|o|70
Kiwi|61|1.1|10.8|0.5|3|9|0|o|75
Weintrauben|69|0.7|16|0.2|0.9|16|0|o
Erdbeeren|32|0.7|5.5|0.3|2|4.9|0|o
Heidelbeeren|57|0.7|12|0.3|2.4|10|0|o
Himbeeren|52|1.2|5.4|0.7|6.5|4.4|0|o
Ananas|50|0.5|12|0.1|1.4|10|0|o
Mango|60|0.8|13|0.4|1.6|13.7|0|o|250
Wassermelone|30|0.6|7.5|0.2|0.4|6.2|0|o
Honigmelone|36|0.5|8|0.1|0.9|8|0|o
Pfirsich|39|0.9|8.9|0.3|1.5|8.4|0|o|150
Nektarine|44|1.1|9|0.3|1.7|7.9|0|o|140
Pflaumen|46|0.7|10|0.3|1.4|9.9|0|o|35
Kirschen|63|1.1|14|0.2|2.1|12.8|0|o
Grapefruit|42|0.8|9|0.1|1.6|7|0|o|300
Avocado|160|2|1.8|15|6.7|0.7|0|o|150
Zitrone|29|1.1|3.2|0.3|2.8|2.5|0|o|60
Granatapfel (Kerne)|83|1.7|16|1.2|4|13.7|0|o
Datteln (getrocknet)|282|2.5|65|0.4|8|63|0|o|8
Rosinen|299|3.1|68|0.5|3.7|59|0|o
Tomate|18|0.9|2.6|0.2|1.2|2.6|0|g|80
Kirschtomaten|20|1|3|0.2|1.3|2.8|0|g|15
Gurke|15|0.6|2.2|0.1|0.5|1.7|0|g
Paprika|31|1|4.6|0.3|2.1|4.2|0|g|160
Karotte|36|0.9|7|0.2|2.8|4.7|0|g|70
Brokkoli|34|2.8|4|0.4|2.6|1.7|0|g
Blumenkohl|25|1.9|3|0.3|2|1.9|0|g
Zucchini|17|1.2|2.1|0.3|1|1.7|0|g|200
Spinat|23|2.9|1.4|0.4|2.2|0.4|0|g
Kopfsalat|14|1.2|1.1|0.2|1.4|1|0|g
Eisbergsalat|14|0.9|1.8|0.1|1.2|1.7|0|g
Rucola|25|2.6|2|0.7|1.6|2|0|g
Feldsalat|21|1.8|2.2|0.4|1.5|0.6|0|g
Zwiebel|40|1.1|7.6|0.1|1.7|4.2|0|g|80
Knoblauch|149|6.4|29|0.5|2.1|1|0|g|4|Zehe
Champignons|22|3.1|0.6|0.3|1|0.5|0|g
Kartoffeln (gekocht)|86|1.7|18|0.1|1.8|0.9|0|g
Kartoffeln (roh)|77|2|17|0.1|2.2|0.8|0|g|100
Süßkartoffel (roh)|86|1.6|18.5|0.1|3|4.2|0|g|250
Mais (Dose)|80|2.9|14|1.2|2.4|4.5|0.5|g
Erbsen (TK)|77|5.4|12|0.4|5|4|0|g
Grüne Bohnen|31|1.8|5|0.2|2.7|3.3|0|g
Aubergine|25|1|4|0.2|3|3.5|0|g|300
Kohlrabi|27|1.7|4.5|0.1|1.4|3.8|0|g|250
Rotkohl|31|1.4|5|0.2|2.5|3.8|0|g
Weißkohl|25|1.3|4.2|0.2|2.9|3.7|0|g
Staudensellerie|16|0.7|2.2|0.2|1.6|1.3|0|g
Radieschen|16|0.7|2.1|0.1|1.6|1.9|0|g
Spargel|20|2.2|2|0.1|2|1.9|0|g
Rote Bete (gekocht)|44|1.7|8|0.2|2|7|0.2|g
Vollmilch 3,5 %|64|3.3|4.8|3.5|0|4.8|0.1|m|||ml
Milch 1,5 %|47|3.4|4.9|1.5|0|4.9|0.1|m|||ml
Hafermilch|46|0.7|6.7|1.5|0.8|4|0.1|m|||ml
Sojadrink (ungesüßt)|33|3.3|0.5|1.8|0.5|0.5|0.1|m|||ml
Magerquark|67|12|4|0.3|0|4|0.1|m
Speisequark 20 %|109|12.5|3.5|5|0|3.5|0.1|m
Skyr Natur|63|11|4|0.2|0|4|0.1|m
Naturjoghurt 3,5 %|66|3.8|4.6|3.5|0|4.6|0.1|m
Joghurt 1,5 %|47|4|4.8|1.5|0|4.8|0.1|m
Griechischer Joghurt 10 %|122|4.5|4|10|0|4|0.1|m
Körniger Frischkäse|98|12|2|4.5|0|2|0.8|m
Frischkäse Doppelrahm|240|5.5|3.5|23|0|3.5|0.8|m
Gouda|356|25|0|28|0|0|1.8|m|20|Scheibe
Emmentaler|380|28|0|30|0|0|0.4|m|20|Scheibe
Mozzarella|254|18|1|20|0|1|0.5|m|125|Kugel
Feta|260|17|0.5|21|0|0.5|2.7|m
Parmesan|392|33|0|28|0|0|1.6|m
Butter|741|0.7|0.6|82|0|0.6|0|m
Sahne 30 %|292|2.4|3.2|30|0|3.2|0.1|m|||ml
Ei (Hühnerei)|137|12|0.7|9.5|0|0.7|0.35|m|60|Ei
Eiklar|48|11|0.7|0.2|0|0.7|0.4|m|35
Nudeln (ungekocht)|355|12.5|70|1.5|3|3|0|b
Nudeln (gekocht)|150|5.3|30|0.7|1.7|0.6|0|b
Vollkornnudeln (ungekocht)|340|13.5|62|2.5|8|3|0|b
Vollkornnudeln (gekocht)|140|5.5|26|1|4|0.8|0|b
Reis (ungekocht)|350|7|78|0.6|1.4|0.2|0|b
Reis (gekocht)|130|2.7|28.5|0.3|0.4|0|0|b
Basmatireis (ungekocht)|354|8|78|1|1|0.2|0|b
Haferflocken|372|13.5|59|7|10|0.7|0|b
Müsli (ungezuckert)|360|10|60|7|8|14|0|b
Cornflakes|378|7|84|0.9|3|8|1.3|b
Toastbrot|265|8|48|3.5|3|4|1.2|b|28|Scheibe
Vollkorntoast|245|9|41|4|7|4|1.1|b|28|Scheibe
Vollkornbrot|220|7|38|1.5|8|3|1.1|b|50|Scheibe
Mischbrot|230|6.5|46|1.2|4|2.5|1.3|b|50|Scheibe
Brötchen (Weizen)|270|9|53|1.5|3|2.5|1.3|b|55|Brötchen
Vollkornbrötchen|250|9.5|43|3|6.5|2.5|1.2|b|65|Brötchen
Knäckebrot|340|10|62|1.5|17|2|1|b|10|Scheibe
Wrap (Weizen)|300|8.5|50|7|3|3|1.3|b|60|Wrap
Couscous (ungekocht)|360|12.5|72|1.5|5|1|0|b
Bulgur (ungekocht)|340|12|69|1.3|8|0.4|0|b
Quinoa (ungekocht)|368|14|64|6|7|0|0|b
Kartoffelgnocchi|150|3.5|32|0.5|1.5|1|1|b
Hähnchenbrust (roh)|110|23.5|0|1.5|0|0|0.1|f
Hähnchenbrust (gebraten)|165|31|0|3.6|0|0|0.2|f
Putenbrust (roh)|105|24|0|1|0|0|0.1|f
Rinderhack 5 % (roh)|125|21|0|5|0|0|0.2|f
Gemischtes Hack (roh)|255|18|0|20|0|0|0.2|f
Rumpsteak (roh)|130|22|0|4.5|0|0|0.1|f
Schweinefilet (roh)|105|21|0|2|0|0|0.1|f
Kochschinken|110|19|1|3.5|0|1|2.3|f|20|Scheibe
Salami|380|22|0.5|32|0|0.5|4|f|10|Scheibe
Putenbrust-Aufschnitt|100|20|1.5|1.5|0|1|2.2|f|15|Scheibe
Lachs (roh)|200|20|0|13|0|0|0.1|f|125|Filet
Thunfisch (Dose, im Saft)|110|25|0|1|0|0|0.9|f
Garnelen|75|17|0|1|0|0|0.8|f
Seelachs / Kabeljau|75|17|0|0.8|0|0|0.2|f
Tofu natur|120|13|1.5|7|0.5|0.5|0|h
Räuchertofu|150|16|2|8.5|1|0.5|0.9|h
Kichererbsen (Dose)|120|7|15|2.5|5|0.5|0.5|h
Kidneybohnen (Dose)|90|7|12|0.5|6|0.5|0.5|h
Rote Linsen (ungekocht)|340|25|50|1.5|11|2|0|h
Linsen (gekocht)|115|9|16|0.4|8|1.8|0|h
Edamame|120|11|9|5|5|2|0|h
Erdnüsse|600|25|12|49|8|4|0|h
Mandeln|600|21|6|52|12|4|0|h
Walnüsse|680|15|7|65|6|2.6|0|h
Cashewkerne|580|18|28|44|3|6|0|h
Erdnussmus|610|25|14|50|7|5|0|h
Chiasamen|490|17|8|31|34|0|0|h
Leinsamen|530|18|1.6|42|27|1.5|0|h
Wasser|0|0|0|0|0|0|0|d|||ml|1
Kaffee (schwarz)|2|0.2|0.3|0|0|0|0|d|||ml|1
Tee (ungesüßt)|1|0|0.2|0|0|0|0|d|||ml|1
Orangensaft|45|0.7|10|0.2|0.2|9|0|d|||ml
Apfelsaft|46|0.1|11|0.1|0|10|0|d|||ml
Apfelschorle|24|0|5.5|0|0|5|0|d|||ml|1
Cola|42|0|10.6|0|0|10.6|0|d|||ml
Cola Zero|0|0|0|0|0|0|0|d|||ml|1
Bier|43|0.5|3.5|0|0|0|0|d|||ml
Whey-Protein (Pulver)|380|78|6|5|0|5|0.5|s|30|Scoop
Proteinriegel|360|33|30|11|6|3|0.5|s|60|Riegel
Müsliriegel|420|6|65|14|5|28|0.3|s|25|Riegel
Zartbitterschokolade 70 %|570|8|33|42|11|28|0|s
Vollmilchschokolade|540|7|56|31|2|55|0.2|s
Gummibärchen|345|7|77|0.2|0|46|0|s
Kartoffelchips|535|6|50|34|4|1|1.4|s
Reiswaffeln|385|8|80|3|3|0.5|0.3|s|8|Waffel
Honig|305|0.4|76|0|0|76|0|s
Marmelade|250|0.4|60|0.1|1|58|0|s
Nuss-Nougat-Creme|540|6|57|31|3|56|0.1|s
Olivenöl|884|0|0|100|0|0|0|x
Rapsöl|884|0|0|100|0|0|0|x
Ketchup|105|1.2|23|0.2|0.5|22|2|x
Mayonnaise|680|1|1.5|75|0|1|1.4|x
Pesto (grün)|470|5|5|47|2|3|2.5|x
Sojasauce|60|8|6|0|0|1|14|x|||ml
Passierte Tomaten|30|1.4|5|0.2|1.5|4|0.1|x
Kokosmilch|180|1.6|3|18|0|2|0|x|||ml
Hummus|250|7|14|18|6|0.5|1.2|x
Pizza Margherita (TK)|240|10|30|9|2|3|1.3|x|350|Pizza
Pommes (Backofen)|200|3|30|7|3|0.5|0.6|x`;

/* Rezepte */
/* Zutaten: [Menge, Einheit, Bezeichnung] – Menge null = nicht skalieren (Gewürze etc.) */
var BASE_RECIPES=[
  /* Leicht (Diät) */
  {id:"r_bowl",n:"Protein-Quark-Beeren-Bowl",cat:"Schnell · Vegetarisch",baseKcal:355,p:36,c:35,f:6,ing:[[250,"g","Magerquark"],[100,"g","Beeren (TK oder frisch)"],[25,"g","Haferflocken"],[10,"g","Chiasamen"],[null,"","Zimt, Spritzer Zitrone"]],steps:["Magerquark mit einem Schuss Wasser oder Zitrone glatt rühren.","Haferflocken und Beeren unterheben oder als Topping anrichten.","Mit Chiasamen und Zimt verfeinern – fertig in 4 Minuten."]},
  {id:"r_shakshuka",n:"Würzige Feta-Gemüse-Shakshuka",cat:"Low-Cal · Viel Volumen",baseKcal:400,p:31,c:18,f:21,ing:[[3,"Stk","Eier"],[400,"g","gehackte Tomaten & Paprika"],[50,"g","Feta light"],[null,"","Kreuzkümmel, Paprikapulver, Knoblauch, Petersilie"]],steps:["Paprika und Gewürze anschwitzen, Tomaten zugeben und einköcheln lassen.","Mulden in die Sauce drücken, Eier hineinschlagen und zugedeckt stocken lassen.","Feta darüber bröseln und mit Petersilie servieren."]},
  {id:"r_wrap",n:"Thunfisch-Frischkäse-Protein-Wrap",cat:"No-Cook · 5 Minuten",baseKcal:415,p:48,c:37,f:8,ing:[[150,"g","Thunfisch im eigenen Saft (abgetropft)"],[1,"Stk","Weizen-Wrap"],[50,"g","körniger Frischkäse"],[30,"g","Mais"],[null,"","Salat, Gurke, Pfeffer, Zitrone"]],steps:["Thunfisch abtropfen lassen und mit Frischkäse, Zitrone und Pfeffer verrühren.","Wrap mit Salat, Gurke, Mais und der Thunfisch-Creme belegen.","Fest einrollen und halbieren."]},
  {id:"r_omelett",n:"Hüttenkäse-Eier-Pfanne mit Vollkornbrot",cat:"Frühstück / Abend · Schnell",baseKcal:430,p:35,c:25,f:20,ing:[[3,"Stk","Eier"],[100,"g","körniger Frischkäse (Hüttenkäse)"],[1,"Scheibe","Vollkornbrot (ca. 45 g)"],[100,"g","Tomaten"],[null,"","Schnittlauch, Pfeffer, Salz"]],steps:["Eier mit Hüttenkäse und Gewürzen verquirlen.","In einer beschichteten Pfanne bei mittlerer Hitze stocken lassen.","Mit Tomaten und Vollkornbrot servieren."]},
  {id:"r_salatbowl",n:"Hähnchen-Kichererbsen-Salat-Bowl",cat:"Leicht · High Protein",baseKcal:390,p:46,c:21,f:11,ing:[[150,"g","Hähnchenbrustfilet"],[150,"g","Blattsalat, Gurke & Tomate"],[100,"g","Kichererbsen (abgetropft)"],[1,"TL","Olivenöl"],[50,"g","Joghurt (1,5 %) für das Dressing"],[null,"","Zitrone, Knoblauch, Salz, Pfeffer"]],steps:["Hähnchen würzen und im Öl von beiden Seiten durchbraten, in Streifen schneiden.","Salat, Gurke, Tomate und Kichererbsen in eine Schüssel geben.","Joghurt mit Zitrone und Knoblauch verrühren und über die Bowl geben."]},
  {id:"r_zoodles",n:"Zucchini-Nudeln mit Puten-Bolognese",cat:"Low-Carb · Herzhaft",baseKcal:390,p:47,c:20,f:13,ing:[[150,"g","Putenhackfleisch"],[300,"g","Zucchini (als Spiralen)"],[200,"g","passierte Tomaten"],[20,"g","Parmesan"],[null,"","Zwiebel, Knoblauch, Oregano"]],steps:["Putenhack mit Zwiebel und Knoblauch krümelig anbraten.","Passierte Tomaten und Oregano zugeben, 8 Minuten köcheln lassen.","Zucchini-Spiralen 2 Minuten in der Pfanne erwärmen, mit Sauce und Parmesan servieren."]},
  {id:"r_linsensuppe",n:"Rote-Linsen-Kokos-Suppe",cat:"Vegan · Sättigend",baseKcal:365,p:19,c:48,f:8,ing:[[70,"g","rote Linsen (trocken)"],[100,"g","Karotte"],[100,"ml","Kokosmilch light"],[50,"g","Zwiebel"],[400,"ml","Gemüsebrühe"],[null,"","Curry, Kreuzkümmel, Ingwer"]],steps:["Zwiebel und Karotte würfeln und mit den Gewürzen kurz anrösten.","Linsen und Brühe zugeben und 15 Minuten köcheln lassen.","Kokosmilch einrühren, fein pürieren und abschmecken."]},
  {id:"r_ofenlachs",n:"Ofenlachs mit Mediterranem Gemüse",cat:"Omega-3 · Low-Carb",baseKcal:385,p:32,c:12,f:22,ing:[[125,"g","Lachsfilet"],[300,"g","Brokkoli, Paprika & Zucchini"],[1,"TL","Olivenöl"],[null,"","Zitrone, Knoblauch, Kräuter"]],steps:["Ofen auf 200 °C vorheizen, Gemüse mit Öl und Gewürzen auf ein Blech geben.","Nach 10 Minuten den Lachs dazulegen und weitere 12–15 Minuten garen.","Mit Zitrone beträufeln und servieren."]},
  /* Mittel (Erhaltung) */
  {id:"r_pfanne",n:"Hähnchen-Gemüse-Reispfanne",cat:"Ausgewogen · High Protein",baseKcal:600,p:51,c:65,f:14,ing:[[170,"g","Hähnchenbrustfilet"],[70,"g","Reis (Trockengewicht)"],[220,"g","Brokkoli & Paprika"],[2,"TL","Olivenöl"],[1,"EL","Sojasauce"],[null,"","Knoblauch, Paprikapulver"]],steps:["Reis kochen und Gemüse mundgerecht schneiden.","Hähnchen in Streifen im Öl scharf anbraten, herausnehmen.","Gemüse mit Knoblauch anbraten, Reis und Hähnchen zugeben, mit Sojasauce schwenken."]},
  {id:"r_lachs",n:"Lachs mit Kartoffeln & Spinat",cat:"Omega-3 · Herzhaft",baseKcal:570,p:39,c:42,f:25,ing:[[150,"g","Lachsfilet"],[250,"g","Kartoffeln"],[150,"g","Blattspinat"],[1,"TL","Olivenöl"],[null,"","Zitrone, Salz, Pfeffer"]],steps:["Kartoffeln in Salzwasser garen oder im Ofen zubereiten.","Lachs auf der Hautseite knusprig braten, wenden und garziehen lassen.","Spinat kurz zusammenfallen lassen und alles mit Zitrone anrichten."]},
  {id:"r_tofu",n:"Tofu-Kichererbsen-Curry mit Reis",cat:"Vegan · Sättigend",baseKcal:635,p:32,c:76,f:21,ing:[[150,"g","Naturtofu"],[100,"g","Kichererbsen (abgetropft)"],[100,"ml","Kokosmilch light"],[150,"g","passierte Tomaten"],[60,"g","Reis (Trockengewicht)"],[null,"","Currypulver, Kreuzkümmel, Zwiebel"]],steps:["Reis kochen. Zwiebel und Gewürze anrösten, gewürfelten Tofu und Kichererbsen zugeben.","Tomaten und Kokosmilch einrühren und 10 Minuten sanft köcheln lassen.","Mit dem Reis servieren."]},
  {id:"r_skyr_pancakes",n:"Hafer-Skyr-Protein-Pancakes",cat:"Süß · Pre/Post-Workout",baseKcal:595,p:37,c:62,f:20,ing:[[60,"g","zarte Haferflocken"],[150,"g","Skyr Natur"],[2,"Stk","Eier"],[1,"Stk","Banane"],[1,"TL","Öl zum Ausbacken"],[null,"","Backpulver, Zimt"]],steps:["Hafer, Skyr, Eier und halbe Banane zu einem glatten Teig mixen.","In einer leicht gefetteten Pfanne von beiden Seiten goldbraun ausbacken.","Mit der restlichen Banane toppen."]},
  {id:"r_teriyaki_tofu",n:"Teriyaki-Tofu-Edamame-Bowl",cat:"Vegan · High Protein",baseKcal:665,p:43,c:73,f:22,ing:[[160,"g","Räuchertofu"],[90,"g","Edamame (geschält)"],[70,"g","Jasminreis (Trockengewicht)"],[2,"EL","Teriyaki-Sauce"],[1,"TL","Sesam"],[null,"","Gurke, Frühlingszwiebel"]],steps:["Reis kochen und Edamame in den letzten 4 Minuten mitgaren.","Tofu würfeln, knusprig anbraten und mit Teriyaki-Sauce glasieren.","Alles mit Gurke und Sesam in einer Bowl anrichten."]},
  {id:"r_chili",n:"Chili con Carne mit Reis",cat:"Herzhaft · Meal-Prep",baseKcal:600,p:47,c:77,f:9,ing:[[150,"g","mageres Rinderhack (5 % Fett)"],[120,"g","Kidneybohnen (abgetropft)"],[200,"g","stückige Tomaten"],[50,"g","Mais"],[60,"g","Reis (Trockengewicht)"],[null,"","Zwiebel, Chili, Kreuzkümmel, Paprikapulver"]],steps:["Reis kochen. Hack mit Zwiebel und Gewürzen krümelig anbraten.","Tomaten, Bohnen und Mais zugeben und 15 Minuten köcheln lassen.","Mit Reis servieren – lässt sich gut vorkochen."]},
  {id:"r_oats",n:"Protein-Overnight-Oats mit Erdnussmus",cat:"Frühstück · Vorbereiten",baseKcal:615,p:38,c:69,f:19,ing:[[70,"g","Haferflocken"],[200,"ml","Milch (1,5 %)"],[150,"g","Skyr Natur"],[20,"g","Erdnussmus"],[100,"g","Beeren"]],steps:["Haferflocken, Milch und Skyr in einem Glas verrühren.","Über Nacht (mind. 4 Std.) im Kühlschrank quellen lassen.","Morgens mit Beeren und Erdnussmus toppen."]},
  /* Groß (Aufbau) */
  {id:"r_pasta_rind",n:"Rinderhack-Vollkornpasta mit Tomatensugo",cat:"Aufbau · Herzhaft",baseKcal:935,p:70,c:87,f:33,ing:[[200,"g","mageres Rinderhack (5 % Fett)"],[120,"g","Vollkornpasta (roh)"],[250,"g","stückige Tomaten"],[30,"g","Parmesan"],[2,"TL","Olivenöl"],[null,"","Zwiebel, Knoblauch, Basilikum"]],steps:["Pasta in Salzwasser bissfest kochen.","Zwiebel, Knoblauch und Hack im Öl krümelig anbraten.","Tomaten zugeben, 8 Minuten einköcheln, mit Pasta, Parmesan und Basilikum mischen."]},
  {id:"r_burrito",n:"XL-Hähnchen-Burrito-Bowl",cat:"Aufbau · High Protein",baseKcal:1020,p:75,c:109,f:28,ing:[[200,"g","Hähnchenbrustfilet"],[100,"g","Reis (Trockengewicht)"],[120,"g","schwarze Bohnen (abgetropft)"],[80,"g","Mais"],[0.5,"Stk","Avocado"],[40,"g","geriebener Käse"],[null,"","Salsa, Limette, Koriander, Taco-Gewürz"]],steps:["Reis kochen. Hähnchen mit Taco-Gewürz anbraten und in Streifen schneiden.","Bohnen und Mais kurz erwärmen.","Alles in einer großen Bowl mit Avocado, Käse und Salsa anrichten."]},
  {id:"r_gainer_oats",n:"Erdnuss-Bananen-Power-Oats",cat:"Aufbau · Frühstück",baseKcal:1015,p:56,c:116,f:34,ing:[[100,"g","Haferflocken"],[300,"ml","Vollmilch"],[30,"g","Erdnussmus"],[1,"Stk","große Banane"],[30,"g","Whey-Protein (Vanille)"],[1,"EL","Honig"]],steps:["Haferflocken mit Milch aufkochen und 3 Minuten quellen lassen.","Vom Herd nehmen und das Whey einrühren.","Mit Banane, Erdnussmus und Honig toppen."]},
  {id:"r_poke",n:"Lachs-Poke-Bowl mit Avocado",cat:"Aufbau · Omega-3",baseKcal:1020,p:56,c:103,f:40,ing:[[180,"g","Lachsfilet (Sushi-Qualität oder gebraten)"],[110,"g","Sushireis (Trockengewicht)"],[0.5,"Stk","Avocado"],[100,"g","Edamame (geschält)"],[2,"EL","Teriyaki- oder Sojasauce"],[null,"","Gurke, Sesam, Frühlingszwiebel"]],steps:["Sushireis kochen und leicht abkühlen lassen.","Lachs würfeln (oder kurz anbraten), Avocado und Gurke schneiden.","Alles auf dem Reis anrichten, mit Sauce und Sesam toppen."]},
  {id:"r_steak",n:"Rumpsteak mit Ofenkartoffeln & Kräuterquark",cat:"Aufbau · Klassiker",baseKcal:840,p:78,c:79,f:21,ing:[[220,"g","Rumpsteak"],[400,"g","Kartoffeln"],[150,"g","Magerquark"],[200,"g","grüne Bohnen"],[2,"TL","Olivenöl"],[null,"","Kräuter, Knoblauch, Salz, Pfeffer"]],steps:["Kartoffeln vierteln, mit 1 TL Öl würzen und bei 200 °C ca. 30 Minuten backen.","Steak scharf anbraten und kurz ruhen lassen; Bohnen in Salzwasser garen.","Quark mit Kräutern und Knoblauch verrühren und alles zusammen servieren."]},
  {id:"r_curry",n:"Cremiges Hähnchen-Kokos-Curry mit Basmati",cat:"Aufbau · Würzig",baseKcal:975,p:61,c:105,f:32,ing:[[200,"g","Hähnchenbrustfilet"],[120,"g","Basmatireis (Trockengewicht)"],[150,"ml","Kokosmilch"],[150,"g","Paprika & Zuckerschoten"],[1,"EL","rote Currypaste"]],steps:["Reis kochen. Hähnchen würfeln und anbraten.","Currypaste kurz mitrösten, Gemüse und Kokosmilch zugeben.","8 Minuten köcheln lassen und mit dem Reis servieren."]},
  {id:"r_wraps_xl",n:"Doppelte Chicken-Cheese-Wraps",cat:"Aufbau · Schnell",baseKcal:820,p:70,c:73,f:25,ing:[[2,"Stk","Weizen-Wraps"],[200,"g","Hähnchenbrustfilet"],[40,"g","geriebener Käse"],[60,"g","Mais"],[60,"g","Joghurt (1,5 %) als Sauce"],[null,"","Salat, Paprika, Gewürze"]],steps:["Hähnchen würzen, anbraten und in Streifen schneiden.","Wraps mit Joghurtsauce bestreichen, mit Salat, Hähnchen, Mais und Käse belegen.","Einrollen und in der Pfanne kurz von beiden Seiten anrösten."]},
  {id:"r_pesto",n:"Pesto-Pasta mit Hähnchen & Kirschtomaten",cat:"Aufbau · 15 Minuten",baseKcal:960,p:67,c:98,f:31,ing:[[130,"g","Pasta (roh)"],[40,"g","grünes Pesto"],[180,"g","Hähnchenbrustfilet"],[100,"g","Kirschtomaten"],[20,"g","Parmesan"]],steps:["Pasta bissfest kochen.","Hähnchen in Würfeln anbraten, Tomaten halbieren und kurz mitbraten.","Pasta mit Pesto unterheben und mit Parmesan servieren."]}
];
