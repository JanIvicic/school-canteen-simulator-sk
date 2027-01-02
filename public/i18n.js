/* Shared translations, language selector, and privacy controls. */
(() => {
    const languages = ["sk", "en", "de", "es", "it", "fr"];
    const languageNames = {
        sk: "Slovenčina", en: "English", de: "Deutsch",
        es: "Español", it: "Italiano", fr: "Français"
    };
    const rows = [
        ["Simulátor školskej jedálne", "School Canteen Simulator", "Schulkantinen-Simulator", "Simulador de comedor escolar", "Simulatore della mensa scolastica", "Simulateur de cantine scolaire"],
        ["SPUSTIŤ HRU", "START GAME", "SPIEL STARTEN", "INICIAR JUEGO", "AVVIA IL GIOCO", "LANCER LE JEU"],
        ["O hre", "About the game", "Über das Spiel", "Acerca del juego", "Informazioni sul gioco", "À propos du jeu"],
        ["Späť", "Back", "Zurück", "Atrás", "Indietro", "Retour"],
        ["Pokračovať", "Continue", "Weiter", "Continuar", "Continua", "Continuer"],
        ["POKRAČOVAŤ", "CONTINUE", "WEITER", "CONTINUAR", "CONTINUA", "CONTINUER"],
        ["Vyber polievku na každý deň.", "Choose a soup for each day.", "Wähle für jeden Tag eine Suppe.", "Elige una sopa para cada día.", "Scegli una zuppa per ogni giorno.", "Choisissez une soupe pour chaque jour."],
        ["Vyber hlavné jedlo na každý deň.", "Choose a main course for each day.", "Wähle für jeden Tag ein Hauptgericht.", "Elige un plato principal para cada día.", "Scegli un piatto principale per ogni giorno.", "Choisissez un plat principal pour chaque jour."],
        ["Vyber nápoj na každý deň.", "Choose a drink for each day.", "Wähle für jeden Tag ein Getränk.", "Elige una bebida para cada día.", "Scegli una bevanda per ogni giorno.", "Choisissez une boisson pour chaque jour."],
        ["Potiahnutím presuň Tebou vybranú polievku do konkrétneho dňa.", "Drag your chosen soup to the relevant day.", "Ziehe deine gewählte Suppe auf den entsprechenden Tag.", "Arrastra la sopa elegida al día correspondiente.", "Trascina la zuppa scelta sul giorno corrispondente.", "Faites glisser la soupe choisie vers le jour correspondant."],
        ["Potiahnutím presuň Tebou vybrané hlavné jedlo do konkrétneho dňa.", "Drag your chosen main course to the relevant day.", "Ziehe dein gewähltes Hauptgericht auf den entsprechenden Tag.", "Arrastra el plato principal elegido al día correspondiente.", "Trascina il piatto principale scelto sul giorno corrispondente.", "Faites glisser le plat principal choisi vers le jour correspondant."],
        ["Potiahnutím presuň Tebou vybraný nápoj do konkrétneho dňa.", "Drag your chosen drink to the relevant day.", "Ziehe dein gewähltes Getränk auf den entsprechenden Tag.", "Arrastra la bebida elegida al día correspondiente.", "Trascina la bevanda scelta sul giorno corrispondente.", "Faites glisser la boisson choisie vers le jour correspondant."],
        ["Pondelok", "Monday", "Montag", "Lunes", "Lunedì", "Lundi"],
        ["Utorok", "Tuesday", "Dienstag", "Martes", "Martedì", "Mardi"],
        ["Streda", "Wednesday", "Mittwoch", "Miércoles", "Mercoledì", "Mercredi"],
        ["Štvrtok", "Thursday", "Donnerstag", "Jueves", "Giovedì", "Jeudi"],
        ["Piatok", "Friday", "Freitag", "Viernes", "Venerdì", "Vendredi"],
        ["Polievka:", "Soup:", "Suppe:", "Sopa:", "Zuppa:", "Soupe :"],
        ["Hlavné jedlo:", "Main course:", "Hauptgericht:", "Plato principal:", "Piatto principale:", "Plat principal :"],
        ["Hl. jedlo:", "Main:", "Hauptgericht:", "Principal:", "Piatto:", "Plat :"],
        ["Nápoj:", "Drink:", "Getränk:", "Bebida:", "Bevanda:", "Boisson :"],
        ["Vyber polievku pre každý deň!", "Choose a soup for every day!", "Wähle für jeden Tag eine Suppe!", "¡Elige una sopa para cada día!", "Scegli una zuppa per ogni giorno!", "Choisissez une soupe pour chaque jour !"],
        ["Vyber hlavné jedlo pre každý deň!", "Choose a main course for every day!", "Wähle für jeden Tag ein Hauptgericht!", "¡Elige un plato principal para cada día!", "Scegli un piatto principale per ogni giorno!", "Choisissez un plat principal pour chaque jour !"],
        ["Vyber nápoj pre každý deň!", "Choose a drink for every day!", "Wähle für jeden Tag ein Getränk!", "¡Elige una bebida para cada día!", "Scegli una bevanda per ogni giorno!", "Choisissez une boisson pour chaque jour !"],
        ["Odporúčame hrať v režime na šírku (landscape) pre lepšie zobrazovanie a ovládanie hry.", "For the best display and controls, we recommend playing in landscape mode.", "Für eine bessere Anzeige und Steuerung empfehlen wir, im Querformat zu spielen.", "Para una mejor visualización y control, recomendamos jugar en horizontal.", "Per una visualizzazione e un controllo migliori, consigliamo di giocare in modalità orizzontale.", "Pour un meilleur affichage et une meilleure maniabilité, nous recommandons de jouer en mode paysage."],
        ["Máš na výber z niekoľkých receptov. Zostav z nich jedálniček na týždeň tak, aby ho jedáleň mohla teoreticky navariť.", "Choose from several recipes and build a weekly menu that a school canteen could theoretically prepare.", "Wähle aus mehreren Rezepten und stelle einen Wochenplan zusammen, den eine Schulkantine theoretisch zubereiten könnte.", "Elige entre varias recetas y crea un menú semanal que un comedor escolar podría preparar en teoría.", "Scegli tra diverse ricette e crea un menu settimanale che una mensa scolastica potrebbe teoricamente preparare.", "Choisissez parmi plusieurs recettes et composez un menu hebdomadaire qu'une cantine scolaire pourrait théoriquement préparer."],
        ["Teraz prebehne kontrola Tvojho jedálnička, či spĺňa všetky normy od Ministerstva školstva.", "Your menu will now be checked against the selected standards from the Ministry of Education.", "Dein Speiseplan wird nun anhand ausgewählter Vorgaben des Bildungsministeriums geprüft.", "Ahora se comprobará si tu menú cumple las normas seleccionadas del Ministerio de Educación.", "Ora il tuo menu sarà verificato rispetto agli standard selezionati del Ministero dell'Istruzione.", "Votre menu va maintenant être vérifié au regard des normes sélectionnées du ministère de l'Éducation."],
        ["Možno to na začiatku vyzeralo jednoducho. Ale po tejto skúsenosti už asi tušíš, že zostaviť jedálny lístok nie je úplne ľahká vec… normy, obmedzenia, množstvo porcií a ďalšie detaily.", "It may have seemed easy at first. But now you probably realize that planning a menu is not simple: standards, restrictions, serving sizes, and many other details all matter.", "Am Anfang sah es vielleicht einfach aus. Doch jetzt ahnst du vermutlich, dass ein Speiseplan nicht leicht zu erstellen ist: Vorgaben, Einschränkungen, Portionszahlen und vieles mehr spielen eine Rolle.", "Quizá al principio parecía fácil. Pero ahora seguramente sabes que planificar un menú no es sencillo: hay normas, restricciones, raciones y muchos otros detalles.", "All'inizio poteva sembrare facile. Ora probabilmente hai capito che pianificare un menu non è semplice: ci sono standard, vincoli, porzioni e molti altri dettagli.", "Au début, cela semblait peut-être facile. Mais tu as sans doute compris qu'élaborer un menu n'est pas simple : normes, contraintes, nombre de portions et bien d'autres détails comptent."],
        ["Nie je to teda len o tom „navariť, čo chceme“. Skôr o hľadaní rovnováhy medzi tým, čo by sme si dali, a tým, čo je možné. A to je už celkom iná hra...", "So it is not just about cooking whatever we want. It is about balancing what we would like to eat with what is possible. That is a different game altogether...", "Es geht also nicht nur darum, zu kochen, worauf wir Lust haben. Es geht darum, unsere Wünsche mit dem Machbaren in Einklang zu bringen. Das ist ein ganz anderes Spiel ...", "No se trata solo de cocinar lo que queremos, sino de equilibrar lo que nos gustaría comer con lo que es posible. Eso ya es otro juego...", "Non si tratta solo di cucinare ciò che vogliamo, ma di trovare un equilibrio tra ciò che vorremmo mangiare e ciò che è possibile. È tutta un'altra partita...", "Il ne s'agit pas seulement de cuisiner ce que l'on veut, mais de trouver un équilibre entre nos envies et ce qui est possible. C'est un tout autre jeu..."],
        ["Toto je jedálniček, ktorý si vybral/a:", "This is the menu you chose:", "Das ist der Speiseplan, den du ausgewählt hast:", "Este es el menú que has elegido:", "Ecco il menu che hai scelto:", "Voici le menu que vous avez choisi :"],
        ["POTVRDIŤ", "CONFIRM", "BESTÄTIGEN", "CONFIRMAR", "CONFERMA", "CONFIRMER"],
        ["Ak chceš zmeniť svoj výber, môžeš sa vrátiť na predchádzajúce stránky pomocou tlačidla \"Späť\".", "To change your choices, use the Back button to return to the previous pages.", "Mit der Zurück-Schaltfläche kannst du zu den vorherigen Seiten zurückkehren und deine Auswahl ändern.", "Para cambiar tu selección, vuelve a las páginas anteriores con el botón «Atrás».", "Per modificare la selezione, torna alle pagine precedenti con il pulsante «Indietro».", "Pour modifier vos choix, revenez aux pages précédentes avec le bouton « Retour »."],
        ["Prebieha kontrola", "Checking your menu", "Speiseplan wird geprüft", "Comprobando el menú", "Verifica del menu in corso", "Vérification du menu en cours"],
        ["Neúplný jedálny lístok", "Incomplete menu", "Unvollständiger Speiseplan", "Menú incompleto", "Menu incompleto", "Menu incomplet"],
        ["▼ Zobraziť splnené", "▼ Show passed", "▼ Erfüllte anzeigen", "▼ Mostrar cumplidas", "▼ Mostra superate", "▼ Afficher les critères remplis"],
        ["▲ Skryť splnené", "▲ Hide passed", "▲ Erfüllte ausblenden", "▲ Ocultar cumplidas", "▲ Nascondi superate", "▲ Masquer les critères remplis"],
        ["SKÚSIŤ ZNOVA", "TRY AGAIN", "NOCHMAL VERSUCHEN", "INTENTAR DE NUEVO", "RIPROVA", "RÉESSAYER"],
        ["UKONČIŤ HRU", "END GAME", "SPIEL BEENDEN", "TERMINAR JUEGO", "TERMINA IL GIOCO", "TERMINER LE JEU"],
        ["Gratulujeme! Tvoj jedálniček splnil všetky normy! Jedáleň by ho mohla uvariť.", "Congratulations! Your menu meets all the selected standards and could be prepared by a school canteen.", "Glückwunsch! Dein Speiseplan erfüllt alle ausgewählten Vorgaben und könnte von einer Schulkantine zubereitet werden.", "¡Enhorabuena! Tu menú cumple todas las normas seleccionadas y un comedor escolar podría prepararlo.", "Complimenti! Il tuo menu rispetta tutti gli standard selezionati e potrebbe essere preparato da una mensa scolastica.", "Félicitations ! Votre menu respecte toutes les normes sélectionnées et pourrait être préparé par une cantine scolaire."],
        ["Tvoj jedálniček by jedáleň žiaľ nemohla uvariť. Nesplnil si všetky normy.", "Unfortunately, a school canteen could not prepare your menu because it does not meet all the selected standards.", "Leider könnte eine Schulkantine deinen Speiseplan nicht zubereiten, da er nicht alle ausgewählten Vorgaben erfüllt.", "Lamentablemente, un comedor escolar no podría preparar tu menú porque no cumple todas las normas seleccionadas.", "Purtroppo una mensa scolastica non potrebbe preparare il tuo menu perché non rispetta tutti gli standard selezionati.", "Malheureusement, une cantine scolaire ne pourrait pas préparer votre menu, car il ne respecte pas toutes les normes sélectionnées."],
        ["V tejto hre sú použité len vybrané normy. V realite ich jedálne musia spĺňať oveľa viac.", "This game uses only selected standards. Real school canteens must meet many more.", "Dieses Spiel berücksichtigt nur ausgewählte Vorgaben. Reale Schulkantinen müssen viel mehr einhalten.", "Este juego solo utiliza algunas normas. Los comedores escolares reales deben cumplir muchas más.", "Questo gioco applica solo alcuni standard. Le mense scolastiche reali devono rispettarne molti altri.", "Ce jeu ne prend en compte qu'une sélection de normes. Les cantines scolaires doivent en respecter bien davantage."],
        ["Žiadne jedlo sa nesmie opakovať počas týždňa.", "No meal may be repeated during the week.", "Kein Gericht darf während der Woche wiederholt werden.", "No se puede repetir ningún plato durante la semana.", "Nessun piatto può essere ripetuto durante la settimana.", "Aucun plat ne peut être répété au cours de la semaine."],
        ["V týždni musia byť 2–4 mäsové jedlá.", "There must be 2–4 meat dishes during the week.", "In der Woche muss es 2–4 Fleischgerichte geben.", "Debe haber entre 2 y 4 platos de carne durante la semana.", "Durante la settimana devono esserci 2–4 piatti di carne.", "La semaine doit comporter 2 à 4 plats à base de viande."],
        ["V týždni musí byť aspoň 1 bezmäsité jedlo.", "There must be at least one meat-free meal during the week.", "In der Woche muss es mindestens ein fleischloses Gericht geben.", "Debe haber al menos un plato sin carne durante la semana.", "Durante la settimana deve esserci almeno un piatto senza carne.", "La semaine doit comporter au moins un plat sans viande."],
        ["V týždni musí byť aspoň 1 jedlo so zníženým množstvom mäsa.", "There must be at least one reduced-meat meal during the week.", "In der Woche muss es mindestens ein Gericht mit reduziertem Fleischanteil geben.", "Debe haber al menos un plato con menos carne durante la semana.", "Durante la settimana deve esserci almeno un piatto con quantità ridotta di carne.", "La semaine doit comporter au moins un plat contenant moins de viande."],
        ["V týždni musí byť aspoň 1 rybacie jedlo.", "There must be at least one fish dish during the week.", "In der Woche muss es mindestens ein Fischgericht geben.", "Debe haber al menos un plato de pescado durante la semana.", "Durante la settimana deve esserci almeno un piatto di pesce.", "La semaine doit comporter au moins un plat de poisson."],
        ["V týždni musí byť 1–2 jedlá zo strukovín.", "There must be 1–2 legume dishes during the week.", "In der Woche muss es 1–2 Hülsenfruchtgerichte geben.", "Debe haber entre 1 y 2 platos de legumbres durante la semana.", "Durante la settimana devono esserci 1–2 piatti a base di legumi.", "La semaine doit comporter 1 à 2 plats à base de légumineuses."],
        ["Zelenina musí byť každý deň.", "Vegetables must be included every day.", "Jeden Tag muss Gemüse enthalten sein.", "Debe incluirse verdura todos los días.", "Le verdure devono essere incluse ogni giorno.", "Des légumes doivent être inclus chaque jour."],
        ["Sladké jedlá môžu byť maximálne 2× za týždeň.", "Sweet dishes may be served at most twice a week.", "Süße Gerichte dürfen höchstens zweimal pro Woche serviert werden.", "Los platos dulces pueden servirse como máximo dos veces por semana.", "I piatti dolci possono essere serviti al massimo due volte a settimana.", "Les plats sucrés peuvent être servis deux fois par semaine au maximum."],
        ["Vyprážané jedlá môžu byť maximálne 2× za týždeň.", "Fried dishes may be served at most twice a week.", "Frittierte Gerichte dürfen höchstens zweimal pro Woche serviert werden.", "Los platos fritos pueden servirse como máximo dos veces por semana.", "I piatti fritti possono essere serviti al massimo due volte a settimana.", "Les plats frits peuvent être servis deux fois par semaine au maximum."],
        ["Nesmie sa opakovať rovnaký typ mäsa 3× po sebe.", "The same type of meat must not appear three times in a row.", "Dieselbe Fleischsorte darf nicht dreimal hintereinander vorkommen.", "No se puede repetir el mismo tipo de carne tres veces seguidas.", "Lo stesso tipo di carne non può comparire tre volte di seguito.", "Le même type de viande ne peut pas apparaître trois fois de suite."],
        ["Prílohy sa nesmú opakovať viac ako 3× po sebe.", "The same side dish must not appear more than three times in a row.", "Dieselbe Beilage darf nicht mehr als dreimal hintereinander vorkommen.", "La misma guarnición no puede repetirse más de tres veces seguidas.", "Lo stesso contorno non può comparire più di tre volte di seguito.", "Le même accompagnement ne peut pas apparaître plus de trois fois de suite."],
        ["Mliečne výrobky by mali byť aspoň 2× za týždeň.", "Dairy products should be included at least twice a week.", "Milchprodukte sollten mindestens zweimal pro Woche enthalten sein.", "Los productos lácteos deberían incluirse al menos dos veces por semana.", "I latticini dovrebbero essere inclusi almeno due volte a settimana.", "Les produits laitiers devraient être inclus au moins deux fois par semaine."],
        ["Sladené nápoje môžu byť maximálne 1× za týždeň.", "Sweetened drinks may be served at most once a week.", "Gesüßte Getränke dürfen höchstens einmal pro Woche serviert werden.", "Las bebidas azucaradas pueden servirse como máximo una vez por semana.", "Le bevande zuccherate possono essere servite al massimo una volta a settimana.", "Les boissons sucrées peuvent être servies une fois par semaine au maximum."],
        ["Každý deň musí byť k jedlu nápoj.", "A drink must be served with the meal every day.", "Jeden Tag muss ein Getränk zum Essen serviert werden.", "Cada día debe servirse una bebida con la comida.", "Ogni giorno deve essere servita una bevanda con il pasto.", "Une boisson doit accompagner le repas chaque jour."],
        ["Mlieko sa nesmie kombinovať s mäsovým jedlom.", "Milk must not be paired with a meat dish.", "Milch darf nicht mit einem Fleischgericht kombiniert werden.", "La leche no debe combinarse con un plato de carne.", "Il latte non deve essere abbinato a un piatto di carne.", "Le lait ne doit pas être associé à un plat de viande."],
        ["Energetická hodnota jedál musí byť v primeranom rozsahu.", "The energy value of the meals must be within a suitable range.", "Der Energiegehalt der Gerichte muss in einem angemessenen Bereich liegen.", "El valor energético de las comidas debe estar dentro de un rango adecuado.", "Il valore energetico dei pasti deve rientrare in un intervallo adeguato.", "La valeur énergétique des repas doit se situer dans une plage appropriée."],
        ["Týždeň nesmie byť nutrične nevyvážený.", "The week's menu must not be nutritionally unbalanced.", "Der Wochenplan darf ernährungsphysiologisch nicht unausgewogen sein.", "El menú semanal no debe estar desequilibrado nutricionalmente.", "Il menu settimanale non deve essere nutrizionalmente squilibrato.", "Le menu de la semaine ne doit pas être déséquilibré sur le plan nutritionnel."],
        ["Jedálny lístok musí byť dostatočne pestrý.", "The menu must be sufficiently varied.", "Der Speiseplan muss ausreichend abwechslungsreich sein.", "El menú debe ser suficientemente variado.", "Il menu deve essere sufficientemente vario.", "Le menu doit être suffisamment varié."],
        ["Zemiaky môžu byť maximálne 3× za týždeň.", "Potatoes may be served at most three times a week.", "Kartoffeln dürfen höchstens dreimal pro Woche serviert werden.", "Las patatas pueden servirse como máximo tres veces por semana.", "Le patate possono essere servite al massimo tre volte a settimana.", "Les pommes de terre peuvent être servies trois fois par semaine au maximum."],
        ["Ryža môže byť maximálne 3× za týždeň.", "Rice may be served at most three times a week.", "Reis darf höchstens dreimal pro Woche serviert werden.", "El arroz puede servirse como máximo tres veces por semana.", "Il riso può essere servito al massimo tre volte a settimana.", "Le riz peut être servi trois fois par semaine au maximum."],
        ["Cestoviny môžu byť maximálne 2× za týždeň.", "Pasta may be served at most twice a week.", "Nudeln dürfen höchstens zweimal pro Woche serviert werden.", "La pasta puede servirse como máximo dos veces por semana.", "La pasta può essere servita al massimo due volte a settimana.", "Les pâtes peuvent être servies deux fois par semaine au maximum."],
        ["Musí sa použiť aspoň 2 rôzne druhy príloh.", "At least two different types of side dishes must be used.", "Es müssen mindestens zwei verschiedene Beilagenarten verwendet werden.", "Deben utilizarse al menos dos tipos distintos de guarnición.", "Devono essere utilizzati almeno due tipi diversi di contorno.", "Au moins deux types d'accompagnement différents doivent être utilisés."],
        ["Nemôžu byť 2 sladké jedlá po sebe.", "There must not be two sweet dishes in a row.", "Es dürfen nicht zwei süße Gerichte hintereinander serviert werden.", "No puede haber dos platos dulces seguidos.", "Non possono esserci due piatti dolci di seguito.", "Il ne peut pas y avoir deux plats sucrés à la suite."],
        ["Nemôžu byť 2 vyprážané jedlá po sebe.", "There must not be two fried dishes in a row.", "Es dürfen nicht zwei frittierte Gerichte hintereinander serviert werden.", "No puede haber dos platos fritos seguidos.", "Non possono esserci due piatti fritti di seguito.", "Il ne peut pas y avoir deux plats frits à la suite."],
        ["Musí byť aspoň 3 rôzne druhy mäsa za týždeň.", "At least three different types of meat must be served during the week.", "In der Woche müssen mindestens drei verschiedene Fleischsorten serviert werden.", "Deben servirse al menos tres tipos distintos de carne durante la semana.", "Durante la settimana devono essere serviti almeno tre tipi diversi di carne.", "Au moins trois types de viande différents doivent être servis dans la semaine."],
        ["Nemalo by byť viac ako 2 ťažké jedlá.", "There should be no more than two heavy meals.", "Es sollte nicht mehr als zwei schwere Gerichte geben.", "No debería haber más de dos platos pesados.", "Non dovrebbero esserci più di due piatti pesanti.", "Il ne devrait pas y avoir plus de deux plats copieux."],
        ["Musí byť aspoň 1 ľahké jedlo.", "There must be at least one light meal.", "Es muss mindestens ein leichtes Gericht geben.", "Debe haber al menos un plato ligero.", "Deve esserci almeno un piatto leggero.", "Il doit y avoir au moins un plat léger."],
        ["Nemôžu byť viac ako 2 dni bez strukovín alebo rýb.", "There must not be more than two days without legumes or fish.", "Es darf nicht mehr als zwei Tage ohne Hülsenfrüchte oder Fisch geben.", "No puede haber más de dos días sin legumbres ni pescado.", "Non possono esserci più di due giorni senza legumi o pesce.", "Il ne peut pas y avoir plus de deux jours sans légumineuses ni poisson."],
        ["Musí byť aspoň 1 jedlo pripravené varením alebo dusením.", "At least one dish must be boiled or stewed.", "Mindestens ein Gericht muss gekocht oder geschmort sein.", "Al menos un plato debe prepararse hervido o guisado.", "Almeno un piatto deve essere bollito o stufato.", "Au moins un plat doit être bouilli ou mijoté."],
        ["Nemôžu byť viac ako 3 dni s vysokým obsahom tukov.", "There must not be more than three high-fat days.", "Es darf nicht mehr als drei Tage mit hohem Fettgehalt geben.", "No puede haber más de tres días con alto contenido en grasas.", "Non possono esserci più di tre giorni con un alto contenuto di grassi.", "Il ne peut pas y avoir plus de trois jours riches en matières grasses."],
        ["Nemôžu byť viac ako 2 dni s veľmi vysokou energiou.", "There must not be more than two very high-energy days.", "Es darf nicht mehr als zwei Tage mit sehr hohem Energiegehalt geben.", "No puede haber más de dos días con un aporte energético muy alto.", "Non possono esserci più di due giorni con un apporto energetico molto elevato.", "Il ne peut pas y avoir plus de deux jours avec un apport énergétique très élevé."],
        ["Vytvorené na základe ", "Created based on ", "Erstellt auf Grundlage von ", "Creado a partir de ", "Creato sulla base di ", "Créé à partir des "],
        [" vydaných MŠVVaM SR.", " issued by the Slovak Ministry of Education.", " herausgegeben vom slowakischen Bildungsministerium.", " publicados por el Ministerio de Educación de Eslovaquia.", " pubblicati dal Ministero dell'Istruzione slovacco.", " publiées par le ministère slovaque de l'Éducation."],
        ["MSN pre školské stravovanie (revízia 2024)", "School Catering Standards and Recipes (2024 revision)", "Standards und Rezepte für die Schulverpflegung (Überarbeitung 2024)", "Normas y recetas para comedores escolares (revisión de 2024)", "Standard e ricette per la ristorazione scolastica (revisione 2024)", "Normes et recettes pour la restauration scolaire (révision 2024)"],
        ["Hra vznikla v rámci programov ", "The game was created as part of the ", "Das Spiel entstand im Rahmen der Programme ", "El juego se creó en el marco de los programas ", "Il gioco è stato creato nell'ambito dei programmi ", "Le jeu a été créé dans le cadre des programmes "],
        ["Všetky práva vyhradené.", "All rights reserved.", "Alle Rechte vorbehalten.", "Todos los derechos reservados.", "Tutti i diritti riservati.", "Tous droits réservés."],
        ["2026 | Všetky práva vyhradené. | Kontakt:", "2026 | All rights reserved. | Contact:", "2026 | Alle Rechte vorbehalten. | Kontakt:", "2026 | Todos los derechos reservados. | Contacto:", "2026 | Tutti i diritti riservati. | Contatto:", "2026 | Tous droits réservés. | Contact :"],
        [" | ver1.3", " | v1.3", " | Version 1.3", " | versión 1.3", " | versione 1.3", " | version 1.3"],
        ["Kontakt:", "Contact:", "Kontakt:", "Contacto:", "Contatto:", "Contact :"],
        ["Hrať ako žiak", "Play as a student", "Als Schüler/in spielen", "Jugar como estudiante", "Gioca come studente", "Jouer comme élève"],
        ["Ako žiak sa do hry prihlasuj iba v prípade, že ťa na to vyzvala Tvoja škola.", "Sign in as a student only if your school has asked you to.", "Melde dich nur als Schüler/in an, wenn deine Schule dich dazu aufgefordert hat.", "Inicia sesión como estudiante solo si tu escuela te lo ha pedido.", "Accedi come studente solo se te lo ha chiesto la tua scuola.", "Connectez-vous comme élève uniquement si votre établissement vous l'a demandé."],
        ["V opačnom prípade pokračuj ", "Otherwise, continue ", "Andernfalls fahre ", "En caso contrario, continúa ", "Altrimenti, continua ", "Sinon, continuez "],
        ["sem a začni hru", "here to start the game", "hier und starte das Spiel", "aquí para empezar", "qui per iniziare il gioco", "ici pour commencer"],
        ["Vyber školu *", "Choose a school *", "Schule auswählen *", "Elige un centro *", "Scegli una scuola *", "Choisissez une école *"],
        ["Meno (ak súhlasíš)", "Name (if consenting)", "Name (bei Einwilligung)", "Nombre (si das tu consentimiento)", "Nome (se acconsenti)", "Nom (si vous consentez)"],
        ["Trieda (ak súhlasíš)", "Class (if consenting)", "Klasse (bei Einwilligung)", "Clase (si das tu consentimiento)", "Classe (se acconsenti)", "Classe (si vous consentez)"],
        ["Kód (ak si dostal)", "Code (if provided)", "Code (falls erhalten)", "Código (si lo recibiste)", "Codice (se ricevuto)", "Code (si vous en avez reçu un)"],
        ["Súhlasím s uložením môjho mena, triedy, školy a výsledku hry na účely vyhodnotenia školou. Súhlas môžem kedykoľvek odvolať. Viac v zásadách ochrany osobných údajov.", "I agree to my name, class, school, and game result being stored so my school can review the result. I can withdraw consent at any time. See the privacy notice.", "Ich stimme zu, dass mein Name, meine Klasse, meine Schule und mein Spielergebnis gespeichert werden, damit meine Schule das Ergebnis auswerten kann. Ich kann die Einwilligung jederzeit widerrufen. Weitere Informationen in den Datenschutzhinweisen.", "Acepto que se guarden mi nombre, clase, centro y resultado para que mi centro pueda revisarlo. Puedo retirar el consentimiento en cualquier momento. Consulta el aviso de privacidad.", "Acconsento alla conservazione di nome, classe, scuola e risultato del gioco affinché la scuola possa esaminarlo. Posso revocare il consenso in qualsiasi momento. Consulta l'informativa sulla privacy.", "J'accepte que mon nom, ma classe, mon établissement et mon résultat soient conservés afin que mon établissement puisse les consulter. Je peux retirer mon consentement à tout moment. Voir la notice de confidentialité."],
        ["Súhlasím s uložením môjho mena, triedy, školy a výsledku hry na účely vyhodnotenia školou. Súhlas môžem kedykoľvek odvolať. Viac v ", "I agree to my name, class, school, and game result being stored so my school can review the result. I can withdraw consent at any time. See the ", "Ich stimme zu, dass mein Name, meine Klasse, meine Schule und mein Spielergebnis gespeichert werden, damit meine Schule das Ergebnis auswerten kann. Ich kann die Einwilligung jederzeit widerrufen. Weitere Informationen in den ", "Acepto que se guarden mi nombre, clase, centro y resultado para que mi centro pueda revisarlo. Puedo retirar el consentimiento en cualquier momento. Consulta el ", "Acconsento alla conservazione di nome, classe, scuola e risultato del gioco affinché la scuola possa esaminarlo. Posso revocare il consenso in qualsiasi momento. Consulta l'", "J'accepte que mon nom, ma classe, mon établissement et mon résultat soient conservés afin que mon établissement puisse les consulter. Je peux retirer mon consentement à tout moment. Voir la "],
        ["zásadách ochrany osobných údajov", "privacy notice", "Datenschutzhinweisen", "aviso de privacidad", "informativa sulla privacy", "notice de confidentialité"],
        ["POKRAČOVAŤ", "CONTINUE", "WEITER", "CONTINUAR", "CONTINUA", "CONTINUER"],
        ["Vyplň povinné polia!", "Please complete the required fields!", "Bitte fülle die Pflichtfelder aus!", "¡Completa los campos obligatorios!", "Compila i campi obbligatori!", "Veuillez remplir les champs obligatoires !"],
        ["Firestore filter", "Firestore filter", "Firestore-Filter", "Filtro de Firestore", "Filtro Firestore", "Filtre Firestore"],
        ["Kód", "Code", "Code", "Código", "Codice", "Code"],
        ["Škola", "School", "Schule", "Centro", "Scuola", "École"],
        ["Hľadaj", "Search", "Suchen", "Buscar", "Cerca", "Rechercher"],
        ["Zobraz všetko", "Show all", "Alle anzeigen", "Mostrar todo", "Mostra tutto", "Tout afficher"],
        ["Žiadne výsledky", "No results", "Keine Ergebnisse", "Sin resultados", "Nessun risultato", "Aucun résultat"],
        ["Počet výsledkov:", "Number of results:", "Anzahl der Ergebnisse:", "Número de resultados:", "Numero di risultati:", "Nombre de résultats :"],
        ["Priemer úspešnosti:", "Average score:", "Durchschnittliche Erfolgsquote:", "Puntuación media:", "Percentuale media:", "Résultat moyen :"],
        ["Správnosť:", "Score:", "Erfolgsquote:", "Aciertos:", "Correttezza:", "Réussite :"],
        ["Stránka nebola nájdená.", "Page not found.", "Seite nicht gefunden.", "Página no encontrada.", "Pagina non trovata.", "Page introuvable."],
        ["VRÁTIŤ SA NA ÚVODNÚ STRÁNKU", "RETURN TO HOME PAGE", "ZURÜCK ZUR STARTSEITE", "VOLVER A LA PÁGINA DE INICIO", "TORNA ALLA PAGINA INIZIALE", "RETOUR À LA PAGE D'ACCUEIL"],
        ["Táto hra a jej obsah vychádzajú zo slovenských štandardov školského stravovania; preklady nemenia použité pravidlá.", "This game and its content are based on Slovak school-catering standards; translations do not change the rules used.", "Dieses Spiel und seine Inhalte beruhen auf slowakischen Standards für die Schulverpflegung; die Übersetzungen ändern die verwendeten Regeln nicht.", "Este juego y su contenido se basan en las normas eslovacas de alimentación escolar; las traducciones no modifican las reglas aplicadas.", "Questo gioco e i suoi contenuti si basano sugli standard slovacchi per la ristorazione scolastica; le traduzioni non modificano le regole applicate.", "Ce jeu et son contenu s'appuient sur les normes slovaques de restauration scolaire ; les traductions ne modifient pas les règles appliquées."],
        ["Zásady ochrany osobných údajov", "Privacy notice", "Datenschutzhinweise", "Aviso de privacidad", "Informativa sulla privacy", "Politique de confidentialité"],
        ["Nastavenia cookies", "Cookie settings", "Cookie-Einstellungen", "Configuración de cookies", "Impostazioni cookie", "Paramètres des cookies"],
        ["Tvoj jedálniček splnil {passed} z {total} noriem.", "Your menu meets {passed} of {total} standards.", "Dein Speiseplan erfüllt {passed} von {total} Vorgaben.", "Tu menú cumple {passed} de {total} normas.", "Il tuo menu rispetta {passed} standard su {total}.", "Votre menu respecte {passed} normes sur {total}."],
        ["Túto hru vytvoril Ján Ivičič, žiak Spojenej školy Svätej Rodiny v Bratislave.", "This game was created by Ján Ivičič, a student at Spojená škola Svätej Rodiny in Bratislava.", "Dieses Spiel wurde von Ján Ivičič, einem Schüler der Spojená škola Svätej Rodiny in Bratislava, entwickelt.", "Este juego fue creado por Ján Ivičič, estudiante de Spojená škola Svätej Rodiny en Bratislava.", "Questo gioco è stato creato da Ján Ivičič, studente della Spojená škola Svätej Rodiny di Bratislava.", "Ce jeu a été créé par Ján Ivičič, élève de la Spojená škola Svätej Rodiny à Bratislava."],
        ["V tejto hre si žiaci vyskúšajú úlohu vedúceho/vedúcej školskej jedálne. Ich úlohou je zostaviť jedálny lístok na celý týždeň tak, aby bol nielen chutný, ale aj realizovateľný v reálnych podmienkach. Nestačí si vybrať obľúbené jedlá – treba dodržať aj všetky normy a pravidlá, ktoré musia v školskej jedálni dodržiavať. Počas hry odhalia, koľko ich je. Zistia, že plánovanie jedálneho lístka je oveľa zložitejšie, než sa zdá, a že vytvoriť „vysnívaný“ jedálniček často nie je možné. Hra tak ukazuje, že v praxi ide najmä o hľadanie rovnováhy medzi tým, čo by si ľudia dali, a tým, čo je skutočne možné zabezpečiť.",
            "In this game, students take on the role of a school canteen manager. Their task is to plan a full week of meals that are not only tasty but also feasible in real conditions. Choosing favourite dishes is not enough: they must also follow the standards and rules that school canteens have to observe. During the game, students discover how many there are. They learn that menu planning is much more complex than it seems, and that creating a dream menu is often not possible. The game shows that, in practice, the challenge is to balance what people would like to eat with what can actually be provided.",
            "In diesem Spiel übernehmen die Schüler/innen die Rolle der Leitung einer Schulkantine. Ihre Aufgabe ist es, einen Wochenplan zu erstellen, der nicht nur schmeckt, sondern auch unter realen Bedingungen umsetzbar ist. Lieblingsgerichte auszuwählen reicht nicht: Auch die Vorschriften und Regeln für Schulkantinen müssen eingehalten werden. Im Spiel entdecken sie, wie viele es davon gibt. Sie erfahren, dass die Planung eines Speiseplans viel schwieriger ist als gedacht und ein Wunschmenü oft nicht möglich ist. Das Spiel zeigt, dass es in der Praxis vor allem darum geht, zwischen den Wünschen der Menschen und dem tatsächlich Machbaren abzuwägen.",
            "En este juego, los estudiantes asumen el papel de responsables de un comedor escolar. Deben planificar un menú para toda la semana que sea sabroso y viable en condiciones reales. No basta con elegir platos favoritos: también hay que cumplir las normas y reglas de los comedores escolares. Durante el juego descubrirán cuántas hay. Verán que planificar un menú es mucho más complejo de lo que parece y que a menudo no es posible crear el menú ideal. El juego muestra que, en la práctica, se trata de encontrar un equilibrio entre lo que la gente quiere comer y lo que realmente se puede ofrecer.",
            "In questo gioco gli studenti assumono il ruolo di responsabili di una mensa scolastica. Il loro compito è pianificare un menu per un'intera settimana che sia gustoso e realizzabile nelle condizioni concrete. Non basta scegliere i piatti preferiti: occorre rispettare anche gli standard e le regole delle mense scolastiche. Durante il gioco scopriranno quanti sono. Capiranno che pianificare un menu è molto più complesso di quanto sembri e che spesso non è possibile creare il menu ideale. Il gioco mostra che, nella pratica, bisogna trovare un equilibrio tra ciò che le persone vorrebbero mangiare e ciò che è effettivamente possibile offrire.",
            "Dans ce jeu, les élèves prennent le rôle de responsables d'une cantine scolaire. Leur mission est de composer un menu pour toute la semaine, à la fois savoureux et réalisable dans des conditions réelles. Il ne suffit pas de choisir ses plats préférés : il faut aussi respecter les normes et les règles applicables aux cantines scolaires. Le jeu leur fait découvrir leur nombre. Ils comprennent que la planification d'un menu est bien plus complexe qu'il n'y paraît et qu'un menu idéal est souvent impossible. Le jeu montre qu'en pratique, il faut surtout trouver un équilibre entre les envies des personnes et ce qu'il est réellement possible de proposer."],
        ["Tvojou úlohou je vytvoriť jedálny lístok pre školskú jedáleň... Zvládneš to?", "Your task is to create a menu for a school canteen... Can you do it?", "Deine Aufgabe ist es, einen Speiseplan für eine Schulkantine zu erstellen ... Schaffst du das?", "Tu tarea es crear un menú para un comedor escolar... ¿Podrás hacerlo?", "Il tuo compito è creare un menu per una mensa scolastica... Ce la farai?", "Ta mission est de créer un menu pour une cantine scolaire... Relèveras-tu le défi ?"],
        ["Hra bola vytvorená na základe Materiálno-spotrebných noriem a receptúr pre školské stravovanie (revízia 2024) s účinnosťou od 1.9.2024, ktoré vydalo Ministerstvo školstva, vedy, výskumu a mládeže Slovenskej republiky (dostupné ",
            "The game is based on the Material Consumption Standards and Recipes for School Catering (2024 revision), effective from 1 September 2024, published by the Ministry of Education, Research, Development and Youth of the Slovak Republic (available ",
            "Das Spiel basiert auf den Materialverbrauchsnormen und Rezepten für die Schulverpflegung (Überarbeitung 2024), gültig ab dem 1. September 2024, herausgegeben vom slowakischen Ministerium für Bildung, Forschung, Entwicklung und Jugend (verfügbar ",
            "El juego se basa en las Normas de consumo de materiales y recetas para comedores escolares (revisión de 2024), vigentes desde el 1 de septiembre de 2024 y publicadas por el Ministerio de Educación, Investigación, Desarrollo y Juventud de la República Eslovaca (disponibles ",
            "Il gioco si basa sulle Norme sui consumi di materiali e ricette per la ristorazione scolastica (revisione 2024), in vigore dal 1º settembre 2024 e pubblicate dal Ministero dell'Istruzione, della Ricerca, dello Sviluppo e della Gioventù della Repubblica Slovacca (disponibili ",
            "Le jeu s'appuie sur les Normes de consommation de matières et recettes pour la restauration scolaire (révision 2024), en vigueur depuis le 1er septembre 2024 et publiées par le ministère slovaque de l'Éducation, de la Recherche, du Développement et de la Jeunesse (disponibles "],
        ["). V hre sú však použité len vybrané normy. V realite ich jedálne musia spĺňať oveľa viac.",
            "). The game uses only selected standards; real canteens must meet many more.",
            "). Das Spiel verwendet nur ausgewählte Vorgaben; reale Kantinen müssen wesentlich mehr erfüllen.",
            "). El juego solo utiliza algunas normas; los comedores reales deben cumplir muchas más.",
            "). Il gioco utilizza solo alcuni standard; le mense reali devono rispettarne molti altri.",
            "). Le jeu n'utilise qu'une sélection de normes ; les cantines doivent en respecter bien davantage."],
        ["tu", "here", "hier", "aquí", "qui", "ici"],
        ["← Návrat na úvodnú stránku", "← Return to home page", "← Zurück zur Startseite", "← Volver a la página de inicio", "← Torna alla pagina iniziale", "← Retour à l'accueil"],
        ["Táto stránka nepoužíva reklamné ani analytické cookies. Nevyhnutné úložisko pre jazyk a priebeh hry zostáva vo vašom prehliadači.", "This site does not use advertising or analytics cookies. Essential storage for language and game progress stays in your browser.", "Diese Website verwendet keine Werbe- oder Analyse-Cookies. Notwendiger Speicher für Sprache und Spielstand bleibt in Ihrem Browser.", "Este sitio no utiliza cookies publicitarias ni analíticas. El almacenamiento necesario para el idioma y el progreso permanece en tu navegador.", "Questo sito non utilizza cookie pubblicitari o di analisi. La memoria necessaria per lingua e progressi resta nel browser.", "Ce site n'utilise pas de cookies publicitaires ou analytiques. Le stockage nécessaire à la langue et à la progression reste dans votre navigateur."],
        ["Jedlá", "Meals", "Gerichte", "Comidas", "Piatti", "Plats"],
        ["jedlo", "food", "Essen", "comida", "cibo", "repas"],
        ["Ako žiak sa do hry prihlasuj iba v prípade, že ťa na to vyzvala Tvoja škola.", "Sign in as a student only if your school has asked you to.", "Melde dich nur als Schüler/in an, wenn deine Schule dich dazu aufgefordert hat.", "Inicia sesión como estudiante solo si tu escuela te lo ha pedido.", "Accedi come studente solo se te lo ha chiesto la tua scuola.", "Connectez-vous comme élève uniquement si votre établissement vous l'a demandé."],
        ["V opačnom prípade pokračuj ", "Otherwise, continue ", "Andernfalls fahre ", "En caso contrario, continúa ", "Altrimenti, continua ", "Sinon, continuez "],
        ["sem a začni hru", "here to start the game", "hier und starte das Spiel", "aquí para empezar", "qui per iniziare il gioco", "ici pour commencer"],
        ["a", "and", "und", "y", "e", "et"],
        ["Zeleninová polievka", "Vegetable soup", "Gemüsesuppe", "Sopa de verduras", "Zuppa di verdure", "Soupe de légumes"],
        ["Kuracia polievka s rezancami", "Chicken noodle soup", "Hühnersuppe mit Nudeln", "Sopa de pollo con fideos", "Zuppa di pollo con pastina", "Soupe de poulet aux nouilles"],
        ["Hovädzia polievka s rezancami", "Beef noodle soup", "Rindfleischsuppe mit Nudeln", "Sopa de ternera con fideos", "Zuppa di manzo con pastina", "Soupe de bœuf aux nouilles"],
        ["Paradajková polievka", "Tomato soup", "Tomatensuppe", "Sopa de tomate", "Zuppa di pomodoro", "Soupe à la tomate"],
        ["Šošovicová polievka", "Lentil soup", "Linsensuppe", "Sopa de lentejas", "Zuppa di lenticchie", "Soupe de lentilles"],
        ["Fazuľová polievka", "Bean soup", "Bohnensuppe", "Sopa de alubias", "Zuppa di fagioli", "Soupe aux haricots"],
        ["Fazuľová polievka s mäsom", "Bean soup with meat", "Bohnensuppe mit Fleisch", "Sopa de alubias con carne", "Zuppa di fagioli con carne", "Soupe aux haricots et à la viande"],
        ["Cesnaková polievka", "Garlic soup", "Knoblauchsuppe", "Sopa de ajo", "Zuppa all'aglio", "Soupe à l'ail"],
        ["Zemiaková polievka", "Potato soup", "Kartoffelsuppe", "Sopa de patata", "Zuppa di patate", "Soupe de pommes de terre"],
        ["Kapustová polievka", "Cabbage soup", "Kohlsuppe", "Sopa de col", "Zuppa di cavolo", "Soupe au chou"],
        ["Kapustnica s mäsom", "Cabbage soup with meat", "Kohlsuppe mit Fleisch", "Sopa de col con carne", "Zuppa di cavolo con carne", "Soupe au chou et à la viande"],
        ["Brokolicová krémová polievka", "Cream of broccoli soup", "Brokkolicremesuppe", "Crema de brócoli", "Vellutata di broccoli", "Velouté de brocoli"],
        ["Tekvicová polievka", "Pumpkin soup", "Kürbissuppe", "Sopa de calabaza", "Zuppa di zucca", "Soupe au potiron"],
        ["Hrachová polievka", "Pea soup", "Erbsensuppe", "Sopa de guisantes", "Zuppa di piselli", "Soupe aux pois"],
        ["Hrachová polievka s údeným mäsom", "Pea soup with smoked meat", "Erbsensuppe mit geräuchertem Fleisch", "Sopa de guisantes con carne ahumada", "Zuppa di piselli con carne affumicata", "Soupe aux pois et à la viande fumée"],
        ["Cibuľová polievka", "Onion soup", "Zwiebelsuppe", "Sopa de cebolla", "Zuppa di cipolle", "Soupe à l'oignon"],
        ["Krúpová polievka", "Barley soup", "Graupensuppe", "Sopa de cebada", "Zuppa d'orzo", "Soupe à l'orge"],
        ["Ryžová polievka", "Rice soup", "Reissuppe", "Sopa de arroz", "Zuppa di riso", "Soupe de riz"],
        ["Špenátová polievka", "Spinach soup", "Spinatsuppe", "Sopa de espinacas", "Zuppa di spinaci", "Soupe aux épinards"],
        ["Karfiolová polievka", "Cauliflower soup", "Blumenkohlsuppe", "Sopa de coliflor", "Zuppa di cavolfiore", "Soupe au chou-fleur"],
        ["Kuracie prsia na prírodno s ryžou", "Pan-seared chicken breast with rice", "Natur gebratene Hähnchenbrust mit Reis", "Pechuga de pollo a la plancha con arroz", "Petto di pollo ai ferri con riso", "Blanc de poulet grillé avec du riz"],
        ["Bravčový rezeň so zemiakmi", "Pork schnitzel with potatoes", "Schweineschnitzel mit Kartoffeln", "Escalope de cerdo con patatas", "Cotoletta di maiale con patate", "Escalope de porc avec pommes de terre"],
        ["Hovädzí guláš s knedľou", "Beef stew with dumplings", "Rindergulasch mit Knödeln", "Estofado de ternera con albóndigas de pan", "Gulasch di manzo con canederli", "Goulasch de bœuf avec quenelles"],
        ["Kuracie stehno na paprike s cestovinou", "Chicken leg in paprika sauce with pasta", "Hähnchenkeule in Paprikasauce mit Nudeln", "Muslo de pollo con salsa de pimentón y pasta", "Coscia di pollo alla paprika con pasta", "Cuisse de poulet à la sauce paprika avec des pâtes"],
        ["Ryba pečená so zemiakmi", "Baked fish with potatoes", "Gebackener Fisch mit Kartoffeln", "Pescado al horno con patatas", "Pesce al forno con patate", "Poisson au four avec pommes de terre"],
        ["Šošovicový prívarok s vajcom a chlebom", "Lentil stew with egg and bread", "Linseneintopf mit Ei und Brot", "Guiso de lentejas con huevo y pan", "Lenticchie in umido con uovo e pane", "Ragoût de lentilles avec œuf et pain"],
        ["Fazuľový prívarok s klobásou a chlebom", "Bean stew with sausage and bread", "Bohneneintopf mit Wurst und Brot", "Guiso de alubias con salchicha y pan", "Fagioli in umido con salsiccia e pane", "Ragoût de haricots avec saucisse et pain"],
        ["Zeleninové rizoto so syrom", "Vegetable risotto with cheese", "Gemüserisotto mit Käse", "Risotto de verduras con queso", "Risotto alle verdure con formaggio", "Risotto aux légumes et au fromage"],
        ["Kurací rezeň s ryžou", "Chicken schnitzel with rice", "Hähnchenschnitzel mit Reis", "Escalope de pollo con arroz", "Cotoletta di pollo con riso", "Escalope de poulet avec du riz"],
        ["Bravčové na šťave so zemiakovou kašou", "Pork in gravy with mashed potatoes", "Schweinefleisch in Sauce mit Kartoffelpüree", "Cerdo en salsa con puré de patatas", "Maiale in salsa con purè di patate", "Porc en sauce avec purée de pommes de terre"],
        ["Hovädzie mäso varené s ryžou", "Boiled beef with rice", "Gekochtes Rindfleisch mit Reis", "Ternera cocida con arroz", "Manzo bollito con riso", "Bœuf bouilli avec du riz"],
        ["Zapekané cestoviny so syrom", "Baked pasta with cheese", "Nudelauflauf mit Käse", "Pasta gratinada con queso", "Pasta al forno con formaggio", "Gratin de pâtes au fromage"],
        ["Zemiakové placky", "Potato pancakes", "Kartoffelpuffer", "Tortitas de patata", "Frittelle di patate", "Galettes de pommes de terre"],
        ["Kuracie soté s ryžou", "Chicken sauté with rice", "Hähnchengeschnetzeltes mit Reis", "Salteado de pollo con arroz", "Bocconcini di pollo saltati con riso", "Émincé de poulet sauté avec du riz"],
        ["Bravčové výpečky s kapustou a knedľou", "Roast pork with cabbage and dumplings", "Schweinebraten mit Kraut und Knödeln", "Cerdo asado con col y albóndigas de pan", "Arrosto di maiale con cavolo e canederli", "Porc rôti avec chou et quenelles"],
        ["Rybie filé so zemiakovou kašou", "Fish fillet with mashed potatoes", "Fischfilet mit Kartoffelpüree", "Filete de pescado con puré de patatas", "Filetto di pesce con purè di patate", "Filet de poisson avec purée de pommes de terre"],
        ["Špenát s vajcom a zemiakmi", "Spinach with egg and potatoes", "Spinat mit Ei und Kartoffeln", "Espinacas con huevo y patatas", "Spinaci con uovo e patate", "Épinards avec œuf et pommes de terre"],
        ["Kuracie prsia na bylinkách s ryžou", "Herb chicken breast with rice", "Hähnchenbrust mit Kräutern und Reis", "Pechuga de pollo a las hierbas con arroz", "Petto di pollo alle erbe con riso", "Blanc de poulet aux herbes avec du riz"],
        ["Zeleninové rizoto s kuracím mäsom", "Vegetable risotto with chicken", "Gemüserisotto mit Hähnchen", "Risotto de verduras con pollo", "Risotto alle verdure con pollo", "Risotto aux légumes et au poulet"],
        ["Cestoviny s kuracím mäsom a zeleninou", "Pasta with chicken and vegetables", "Nudeln mit Hähnchen und Gemüse", "Pasta con pollo y verduras", "Pasta con pollo e verdure", "Pâtes au poulet et aux légumes"],
        ["Zeleninový bulgur s kúskami bravčového mäsa", "Vegetable bulgur with pork pieces", "Gemüsebulgur mit Schweinefleischstücken", "Bulgur con verduras y trozos de cerdo", "Bulgur alle verdure con pezzi di maiale", "Boulgour aux légumes et morceaux de porc"],
        ["Cestoviny s paradajkovou omáčkou", "Pasta with tomato sauce", "Nudeln mit Tomatensauce", "Pasta con salsa de tomate", "Pasta al pomodoro", "Pâtes à la sauce tomate"],
        ["Hrachová kaša s údeným mäsom a chlebom", "Pea purée with smoked meat and bread", "Erbsenpüree mit Räucherfleisch und Brot", "Puré de guisantes con carne ahumada y pan", "Purea di piselli con carne affumicata e pane", "Purée de pois avec viande fumée et pain"],
        ["Zeleninové fašírky so zemiakmi", "Vegetable patties with potatoes", "Gemüsefrikadellen mit Kartoffeln", "Hamburguesas de verduras con patatas", "Polpette di verdure con patate", "Galettes de légumes avec pommes de terre"],
        ["Kuracie stehno pečené so zemiakmi", "Roast chicken leg with potatoes", "Gebratene Hähnchenkeule mit Kartoffeln", "Muslo de pollo asado con patatas", "Coscia di pollo arrosto con patate", "Cuisse de poulet rôtie avec pommes de terre"],
        ["Ryžový nákyp s ovocím", "Baked rice pudding with fruit", "Süßer Reisauflauf mit Obst", "Arroz con leche al horno y fruta", "Riso al forno dolce con frutta", "Riz au lait au four avec des fruits"],
        ["Palacinky s tvarohom", "Pancakes with curd cheese", "Palatschinken mit Quark", "Crepes con requesón", "Crespelle con ricotta", "Crêpes au fromage blanc"],
        ["Buchty na pare s lekvárom", "Steamed buns with jam", "Germknödel mit Marmelade", "Bollos al vapor con mermelada", "Panini al vapore con marmellata", "Brioches vapeur à la confiture"],
        ["Zapekané zemiaky so syrom", "Baked potatoes with cheese", "Kartoffelauflauf mit Käse", "Patatas gratinadas con queso", "Patate al forno con formaggio", "Pommes de terre gratinées au fromage"],
        ["Kuracie soté s cestovinou", "Chicken sauté with pasta", "Hähnchengeschnetzeltes mit Nudeln", "Salteado de pollo con pasta", "Bocconcini di pollo saltati con pasta", "Émincé de poulet sauté avec des pâtes"],
        ["Hovädzie na zelenine s ryžou", "Beef with vegetables and rice", "Rindfleisch mit Gemüse und Reis", "Ternera con verduras y arroz", "Manzo con verdure e riso", "Bœuf aux légumes et au riz"],
        ["Ryba na masle s ryžou", "Fish in butter with rice", "Fisch in Butter mit Reis", "Pescado a la mantequilla con arroz", "Pesce al burro con riso", "Poisson au beurre avec du riz"],
        ["Zeleninový kuskus", "Vegetable couscous", "Gemüsecouscous", "Cuscús de verduras", "Cous cous alle verdure", "Couscous aux légumes"],
        ["Stolová voda", "Table water", "Tafelwasser", "Agua de mesa", "Acqua da tavola", "Eau de table"],
        ["Minerálna voda", "Mineral water", "Mineralwasser", "Agua mineral", "Acqua minerale", "Eau minérale"],
        ["Čaj nesladený", "Unsweetened tea", "Ungesüßter Tee", "Té sin azúcar", "Tè non zuccherato", "Thé non sucré"],
        ["Čaj s citrónom", "Tea with lemon", "Tee mit Zitrone", "Té con limón", "Tè al limone", "Thé au citron"],
        ["Bylinkový čaj", "Herbal tea", "Kräutertee", "Infusión de hierbas", "Tisana", "Tisane"],
        ["Mlieko", "Milk", "Milch", "Leche", "Latte", "Lait"],
        ["Kakao", "Cocoa", "Kakao", "Cacao", "Cacao", "Cacao"],
        ["Ochutené mlieko", "Flavoured milk", "Milchmischgetränk", "Leche aromatizada", "Latte aromatizzato", "Lait aromatisé"],
        ["Ovocný džús", "Fruit juice", "Fruchtsaft", "Zumo de frutas", "Succo di frutta", "Jus de fruits"],
        ["Sirupová voda", "Water with fruit syrup", "Wasser mit Sirup", "Agua con sirope", "Acqua con sciroppo", "Eau au sirop"]
    ];

    const policy = {
        sk: {
            title: "Informácie o ochrane osobných údajov",
            intro: "Tieto informácie vysvetľujú, aké údaje môže hra spracúvať. Hra používa prehliadačové úložisko na jazykové nastavenie a priebeh hry; nejde o reklamné ani analytické cookies.",
            controller: "Prevádzkovateľ: Ján Ivičič. Kontakt: ivicic.dev@gmail.com. Pred nasadením doplňte poštovú adresu prevádzkovateľa a prípadne zástupcu/DPO, ak sa na vás táto povinnosť vzťahuje.",
            data: "Ak škola aktivuje prihlasovanie žiakov, formulár môže obsahovať meno, triedu, školu a voliteľný kód. Výsledková stránka môže odoslať percentuálnu úspešnosť a tieto identifikačné údaje do Cloud Firestore projektu Firebase. Aktuálne nastavenie projektu uvádza európsku lokalitu databázy (eur3). Jazyk a výbery jedál sa ukladajú v localStorage na zariadení.",
            purpose: "Účel a právny základ: fungovanie hry a uloženie zvoleného jazyka sú nevyhnutné na poskytnutie požadovanej služby. Ukladanie identifikovateľných školských výsledkov potrebuje samostatný, preukázateľný právny základ a pri súhlase aj platný súhlas; pri deťoch musí škola/prevádzkovateľ overiť pravidlá zastúpenia a súhlasu podľa veku a vnútroštátneho práva. Nepoužívajte prihlasovanie ani ukladanie mien, kým túto časť nevyhodnotíte a nenastavíte.",
            retention: "Príjemcovia a uchovávanie: údaje môžu byť spracované službou Google Firebase/Cloud Firestore ako poskytovateľom hostingu. Konkrétna lehota uchovávania ani automatické mazanie v aplikácii nie sú nastavené; prevádzkovateľ ich musí určiť, zverejniť a technicky vynucovať pred zberom osobných údajov.",
            rights: "Vaše práva: podľa okolností môžete požiadať o prístup, opravu, vymazanie, obmedzenie spracúvania alebo prenosnosť, namietať proti spracúvaniu a odvolať súhlas. Obráťte sa na uvedený e-mail. Máte tiež právo podať sťažnosť dozornému orgánu na ochranu osobných údajov. Údaje povinných alebo maloletých osôb riešte prostredníctvom školy/zákonného zástupcu podľa platných pravidiel.",
            cookies: "Cookies a úložisko: táto verzia nepoužíva reklamné ani analytické cookies. localStorage si pamätá jazyk, priebeh hry a voľbu v tomto paneli. Vymazaním úložiska v prehliadači ich odstránite; vymazanie lokálnych údajov neodstráni údaje, ktoré už mohli byť odoslané do databázy.",
            warning: "Dôležité: toto je informačná šablóna, nie právne poradenstvo. Pred zberom osobných údajov musí prevádzkovateľ doplniť skutočné kontaktné údaje, účel a právny základ, dobu uchovávania, postup výmazu a prípadné zmluvné informácie o sprostredkovateľoch. Samotný cookies panel nenahrádza právny základ spracúvania osobných údajov."
        },
        en: {
            title: "Privacy information",
            intro: "This notice explains what data the game may process. The game uses browser storage for language preferences and game progress; it does not use advertising or analytics cookies.",
            controller: "Controller: Ján Ivičič. Contact: ivicic.dev@gmail.com. Before launch, add the controller's postal address and any representative/DPO details if applicable.",
            data: "If a school enables student sign-in, the form may contain a name, class, school, and optional code. The results page may send a score percentage and these identifying details to the Firebase Cloud Firestore project. The project configuration currently specifies a European database location (eur3). Language and meal choices are stored in browser localStorage.",
            purpose: "Purpose and legal basis: game operation and saving the selected language are necessary to provide the requested service. Saving identifiable school results requires a separate, documented legal basis and, where consent is relied upon, valid consent. For children, the school/controller must verify representation and consent rules based on age and applicable national law. Do not use student sign-in or save names until this has been assessed and configured.",
            retention: "Recipients and retention: data may be processed by Google Firebase/Cloud Firestore as the hosting provider. The application does not set a retention period or automatic deletion; the controller must define, disclose, and enforce these before collecting personal data.",
            rights: "Depending on the circumstances, you may request access, rectification, erasure, restriction or portability, object to processing, and withdraw consent. Contact the email above. You may also lodge a complaint with a data protection supervisory authority. Handle data about children through the school/guardian as required by applicable rules.",
            cookies: "Cookies and storage: this version does not use advertising or analytics cookies. localStorage remembers the language, game progress, and this panel choice. Clearing browser storage removes these local entries; it does not erase data that may already have been sent to the database.",
            warning: "Important: this is an information template, not legal advice. Before collecting personal data, the controller must add accurate contact details, purposes and legal bases, retention periods, deletion procedures, and any required processor-contract information. A cookie banner does not provide a legal basis for processing personal data."
        },
        de: {
            title: "Datenschutzhinweise",
            intro: "Diese Hinweise erläutern, welche Daten das Spiel verarbeiten kann. Das Spiel nutzt den Browser-Speicher für Spracheinstellung und Spielstand; Werbe- oder Analyse-Cookies werden nicht verwendet.",
            controller: "Verantwortlicher: Ján Ivičič. Kontakt: ivicic.dev@gmail.com. Vor dem Einsatz sind die Postanschrift des Verantwortlichen und gegebenenfalls Angaben zu Vertretung/Datenschutzbeauftragten zu ergänzen.",
            data: "Wenn eine Schule die Schüleranmeldung aktiviert, kann das Formular Name, Klasse, Schule und einen optionalen Code enthalten. Die Ergebnisseite kann den Prozentwert und diese Angaben an das Firebase-Cloud-Firestore-Projekt senden. Die Projektkonfiguration nennt einen europäischen Datenbankstandort (eur3). Sprache und Essensauswahl werden im localStorage des Browsers gespeichert.",
            purpose: "Zweck und Rechtsgrundlage: Spielbetrieb und Speichern der Sprachauswahl sind für den angeforderten Dienst erforderlich. Für das Speichern identifizierbarer Schulergebnisse ist eine gesonderte dokumentierte Rechtsgrundlage erforderlich; bei Einwilligung muss diese wirksam sein. Bei Kindern muss die Schule/der Verantwortliche Vertretungs- und Einwilligungsregeln nach Alter und nationalem Recht prüfen. Anmeldung und Namensspeicherung dürfen erst nach dieser Prüfung genutzt werden.",
            retention: "Empfänger und Speicherdauer: Daten können durch Google Firebase/Cloud Firestore als Hosting-Anbieter verarbeitet werden. Die Anwendung legt weder eine Speicherdauer noch eine automatische Löschung fest; der Verantwortliche muss dies vor der Erhebung personenbezogener Daten bestimmen, mitteilen und technisch umsetzen.",
            rights: "Je nach Umständen können Sie Auskunft, Berichtigung, Löschung, Einschränkung oder Übertragbarkeit verlangen, widersprechen und eine Einwilligung widerrufen. Kontaktieren Sie die obige E-Mail-Adresse. Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren. Daten von Kindern sind gemäß den geltenden Regeln über Schule/Erziehungsberechtigte zu behandeln.",
            cookies: "Cookies und Speicher: Diese Version verwendet keine Werbe- oder Analyse-Cookies. localStorage speichert Sprache, Spielstand und die Auswahl in diesem Hinweis. Durch Löschen des Browser-Speichers werden diese lokalen Einträge entfernt; bereits an die Datenbank übermittelte Daten werden dadurch nicht gelöscht.",
            warning: "Wichtig: Dies ist eine Informationsvorlage und keine Rechtsberatung. Vor der Erhebung personenbezogener Daten muss der Verantwortliche korrekte Kontaktdaten, Zwecke und Rechtsgrundlagen, Speicherdauer, Löschverfahren sowie erforderliche Angaben zu Auftragsverarbeitern ergänzen. Ein Cookie-Banner ersetzt keine Rechtsgrundlage für die Verarbeitung personenbezogener Daten."
        },
        es: {
            title: "Información sobre privacidad",
            intro: "Este aviso explica qué datos puede tratar el juego. El juego utiliza el almacenamiento del navegador para el idioma y el progreso; no utiliza cookies publicitarias ni analíticas.",
            controller: "Responsable: Ján Ivičič. Contacto: ivicic.dev@gmail.com. Antes de publicar, añada la dirección postal del responsable y los datos de representante/DPD cuando corresponda.",
            data: "Si un centro activa el acceso de estudiantes, el formulario puede incluir nombre, clase, centro y un código opcional. La página de resultados puede enviar el porcentaje y estos datos identificativos al proyecto Firebase Cloud Firestore. La configuración actual del proyecto indica una ubicación de base de datos europea (eur3). El idioma y las comidas elegidas se guardan en localStorage.",
            purpose: "Finalidad y base jurídica: el funcionamiento del juego y guardar el idioma elegido son necesarios para prestar el servicio solicitado. Guardar resultados escolares identificables requiere una base jurídica separada y documentada; si se utiliza el consentimiento, este debe ser válido. Para menores, el centro/responsable debe verificar las reglas de representación y consentimiento según la edad y la legislación nacional. No utilice el acceso de estudiantes ni guarde nombres hasta evaluar y configurar este aspecto.",
            retention: "Destinatarios y conservación: Google Firebase/Cloud Firestore puede tratar los datos como proveedor de alojamiento. La aplicación no establece un plazo de conservación ni borrado automático; el responsable debe definirlos, comunicarlos y aplicarlos antes de recoger datos personales.",
            rights: "Según las circunstancias, puede solicitar acceso, rectificación, supresión, limitación o portabilidad, oponerse al tratamiento y retirar el consentimiento. Contacte con el correo indicado. También puede presentar una reclamación ante una autoridad de control de protección de datos. Los datos de menores deben gestionarse mediante el centro/tutor según las normas aplicables.",
            cookies: "Cookies y almacenamiento: esta versión no utiliza cookies publicitarias ni analíticas. localStorage recuerda el idioma, el progreso y la elección de este aviso. Al borrar el almacenamiento del navegador se eliminan estos datos locales, pero no los datos que ya se hayan enviado a la base de datos.",
            warning: "Importante: esta es una plantilla informativa, no asesoramiento jurídico. Antes de recoger datos personales, el responsable debe añadir datos de contacto reales, finalidades y bases jurídicas, plazos de conservación, procedimientos de borrado y la información contractual necesaria sobre encargados. El banner de cookies no constituye una base jurídica para tratar datos personales."
        },
        it: {
            title: "Informativa sulla privacy",
            intro: "Questa informativa spiega quali dati il gioco può trattare. Il gioco usa la memoria del browser per la lingua e i progressi; non utilizza cookie pubblicitari o di analisi.",
            controller: "Titolare del trattamento: Ján Ivičič. Contatto: ivicic.dev@gmail.com. Prima della pubblicazione, aggiungere l'indirizzo postale del titolare e i dati dell'eventuale rappresentante/RPD.",
            data: "Se una scuola attiva l'accesso degli studenti, il modulo può contenere nome, classe, scuola e un codice facoltativo. La pagina dei risultati può inviare la percentuale e questi dati identificativi al progetto Firebase Cloud Firestore. La configurazione attuale indica una località europea del database (eur3). Lingua e pasti scelti vengono salvati in localStorage.",
            purpose: "Finalità e base giuridica: il funzionamento del gioco e il salvataggio della lingua selezionata sono necessari per fornire il servizio richiesto. Il salvataggio di risultati scolastici identificabili richiede una base giuridica separata e documentata; se si usa il consenso, questo deve essere valido. Per i minori, la scuola/titolare deve verificare le regole di rappresentanza e consenso in base all'età e alla legge nazionale. Non utilizzare l'accesso studenti né salvare nomi prima di aver valutato e configurato questo aspetto.",
            retention: "Destinatari e conservazione: Google Firebase/Cloud Firestore può trattare i dati come fornitore di hosting. L'applicazione non imposta un periodo di conservazione né la cancellazione automatica; il titolare deve definirli, comunicarli e applicarli prima di raccogliere dati personali.",
            rights: "A seconda dei casi, è possibile chiedere accesso, rettifica, cancellazione, limitazione o portabilità, opporsi al trattamento e revocare il consenso. Contattare l'e-mail sopra indicata. È inoltre possibile presentare reclamo all'autorità di controllo per la protezione dei dati. I dati dei minori vanno gestiti tramite la scuola/tutore secondo le regole applicabili.",
            cookies: "Cookie e memoria: questa versione non utilizza cookie pubblicitari o di analisi. localStorage memorizza la lingua, i progressi e la scelta relativa a questa informativa. Cancellando la memoria del browser si rimuovono queste voci locali, ma non i dati già inviati al database.",
            warning: "Importante: questa è una bozza informativa, non una consulenza legale. Prima di raccogliere dati personali, il titolare deve aggiungere contatti reali, finalità e basi giuridiche, tempi di conservazione, procedure di cancellazione e le informazioni contrattuali necessarie sui responsabili. Il banner dei cookie non costituisce una base giuridica per il trattamento dei dati personali."
        },
        fr: {
            title: "Informations sur la confidentialité",
            intro: "Cette notice explique quelles données le jeu peut traiter. Le jeu utilise le stockage du navigateur pour la langue et la progression ; il n'utilise pas de cookies publicitaires ou analytiques.",
            controller: "Responsable du traitement : Ján Ivičič. Contact : ivicic.dev@gmail.com. Avant la mise en ligne, ajoutez l'adresse postale du responsable et, le cas échéant, les coordonnées du représentant/DPO.",
            data: "Si un établissement active la connexion des élèves, le formulaire peut contenir un nom, une classe, un établissement et un code facultatif. La page de résultats peut envoyer le pourcentage et ces données d'identification au projet Firebase Cloud Firestore. La configuration actuelle du projet indique un emplacement de base de données européen (eur3). La langue et les repas choisis sont stockés dans le localStorage.",
            purpose: "Finalité et base juridique : le fonctionnement du jeu et l'enregistrement de la langue choisie sont nécessaires au service demandé. L'enregistrement de résultats scolaires identifiables nécessite une base juridique distincte et documentée ; si le consentement est utilisé, il doit être valide. Pour les mineurs, l'établissement/le responsable doit vérifier les règles de représentation et de consentement selon l'âge et le droit national. N'utilisez pas la connexion élève et n'enregistrez pas de noms avant d'avoir évalué et configuré ce point.",
            retention: "Destinataires et conservation : Google Firebase/Cloud Firestore peut traiter les données en tant que fournisseur d'hébergement. L'application ne définit ni durée de conservation ni suppression automatique ; le responsable doit les déterminer, les communiquer et les appliquer avant toute collecte de données personnelles.",
            rights: "Selon les circonstances, vous pouvez demander l'accès, la rectification, l'effacement, la limitation ou la portabilité, vous opposer au traitement et retirer votre consentement. Contactez l'adresse e-mail ci-dessus. Vous pouvez également déposer une plainte auprès d'une autorité de contrôle de la protection des données. Les données de mineurs doivent être gérées par l'établissement/le représentant légal conformément aux règles applicables.",
            cookies: "Cookies et stockage : cette version n'utilise pas de cookies publicitaires ou analytiques. Le localStorage mémorise la langue, la progression et le choix concernant cette notice. Effacer le stockage du navigateur supprime ces éléments locaux, mais pas les données déjà envoyées à la base de données.",
            warning: "Important : il s'agit d'un modèle d'information, pas d'un conseil juridique. Avant de collecter des données personnelles, le responsable doit ajouter ses coordonnées exactes, les finalités et bases juridiques, les durées de conservation, les procédures d'effacement et les informations contractuelles requises sur les sous-traitants. Une bannière de cookies ne constitue pas une base juridique pour le traitement des données personnelles."
        }
    };
    const words = rows.reduce((dict, row) => {
        dict[row[0].trim()] = Object.fromEntries(languages.map((lang, index) => [lang, row[index].trim()]));
        return dict;
    }, {});
    const getLanguage = () => languages.includes(localStorage.getItem("canteenLanguage")) ? localStorage.getItem("canteenLanguage") : "sk";
    const t = (source, values = {}) => {
        let translated = words[source.trim()]?.[getLanguage()] || source;
        Object.entries(values).forEach(([key, value]) => { translated = translated.replaceAll(`{${key}}`, value); });
        return translated;
    };
    window.CanteenI18n = { t, getLanguage, languages };
    const nativeAlert = window.alert.bind(window);
    window.alert = message => nativeAlert(t(String(message)));

    const style = document.createElement("style");
    style.textContent = `
        .language-control{position:fixed;z-index:10000;top:12px;right:12px;background:#fff;border:1px solid #333;border-radius:8px;padding:6px 9px;font:16px Arial;color:#222}
        .privacy-footer{position:fixed;z-index:9998;left:8px;bottom:6px;padding:4px 8px;background:#ffffffdf;border-radius:6px;font:12px Arial}
        .privacy-footer a{color:#222}
        .cookie-banner{position:fixed;z-index:10001;left:0;right:0;bottom:0;background:#fff;color:#222;padding:16px;box-shadow:0 -2px 12px #0003;font:15px/1.45 Arial;text-align:left}
        .cookie-banner p{width:auto;margin:0 0 10px;font:inherit}
        .cookie-actions{display:flex;gap:8px;flex-wrap:wrap}
        .cookie-actions button{padding:9px 13px;font:inherit;border:0;border-radius:5px;background:#333;color:#fff;cursor:pointer}
        .cookie-actions button:first-child{background:#eee;color:#222}
        .consent-checkbox{width:auto;padding:0;vertical-align:middle}
        .privacy-content{max-width:900px;margin:60px auto 80px;padding:24px;text-align:left;background:#ffffffd9;border-radius:12px}
        .privacy-content h1{width:auto;font-size:clamp(28px,5vh,48px)}
        .privacy-content p{width:auto;font-size:17px}
        .privacy-warning{padding:12px;background:#fff3cd;border-left:4px solid #b58100}
        @media(max-width:600px){.language-control{top:8px;right:8px}.privacy-content{margin:55px 10px 70px;padding:16px}}
    `;
    document.head.appendChild(style);

    function translateNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
            if (node.__sourceText === undefined) node.__sourceText = node.nodeValue;
            const source = node.__sourceText.trim();
            if (source && words[source]) {
                const leading = node.__sourceText.match(/^\s*/)[0];
                const trailing = node.__sourceText.match(/\s*$/)[0];
                node.nodeValue = leading + t(source) + trailing;
            }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            ["placeholder", "title", "aria-label", "alt"].forEach(attribute => {
                if (!node.hasAttribute(attribute)) return;
                const originalKey = `__source_${attribute}`;
                if (node[originalKey] === undefined) node[originalKey] = node.getAttribute(attribute);
                if (words[node[originalKey]]) node.setAttribute(attribute, t(node[originalKey]));
            });
            node.childNodes.forEach(translateNode);
        }
    }

    function renderPolicy() {
        const content = document.getElementById("privacyContent");
        if (!content) return;
        const info = policy[getLanguage()];
        content.innerHTML = `<h1>${info.title}</h1><p>${info.intro}</p><p>${info.controller}</p><h2>${t("Jedlá")}</h2><p>${info.data}</p><p>${info.purpose}</p><p>${info.retention}</p><p>${info.rights}</p><p>${info.cookies}</p><p class="privacy-warning">${info.warning}</p>`;
    }

    function createControls() {
        const select = document.createElement("select");
        select.className = "language-control";
        select.setAttribute("aria-label", "🌐 Language");
        select.innerHTML = `<option value="" disabled>🌐</option>` + languages.map(lang => `<option value="${lang}">${languageNames[lang]}</option>`).join("");
        select.value = getLanguage();
        select.addEventListener("change", () => {
            localStorage.setItem("canteenLanguage", select.value);
            document.documentElement.lang = select.value;
            translateNode(document.body);
            updateFooterLanguage();
            renderPolicy();
            window.dispatchEvent(new Event("canteenlanguagechange"));
            if (document.getElementById("cookieBanner")) showCookieBanner(true);
        });
        document.body.appendChild(select);

        const footer = document.createElement("div");
        footer.className = "privacy-footer";
        footer.innerHTML = `<a id="privacyLink" href="${location.pathname.includes("/game/") ? "../privacy.html" : "privacy.html"}">${t("Zásady ochrany osobných údajov")}</a> · <a href="#" id="cookieSettings">${t("Nastavenia cookies")}</a><br><span id="standardsNote">${t("Táto hra a jej obsah vychádzajú zo slovenských štandardov školského stravovania; preklady nemenia použité pravidlá.")}</span>`;
        document.body.appendChild(footer);
        document.getElementById("cookieSettings").addEventListener("click", event => {
            event.preventDefault();
            showCookieBanner(true);
        });
        updateFooterLanguage();
        showCookieBanner();
    }

    function updateFooterLanguage() {
        const privacyLink = document.getElementById("privacyLink");
        const settingsLink = document.getElementById("cookieSettings");
        const standardsNote = document.getElementById("standardsNote");
        if (privacyLink) privacyLink.textContent = t("Zásady ochrany osobných údajov");
        if (settingsLink) settingsLink.textContent = t("Nastavenia cookies");
        if (standardsNote) standardsNote.textContent = t("Táto hra a jej obsah vychádzajú zo slovenských štandardov školského stravovania; preklady nemenia použité pravidlá.");
    }

    function showCookieBanner(force = false) {
        const existing = document.getElementById("cookieBanner");
        if (existing) existing.remove();
        if (!force && localStorage.getItem("canteenCookieChoice")) return;
        const lang = getLanguage();
        const copy = {
            sk: ["Táto stránka nepoužíva reklamné ani analytické cookies. Nevyhnutné úložisko pre jazyk a priebeh hry zostáva vo vašom prehliadači.", "Len nevyhnutné", "Povoliť všetko", "Viac informácií"],
            en: ["This site does not use advertising or analytics cookies. Essential storage for language and game progress stays in your browser.", "Only necessary", "Allow all", "More information"],
            de: ["Diese Website verwendet keine Werbe- oder Analyse-Cookies. Notwendiger Speicher für Sprache und Spielstand bleibt in Ihrem Browser.", "Nur notwendige", "Alle erlauben", "Weitere Informationen"],
            es: ["Este sitio no utiliza cookies publicitarias ni analíticas. El almacenamiento necesario para el idioma y el progreso permanece en tu navegador.", "Solo necesarias", "Aceptar todas", "Más información"],
            it: ["Questo sito non utilizza cookie pubblicitari o di analisi. La memoria necessaria per lingua e progressi resta nel browser.", "Solo necessarie", "Accetta tutte", "Maggiori informazioni"],
            fr: ["Ce site n'utilise pas de cookies publicitaires ou analytiques. Le stockage nécessaire à la langue et à la progression reste dans votre navigateur.", "Nécessaires uniquement", "Tout accepter", "En savoir plus"]
        }[lang];
        const banner = document.createElement("section");
        banner.id = "cookieBanner";
        banner.className = "cookie-banner";
        banner.setAttribute("aria-label", "Cookie consent");
        banner.innerHTML = `<p>${copy[0]}</p><div class="cookie-actions"><button type="button" id="necessaryCookies">${copy[1]}</button><button type="button" id="allCookies">${copy[2]}</button><a href="${location.pathname.includes("/game/") ? "../privacy.html" : "privacy.html"}">${copy[3]}</a></div>`;
        document.body.appendChild(banner);
        document.getElementById("necessaryCookies").addEventListener("click", () => {
            localStorage.setItem("canteenCookieChoice", "necessary");
            banner.remove();
        });
        document.getElementById("allCookies").addEventListener("click", () => {
            localStorage.setItem("canteenCookieChoice", "all");
            banner.remove();
        });
    }

    let sourceTitle = "";
    document.addEventListener("DOMContentLoaded", () => {
        document.documentElement.lang = getLanguage();
        sourceTitle = document.title;
        document.title = t(sourceTitle);
        translateNode(document.body);
        renderPolicy();
        createControls();
        document.querySelector(".language-control").addEventListener("change", () => { document.title = t(sourceTitle); });
        new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(translateNode))).observe(document.body, { childList: true, subtree: true });
    });
})();
