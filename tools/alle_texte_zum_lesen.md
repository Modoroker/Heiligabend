# Alle Texte der PWA „365 Gründe, warum ich dich liebe ❤️“ zum Gegenlesen

> **Zweck dieser Datei:**
> Diese Datei enthält lückenlos jeden einzelnen Text, den Nina in der App je sehen oder hören kann – von den Meta-Tags über sämtliche UI-Schaltflächen, Tooltips, Dialoge und Bonus-Briefe bis hin zu allen 365 Tages-Botschaften (aufgeteilt in 4 handliche 90-Tage-Abschnitte zum gemütlichen Probelesen).

---

## Inhaltsverzeichnis
1. [Meta-Tags, Open Graph & PWA-Manifest](#1-meta-tags-open-graph--pwa-manifest)
2. [Sperrbildschirm & Countdown-Ansicht](#2-sperrbildschirm--countdown-ansicht)
3. [Header & Navigation](#3-header--navigation)
4. [Tägliches Liebespost-Ritual (Tageskarte)](#4-tägliches-liebespost-ritual-tageskarte)
5. [Kalender & Monatsansicht](#5-kalender--monatsansicht)
6. [Benachrichtigungs-Banner](#6-benachrichtigungs-banner)
7. [Geheimcode-PIN-Dialog (Admin / Easter Eggs)](#7-geheimcode-pin-dialog-admin--easter-eggs)
8. [Die 7 Bonus-Briefe & Meilensteine](#8-die-7-bonus-briefe--meilensteine)
9. [Herzen fangen Minispiel (Alle Texte & Toasts)](#9-herzen-fangen-minispiel-alle-texte--toasts)
10. [Die 365 Liebesbotschaften](#10-die-365-liebesbotschaften)
    - [Teil 1: Tag 1 bis Tag 90 (24.12.2026 – 23.03.2027)](#teil-1-tag-1-bis-tag-90-24122026--23032027)
    - [Teil 2: Tag 91 bis Tag 180 (24.03.2027 – 21.06.2027)](#teil-2-tag-91-bis-tag-180-24032027--21062027)
    - [Teil 3: Tag 181 bis Tag 270 (22.06.2027 – 19.09.2027)](#teil-3-tag-181-bis-tag-270-22062027--19092027)
    - [Teil 4: Tag 271 bis Tag 365 (20.09.2027 – 23.12.2027)](#teil-4-tag-271-bis-tag-365-20092027--23122027)

---

## 1. Meta-Tags, Open Graph & PWA-Manifest

| Element / Eigenschaft | Textinhalt | Zweck / Sichtbarkeit |
| :--- | :--- | :--- |
| **HTML-Sprache** | `<html lang="de">` | Silbentrennung & Screenreader Deutsch |
| **Seitentitel** | `365 Gründe, warum ich dich liebe ❤️` | Browser-Tab & Lesezeichen |
| **App-Kurzname (Manifest)** | `365 Gründe` (10 Zeichen) | Text unter dem PWA-Icon auf dem Handy |
| **App-Vollname (Manifest)** | `365 Gründe, warum ich dich liebe ❤️` | Installations-Dialog |
| **App-Beschreibung** | `365 Tage, 365 ehrliche Gründe, warum ich dich liebe, Nina.` | PWA-Manifest & Browser-Stores |
| **WhatsApp Vorschau-Titel** | `365 Gründe, warum ich dich liebe ❤️` | WhatsApp / Social Media Link-Vorschau |
| **WhatsApp Vorschau-Text** | `365 persönliche Liebesbotschaften für Nina – jeden Tag ein neuer Grund.` | Link-Beschreibung beim Teilen |

---

## 2. Sperrbildschirm & Countdown-Ansicht

*Dieser Bildschirm erscheint vor der Bescherung am 24.12.2026 sowie nachts vor der Freischaltung zukünftiger Tage.*

- **Überschrift (Heiligabend):** `Heiligabend – noch versiegelt`
- **Überschrift (reguläre Tage):** `Tag {id} – noch versiegelt`
- **Hinweistext (Heiligabend):** `Noch etwas Geduld bis zur Bescherung! Die erste Botschaft öffnet sich um 19:00 Uhr.`
- **Hinweistext (reguläre Tage):** `Noch ein bisschen Geduld – diese Botschaft öffnet sich am {Datum} um 00:00 Uhr.`
- **Countdown-Labels (Singular/Plural):**
  - `1 Tag` vs. `{n} Tage`
  - `1 Stunde` vs. `{n} Stunden`
  - `1 Minute` vs. `{n} Minuten`
  - `1 Sekunde` vs. `{n} Sekunden`
- **Aria-Label des Herzschlosses:** `Tag {id} noch versiegelt`

---

## 3. Header & Navigation

- **Logo-Button (Aria-Label):** `365 Gründe, warum ich dich liebe`
- **Logo-Tooltip:** `365 Gründe, warum ich dich liebe ❤️`
- **Sichtbarer Header-Titel:** `365 Gründe, warum ich dich liebe`
- **Herzen fangen Minispiel-Button (Aria-Label):** `Minispiel „Herzen fangen“ öffnen` (Tooltip: `Herzen fangen spielen 🎮`)
- **Besondere Briefe Geschenkbox-Button (Aria-Label):** `Besondere Briefe öffnen` (Tooltip: `Besondere Briefe öffnen 🎁`)
- **Fortschritts-Badge:** `{opened} / 365` (Aria-Label: `Fortschritt: {opened} von 365 Gründen entdeckt`)
- **Admin-Badge (nur bei aktivem Override):** `Admin` (Aria-Label & Tooltip: `Admin-Freigabe zurücksetzen`)
- **Tabs:** `Tagesbotschaft` (#tab-daily) & `Kalender & Übersicht` (#tab-calendar)

---

## 4. Tägliches Liebespost-Ritual (Tageskarte)

- **Briefumschlag Aria-Label:** `Tagesbotschaft {id} öffnen`
- **Briefumschlag Siegel-Beschriftung:** `N & D` (Königliches Lacksiegel)
- **Tageskarte Kopfzeile:** `Tag {id} von 365`
- **Tageskarte Herz-Button:** `Zu Favoriten hinzufügen` bzw. `Aus Favoriten entfernen`
- **Tageskarte Kopieren-Button:** `Liebesbotschaft kopieren` (Tooltip bei Klick: `Kopiert! ❤️`)
- **Tageskarte Zauber-Effekt:** 12 deterministische Konfetti- & Zaubereffekte je nach Tag

---

## 5. Kalender & Monatsansicht

- **Meilenstein-Karte:**
  - `{opened} Grund entdeckt` / `{opened} Gründe entdeckt`
  - `{opened} Grund gelesen` / `{opened} Gründe gelesen`
  - `Nächstes Ziel: {ziel} 🏆`
- **Filter-Tabs:**
  - `Alle (365)`
  - `Freigeschaltet`
  - `Favoriten ({anzahl})`
- **Zähler-Anzeige:** `{anzahl} von 365 angezeigt`
- **Monats-Filterleiste:** `Alle Monate`, `Dezember '26`, `Januar '27`, `Februar '27`, ..., `Dezember '27`
- **Kachel-Status Labels:**
  - `Gelesen` (grün, mit Häkchen)
  - `Frei!` (golden, mit Glitzern)
  - `Tag {id}` (gesperrt mit Schlosssymbol)
- **Feiertags-Badges auf Kacheln:**
  - 🎂 Geburtstag (02.02.)
  - 💖 Valentinstag (14.02.)
  - 💍 Hochzeitstag (05.07.)
  - 🎄 Weihnachten (24.12.)
  - 🎆 Silvester (31.12.)
  - ✨ Neujahr (01.01.)
- **Leerer Filter-Zustand:** `Für diese Auswahl gibt es gerade keine Botschaften.`

---

## 6. Benachrichtigungs-Banner

- **Region-Aria:** `Erinnerung an deine tägliche Liebespost`
- **Text:** `Tägliche Liebespost 💌`
- **Aktivieren-Button:** `Aktivieren`
- **Schließen-Button (Aria-Label):** `Banner schließen`

---

## 7. Geheimcode-PIN-Dialog (Admin / Easter Eggs)

- **Titel:** `Geheimcode`
- **Untertitel:** `Bitte gib den Geheimcode ein.`
- **Input-Placeholder:** `Geheimcode eingeben` (Aria-Label: `Geheimcode`)
- **Fehlermeldung:** `Der Code stimmt leider nicht. Versuch es bitte noch einmal.`
- **Erfolgsmeldung:** `Erfolgreich freigeschaltet! ✨`
- **Schließen-Button (Aria-Label):** `Schließen`

---

## 8. Die 7 Bonus-Briefe & Meilensteine

### Bonus-Brief 1: 🌟 10 Gründe entdeckt
- **Freischalt-Bedingung:** Freigeschaltet bei 10 entdeckten Gründen
- **ID / Trigger:** `streak_10` (`streak`: `10`)

> „Die ersten 10 Gründe sind geöffnet! Schön, dass du hier reinschaust – und glaub mir, das Beste kommt erst noch. Danke, dass du jeden Tag mit mir gehst, mein Hase. ❤️“

### Bonus-Brief 2: 🎂 Deine Geburtstagspost
- **Freischalt-Bedingung:** Freigeschaltet am 2. Februar
- **ID / Trigger:** `birthday_nina` (`date`: `02-02`)

> „Alles Liebe zum Geburtstag, mein Hase! ❤️ Heute dreht sich alles um dich – kein Alltag, kein Stress, nur ein richtig schöner Tag. Ich bin froh, dass wir jedes Jahr zusammen älter werden und über denselben Quatsch lachen können. Auf dich! ❤️“

### Bonus-Brief 3: 💖 Deine Valentinstagspost
- **Freischalt-Bedingung:** Freigeschaltet am 14. Februar
- **ID / Trigger:** `valentine` (`date`: `02-14`)

> „Alles Liebe zum Valentinstag, mein Schatz! 💖 Kein großes Kitsch-Gedicht, sondern einfach Klartext: Ich bin froh, dass ich meinen Alltag genau mit dir teile – auch an den Tagen, an denen keine Herzen im Schaufenster hängen. ❤️“

### Bonus-Brief 4: 🔥 50 Gründe entdeckt
- **Freischalt-Bedingung:** Freigeschaltet bei 50 entdeckten Gründen
- **ID / Trigger:** `streak_50` (`streak`: `50`)

> „Schon 50 Gründe gelesen! Danke, dass du jeden Tag kurz reinschaust – und vor allem für all die Kleinigkeiten, die du für uns beide machst, ohne dass es jemand mitkriegt.“

### Bonus-Brief 5: 💍 Unser Hochzeitstag
- **Freischalt-Bedingung:** Freigeschaltet am 5. Juli
- **ID / Trigger:** `anniversary` (`date`: `07-05`)

> „Alles Liebe zum Hochzeitstag, mein Hase! 💍 Wenn ich zurückschaue, was wir seit unserem großen Tag schon alles zusammen erlebt und gemeistert haben – und wie viel wir dabei gelacht haben –, dann bin ich einfach stolz auf uns. Ich würde dich jeden Tag wieder heiraten. ❤️“

### Bonus-Brief 6: 🏆 100 Gründe, dich zu lieben
- **Freischalt-Bedingung:** Freigeschaltet bei 100 entdeckten Gründen
- **ID / Trigger:** `streak_100` (`streak`: `100`)

> „Dreistellig! 100 Gründe hast du schon offen – und mir würden sofort noch hundert weitere einfallen. Schön, dass es uns beide gibt.“

### Bonus-Brief 7: 👑 Alle 365 Gründe entdeckt
- **Freischalt-Bedingung:** Freigeschaltet bei allen 365 Gründen
- **ID / Trigger:** `streak_365` (`streak`: `365`)

> „365 von 365 – ein ganzes Jahr hast du dich durch diese App geklickt. 👑 Und das Beste: Morgen ist damit nicht Schluss, sondern es geht einfach weiter mit uns. Ich liebe dich, mein Hase. ❤️“

---

## 9. Herzen fangen Minispiel (Alle Texte & Toasts)

- **Spieltitel:** `Herzen fangen`
- **Spielanleitung / Hinweis:** `Fange bunte Herzen & meide gebrochene! 🎀`
- **HUD-Labels:** `Punkte` & `Rekord`
- **Steuerung:** Korb mit Finger (Touch) oder Pfeiltasten links/rechts steuern.
- **Pausieren-Button (Aria-Label):** `Spiel pausieren` / `Spiel fortsetzen`
- **Ton-Button (Aria-Label):** `Ton stummschalten` / `Ton einschalten`
- **Schließen-Button (Aria-Label):** `Spiel schließen`
- **Combo- & Power-Up-Toasts:**
  - `🔥 2er-Kombo!`
  - `⚡ 3× Herzensrausch! 🌟`
  - `🔥 Herzensrausch verlängert!`
  - `🧲 Magnet aktiviert!`
  - `❄️ Zeitlupe aktiviert!`
- **Highscore-Toast:** `✨ Neuer persönlicher Rekord! 👑`
- **Game-Over-Bildschirm:**
  - Überschrift: `Spiel beendet`
  - Erreichte Punkte & Bester Rekord
  - Button: `Noch einmal spielen`

---

## 10. Die 365 Liebesbotschaften

### Teil 1: Tag 1 bis Tag 90 (24.12.2026 – 23.03.2027)

| Tag | Datum | Liebesbotschaft für Nina |
| :---: | :--- | :--- |
| **Tag 1** | 2026-12-24 | Frohe Weihnachten, mein Hase. Das hier ist kein normales Geschenk: Ab heute bekommst du 365 Tage lang jeden Tag einen Grund, warum ich dich liebe. Und ehrlich? 365 reichen dafür nicht mal ansatzweise. |
| **Tag 2** | 2026-12-25 | Erster Weihnachtstag mit dir, und ich weiß jetzt schon: Egal, was gestern unterm Baum lag – das Beste an Weihnachten sitzt gerade neben mir. |
| **Tag 3** | 2026-12-26 | Mit dir kann ich stundenlang ohne Ziel im Auto fahren, und es ist trotzdem die allerbeste Zeit meines Lebens. |
| **Tag 4** | 2026-12-27 | Ich freue mich auf jedes einzelne Abenteuer, jede Reise und jeden ruhigen Sonntagabend an deiner Seite. |
| **Tag 5** | 2026-12-28 | Du gibst mir immer das Gefühl, genau richtig zu sein – genauso wie ich bin. |
| **Tag 6** | 2026-12-29 | Wenn du dich abends im Bett ganz nah an mich kuschelst, ist die Welt für mich vollkommen in Ordnung. |
| **Tag 7** | 2026-12-30 | Ich liebe diese Tage zwischen den Jahren, an denen eigentlich gar nichts ansteht und ich trotzdem denke: Genau so will ich meine Zeit verbringen. Einfach nur mit dir. |
| **Tag 8** | 2026-12-31 | Das alte Jahr in deinen Armen zu beenden und das neue mit dir zu beginnen, ist mein schönster Wunsch. |
| **Tag 9** | 2027-01-01 | Neues Jahr, und ehrlich gesagt brauche ich keine guten Vorsätze. Hauptsache, es geht genau so weiter wie mit dir – dann passt alles. |
| **Tag 10** | 2027-01-02 | Selbst ganz gemütlich in Jogginghose auf der Couch bist du für mich die schönste Frau der Welt. |
| **Tag 11** | 2027-01-03 | Ein einziger Blick von dir reicht aus, und der anstrengendste Tag ist sofort vergessen. |
| **Tag 12** | 2027-01-04 | Du glaubst immer an mich – selbst in den Momenten, in denen ich selbst an mir zweifle. |
| **Tag 13** | 2027-01-05 | Du machst aus mir keinen anderen Menschen, sondern halt einen entspannteren. Und das gefällt mir deutlich besser. |
| **Tag 14** | 2027-01-06 | Bei dir muss ich nie überlegen, wie ich gerade wirken sollte. Ich darf einfach Dennis sein – mit meinen verrückten Einfällen, meinen Launen und allem, was dazugehört. Danke, dass du genau diesen Menschen liebst. |
| **Tag 15** | 2027-01-07 | Wenn du einfach neben mir sitzt und gar nichts Spektakuläres passiert, bin ich genau da, wo ich sein will. |
| **Tag 16** | 2027-01-08 | Jedes Mal, wenn du den Raum betrittst, spüre ich noch genau dieselben Schmetterlinge im Bauch wie am ersten Tag. |
| **Tag 17** | 2027-01-09 | Decke drüber, eine Cola light und „Hubert und Staller“ im Hintergrund – du neben mir auf der Couch, mehr brauch ich nicht. Das sind die entspanntesten Stunden der Woche. |
| **Tag 18** | 2027-01-10 | An deinem Blick sehe ich meistens schon, ob du gerade Blödsinn im Kopf hast oder wirklich ernst guckst. |
| **Tag 19** | 2027-01-11 | Du kannst dich so ehrlich und wunderschön über die kleinen Dinge im Leben freuen. |
| **Tag 20** | 2027-01-12 | Wenn jemand aus unserem Umfeld Hilfe braucht, überlegst du keine zwei Sekunden. Du bist da – und genau das mag ich so an dir. |
| **Tag 21** | 2027-01-13 | Selbst nach einem miesen Tag reicht es, dich kurz zu sehen – und die ganze Anspannung ist weg, mein Hase. |
| **Tag 22** | 2027-01-14 | Ich bin unendlich stolz darauf, an deiner Seite durchs Leben zu gehen und dich meine Frau nennen zu dürfen. |
| **Tag 23** | 2027-01-15 | Mit dir an meiner Seite startet einfach jeder Morgen doppelt so schön. |
| **Tag 24** | 2027-01-16 | Ob wir irgendwo unterwegs sind oder daheim hocken: Solange du dabei bist, passt es für mich. |
| **Tag 25** | 2027-01-17 | Ich liebe es, wie viele schöne Ideen du immer hast und wie besonders jeder Moment mit dir wird. |
| **Tag 26** | 2027-01-18 | Du verstehst mich oft schon ohne Worte – ein kleiner Blick reicht völlig aus. |
| **Tag 27** | 2027-01-19 | Es bedeutet mir so viel, dass ich dir von jeder neuen Idee erzählen kann, selbst wenn ich noch keinen Plan habe, ob sie überhaupt klappt. Du hörst zu, denkst mit und lässt mich einfach mal spinnen. |
| **Tag 28** | 2027-01-20 | Ich liebe es, wie wir über dieselben doofen Insider-Witze lachen können. |
| **Tag 29** | 2027-01-21 | Mein Hase, egal, wie voll der Kopf nach einem langen Tag ist – sobald ich dich sehe, ist plötzlich wieder alles leicht. |
| **Tag 30** | 2027-01-22 | Mit keinem Menschen auf der Welt verfliegt die Zeit so schnell wie mit dir. |
| **Tag 31** | 2027-01-23 | Manchmal kommst du einfach kurz vorbei, streichst mir über den Arm oder gibst mir einen Kuss auf die Stirn – und sofort fällt der ganze Tag von mir ab. Das kannst nur du. |
| **Tag 32** | 2027-01-24 | Wenn du top drauf bist und plötzlich aus dem Nichts irgendeinen Spruch raushaust, muss ich sofort mitgrinsen. |
| **Tag 33** | 2027-01-25 | Du bist nicht nur meine Ehefrau, sondern auch meine allerbeste Freundin. |
| **Tag 34** | 2027-01-26 | Ich freue mich schon jetzt darauf, gemeinsam mit dir alt und schrumpelig zu werden. |
| **Tag 35** | 2027-01-27 | Danke für dein tiefes Vertrauen, dein Verständnis und deine unendliche Geduld. |
| **Tag 36** | 2027-01-28 | Ich liebe es, abends neben dir einzuschlafen und morgens dein Gesicht als Erstes zu sehen. |
| **Tag 37** | 2027-01-29 | Du lässt die Leute um dich herum nie hängen, wenn es drauf ankommt. Das fällt mir oft auf. |
| **Tag 38** | 2027-01-30 | Mit dir wird selbst das Einkaufen im Supermarkt zu einem kleinen gemeinsamen Erlebnis. |
| **Tag 39** | 2027-01-31 | Manchmal reicht es schon, mich kurz bei dir einzuhaken oder dich festzuhalten – und der ganze Tag ist nur noch halb so wild. |
| **Tag 40** | 2027-02-01 | Ich liebe deinen Humor und wie du selbst schwierige Momente mit einem Lächeln leichter machst. |
| **Tag 41** | 2027-02-02 | Alles Liebe zum Geburtstag, mein Schatz – heute feiern wir den wunderbarsten Menschen in meinem Leben, und ich bin unendlich dankbar für jedes Jahr an deiner Seite. |
| **Tag 42** | 2027-02-03 | Einen Tag nach deinem Geburtstag bin ich immer noch froh, dass es ausgerechnet uns zwei erwischt hat. |
| **Tag 43** | 2027-02-04 | Mit dir an meiner Seite freue ich mich auf jede einzelne Jahreszeit, weil wir alles zusammen erleben. |
| **Tag 44** | 2027-02-05 | Du hast meine Welt verändert und mit so viel Liebe und Lachen erfüllt. |
| **Tag 45** | 2027-02-06 | Danke, dass du das Ganze hier mit mir durchziehst – auch an den Tagen, an denen ich mal anstrengend bin. |
| **Tag 46** | 2027-02-07 | Ich liebe die ruhigen Sonntage mit dir im Bett, ohne Uhrzeit und ohne Hektik. |
| **Tag 47** | 2027-02-08 | Dir kann ich auch die Gedanken erzählen, die ich sonst eher für mich behalte. Bei dir muss ich nichts erklären, nichts schönreden und nichts verstecken. |
| **Tag 48** | 2027-02-09 | Mit dir möchte ich noch tausend neue Orte entdecken und Erinnerungen fürs Leben sammeln. |
| **Tag 49** | 2027-02-10 | Ich habe früher nie verstanden, was Leute mit „angekommen sein“ meinen. Seit dir weiß ich es: Es ist kein Ort. Es ist, wenn du die Tür aufmachst und sagst: „Da bist du ja.“ |
| **Tag 50** | 2027-02-11 | Mir gefällt, dass du mir immer die Wahrheit sagst – auch dann, wenn ich sie im ersten Moment gar nicht hören will. |
| **Tag 51** | 2027-02-12 | Ich liebe deine kleinen Gesten im Alltag, die mir zeigen, wie sehr du mich liebst. |
| **Tag 52** | 2027-02-13 | Vor den nächsten Jahren hab ich echt keine Angst, weil ich weiß, mit wem ich sie erlebe, mein Hase. |
| **Tag 53** | 2027-02-14 | Alles Liebe zum Valentinstag, meine große Liebe – eigentlich bräuchte es diesen Tag gar nicht, weil ich dir am liebsten jeden Tag zeigen will, wie viel du mir bedeutest. |
| **Tag 54** | 2027-02-15 | In deiner Nähe kann ich endlich mal abschalten, statt schon zehn Sachen im Kopf weiterzuplanen. |
| **Tag 55** | 2027-02-16 | Danke für deine Unterstützung bei all meinen Ideen und Träumen. |
| **Tag 56** | 2027-02-17 | Ich liebe unser gemeinsames Lachen, wenn etwas völlig schiefgeht. |
| **Tag 57** | 2027-02-18 | Mit dir zusammen ist selbst ein verregneter Feierabend auf der Couch einfach die schönste Zeit der Welt. |
| **Tag 58** | 2027-02-19 | Ich finde es so schön, wenn aus einem ganz normalen Gespräch plötzlich eine ganze Stunde wird, weil wir von einem Thema zum nächsten springen. Mit dir wird mir selbst die Zeit zu kurz. |
| **Tag 59** | 2027-02-20 | Ehrlich gesagt denk ich gar nicht oft genug laut drüber nach, wie gut wir zwei eigentlich zusammen funktionieren. |
| **Tag 60** | 2027-02-21 | Wenn bei mir mal wieder tausend Tabs im Kopf offen sind, bist du die Einzige, die nicht noch einen aufmacht, sondern ruhig sagt: „Komm, eins nach dem anderen.“ Und dann geht’s wieder. |
| **Tag 61** | 2027-02-22 | Dein Lächeln am Morgen ist der schönste Start in jeden neuen Tag. |
| **Tag 62** | 2027-02-23 | Ich liebe es, wenn du mich fragst, ob ich schon gegessen habe – das zeigt mir, wie sehr du dich um mich sorgst. |
| **Tag 63** | 2027-02-24 | Bei dir muss ich nichts leisten und nicht ständig gut drauf sein. Ich darf auch mal müde, albern oder komplett still sein – und fühle mich trotzdem genauso geliebt. |
| **Tag 64** | 2027-02-25 | Seit wir zusammen sind, nehme ich manche Dinge nicht mehr ganz so verbissen – du tust mir da echt gut. |
| **Tag 65** | 2027-02-26 | Du bringst mich zum Lachen, selbst wenn ich eigentlich gar nicht lachen will. |
| **Tag 66** | 2027-02-27 | Selbst wenn es mal ungemütlich wird, kippst du nicht gleich um, sondern bleibst ruhig und ziehst dein Ding durch. Respekt davor, mein Hase. |
| **Tag 67** | 2027-02-28 | Abends die Tür hinter uns zuzumachen, den ganzen Tag draußen zu lassen und nichts mehr zu müssen – genau das mag ich an uns. |
| **Tag 68** | 2027-03-01 | Bei dir muss ich weder den Starken spielen noch irgendwas schönreden. Was auf den Tisch muss, kommt auf den Tisch. |
| **Tag 69** | 2027-03-02 | Dein Duft ist für mich wie ein Gefühl von Zuhause, egal, wo ich gerade bin. |
| **Tag 70** | 2027-03-03 | Wenn andere abwinken, weil es unbequem wird, bleibst du dran und hörst trotzdem noch zu. |
| **Tag 71** | 2027-03-04 | Ein kurzer Kuss von dir zwischendurch, ganz ohne Anlass – und mein Tag läuft sofort runder. |
| **Tag 72** | 2027-03-05 | Morgens aufzuwachen und zu wissen, dass du da bist, macht jeden einzelnen Tag lebenswert. |
| **Tag 73** | 2027-03-06 | Wenn du mir abends von deinem Tag erzählst, könnte ich dir stundenlang zuhören. |
| **Tag 74** | 2027-03-07 | Danke, dass du auch dann noch geduldig bleibst, wenn ich mal wieder zu ungeduldig bin. Das kann längst nicht jeder. |
| **Tag 75** | 2027-03-08 | Jeder Tag mit dir ist ein Geschenk, und ich freue mich auf jedes neue gemeinsame Abenteuer mit dir. |
| **Tag 76** | 2027-03-09 | Am Anfang war es Verknalltheit – heute ist es mir noch viel lieber, weil ich dich wirklich kenne. |
| **Tag 77** | 2027-03-10 | Dieses kleine, verträumte Lächeln auf deinem Gesicht, wenn du ganz in Gedanken bist, ist einfach zum Verlieben. |
| **Tag 78** | 2027-03-11 | Deine Hände in meinen zu halten ist das einfachste und schönste Glück der Welt. |
| **Tag 79** | 2027-03-12 | Ich schmunzle jedes Mal heimlich, wenn du Herd, Haustür oder Tasche zum dritten Mal kontrollierst – genau diese süße Macke gehört für mich einfach zu dir, mein Hase. |
| **Tag 80** | 2027-03-13 | Wenn es irgendwo hakt, bleibst du erstaunlich gelassen und findest ziemlich schnell eine praktische Lösung. Das feiere ich an dir. |
| **Tag 81** | 2027-03-14 | Ich mag unsere kleinen Eigenheiten als Paar – Dinge, die für andere völlig unspektakulär sind, bei denen wir beide aber sofort wissen, was gemeint ist. Das ist unsere eigene kleine Welt. |
| **Tag 82** | 2027-03-15 | Neben dir einzuschlafen und morgens neben dir aufzuwachen, ist mein liebstes Ritual. |
| **Tag 83** | 2027-03-16 | Deine Neugier auf die Welt und wie du dich für Neues begeistern kannst, steckt mich immer wieder an. |
| **Tag 84** | 2027-03-17 | Dir ist es nie egal, wie es anderen geht – und trotzdem übertreibst du es nicht mit großen Reden. |
| **Tag 85** | 2027-03-18 | Mit dir kann ich über alles reden – auch über die Dinge, die sonst niemand wissen darf. |
| **Tag 86** | 2027-03-19 | Du bist mein Lieblingsmensch – und das wird sich niemals, niemals ändern. |
| **Tag 87** | 2027-03-20 | Wenn du herzhaft lachst, geht mir das Herz auf – dein Lachen macht alles um dich herum leichter. |
| **Tag 88** | 2027-03-21 | Dass du mir so vertraust, macht mich manchmal echt stolz. Und ich will mir genau das jeden Tag wieder verdienen. |
| **Tag 89** | 2027-03-22 | Es fühlt sich einfach gut an, wie selbstverständlich wir zusammengehören. Kein großes Aufheben, keine großen Sprüche – einfach wir zwei. |
| **Tag 90** | 2027-03-23 | Zusammen in der Küche stehen, Musik hören und quatschen – das sind die perfekten Momente. |

### Teil 2: Tag 91 bis Tag 180 (24.03.2027 – 21.06.2027)

| Tag | Datum | Liebesbotschaft für Nina |
| :---: | :--- | :--- |
| **Tag 91** | 2027-03-24 | Wenn du sagst, du stehst hinter mir, dann stimmt das auch. Egal, wer gerade anderer Meinung ist. |
| **Tag 92** | 2027-03-25 | Du hast mir beigebracht, dass Liebe nicht perfekt sein muss – nur echt. |
| **Tag 93** | 2027-03-26 | Wenn du mich plötzlich ganz fest in den Arm nimmst, einfach nur so, ist die Welt für einen Moment perfekt. |
| **Tag 94** | 2027-03-27 | Sobald du mich morgens anlächelst, geht für mich sofort die Sonne auf. |
| **Tag 95** | 2027-03-28 | Abends noch kurz raus an die frische Luft, nur wir zwei, ohne Uhr und ohne Plan – solche ruhigen Runden mag ich sehr. |
| **Tag 96** | 2027-03-29 | Du gehst erst mal davon aus, dass Leute es gut meinen, statt direkt schwarz zu sehen. Das tut im Alltag gut. |
| **Tag 97** | 2027-03-30 | Auch wenn wir uns mal komplett verfahren, wird mit dir nicht geflucht – kurz umdrehen, weiterfahren, fertig. |
| **Tag 98** | 2027-03-31 | Nur bei dir kann ich alle Masken fallen lassen und mich vollkommen sicher fühlen. |
| **Tag 99** | 2027-04-01 | Jeder Ausflug mit dir wird zu einer Erinnerung, die ich für immer im Herzen trage. |
| **Tag 100** | 2027-04-02 | Hundert Gründe stehen schon hier – und dabei sind es oft die kleinsten Alltagsmomente mit dir, die mich am glücklichsten machen. |
| **Tag 101** | 2027-04-03 | Wenn du meinen Namen sagst, klingt das vertrauter und schöner als bei jedem anderen Menschen. |
| **Tag 102** | 2027-04-04 | Manchmal brauche ich dich gar nicht zu fragen, was du gerade denkst – dein Blick verrät es mir eh schon vorher. |
| **Tag 103** | 2027-04-05 | Ich wünsche mir noch unzählige ganz normale Tage mit dir: irgendwo hinfahren, zusammen kochen, abends was schauen und zwischendurch über völligen Unsinn reden. |
| **Tag 104** | 2027-04-06 | Unsere ausgedehnten Spaziergänge, bei denen die Zeit stillzustehen scheint, genieße ich jede Sekunde. |
| **Tag 105** | 2027-04-07 | Wenn es mal richtig dicke kommt, wirst du weder laut noch panisch, sondern sortierst erst mal in Ruhe durch. Auf dich ist Verlass. |
| **Tag 106** | 2027-04-08 | Mit dir an meiner Seite weiß ich, dass echte Liebe nicht laut sein muss – sie steckt in jedem stillen Moment zwischen uns. |
| **Tag 107** | 2027-04-09 | Du triffst Entscheidungen nicht im Chaos, sondern denkst sie in Ruhe durch – und meistens hast du am Ende auch noch recht. |
| **Tag 108** | 2027-04-10 | Dass du so viel Verständnis für meine kleinen Macken hast, ist das größte Geschenk. |
| **Tag 109** | 2027-04-11 | Selbst nach all der Zeit werde ich kurz albern, wenn du mich bestimmt anguckst – und gleichzeitig hab ich nirgends mehr Ruhe. |
| **Tag 110** | 2027-04-12 | Du kannst dich über Sachen freuen, an denen andere achtlos vorbeigehen. Das steckt mich öfter an, als du denkst. |
| **Tag 111** | 2027-04-13 | Wie viel Energie und Lebensfreude du ausstrahlst, steckt mich jeden Tag an. |
| **Tag 112** | 2027-04-14 | Manchmal ist die beste Pause des Tages gar keine Pause allein, sondern fünf Minuten neben dir. |
| **Tag 113** | 2027-04-15 | Selbst wenn wir „Hubert und Staller“ schon halb mitsprechen können, schau ich es mit dir trotzdem gern noch mal, mein Hase. |
| **Tag 114** | 2027-04-16 | Du findest oft genau den einen Satz, den ich gerade hören musste – ohne lang drumrumzureden. |
| **Tag 115** | 2027-04-17 | Dass ich mein Leben mit dir teilen darf, übertrifft jeden Traum, den ich jemals hatte. |
| **Tag 116** | 2027-04-18 | Ein kleiner, liebevoller Blick von dir quer durch den Raum reicht aus, um mein Herz hüpfen zu lassen. |
| **Tag 117** | 2027-04-19 | In deiner Nähe fühlt sich selbst ein grauer Regentag warm und sonnig an. |
| **Tag 118** | 2027-04-20 | Wenn mal richtig Mist passiert, müssen wir das nicht allein durchstehen. Zu zweit kriegt man vieles eher geregelt. |
| **Tag 119** | 2027-04-21 | Mit wie viel Liebe du unser Zuhause einrichtest und gemütlich machst, schätze ich jeden Tag. |
| **Tag 120** | 2027-04-22 | Klug im Kopf, ehrlich im Ton und dazu noch du – genau mit dir will ich alt werden. |
| **Tag 121** | 2027-04-23 | Morgens dein verschlafenes „Morgen“, abends dein „Schlaf gut, mein Schatz“ – dazwischen kann der Tag sein, wie er will, Anfang und Ende stimmen einfach. |
| **Tag 122** | 2027-04-24 | Wenn dir jemand wichtig ist, merkst du dir selbst die kleinsten Sachen und fragst nach. Das nehmen nicht viele so ernst wie du. |
| **Tag 123** | 2027-04-25 | Deine Begeisterung für Dinge, die dir wichtig sind, steckt mich jedes Mal sofort an. |
| **Tag 124** | 2027-04-26 | Mein erster Gedanke beim Aufwachen gehört immer dir. |
| **Tag 125** | 2027-04-27 | Wenn ich dir was erzähle, guckst du nicht nebenbei aufs Handy, sondern bist wirklich bei der Sache. |
| **Tag 126** | 2027-04-28 | Du hast Ideen für Dinge, auf die ich im Leben nicht gekommen wäre – und am Ende sieht es fast immer besser aus. |
| **Tag 127** | 2027-04-29 | Mit dir kann man spontan Quatsch machen und abends trotzdem wieder zufrieden daheim landen. |
| **Tag 128** | 2027-04-30 | Du hörst Leuten wirklich zu, statt nur auf deine eigene Antwort zu warten. Genau deshalb reden alle so gern mit dir. |
| **Tag 129** | 2027-05-01 | Selbst wenn ich gerade alles schwarzsehe, findest du noch irgendeinen Grund, warum es schon halb so schlimm ist. |
| **Tag 130** | 2027-05-02 | Du bringst mich selbst an den schwersten Tagen zum Lachen und machst alles wieder gut. |
| **Tag 131** | 2027-05-03 | Manchmal brauchst du gar keine Worte – du spürst einfach genau, wann ich eine feste Umarmung brauche. |
| **Tag 132** | 2027-05-04 | Selbst wenn wir uns mal in die Haare kriegen, reden wir es ruhig aus, statt ewig beleidigt zu sein. Das macht uns so stark. |
| **Tag 133** | 2027-05-05 | Mein liebster Platz ist kein Urlaubsort und kein Restaurant. Es ist einfach direkt neben dir – egal ob im Auto, daheim oder auf irgendeiner Bank, auf der wir eigentlich nur kurz Pause machen wollten. |
| **Tag 134** | 2027-05-06 | Dass du dich über kleine, liebevolle Gesten so ehrlich freuen kannst, berührt mich jedes Mal. |
| **Tag 135** | 2027-05-07 | Du gibst gerne ab und denkst selten nur an dich selbst – selbst bei Kleinigkeiten, die andere gar nicht merken würden. |
| **Tag 136** | 2027-05-08 | Wenn ich noch mal von vorn wählen müsste, würde ich keinen Umweg auslassen, der bei dir endet. |
| **Tag 137** | 2027-05-09 | Selbst wenn wir einfach nur nebeneinander sitzen und schweigen, fühlen wir uns vollkommen nah. |
| **Tag 138** | 2027-05-10 | Du probierst Sachen aus, bei denen ich erst mal zögere – und ziehst mich damit oft genau richtig mit. |
| **Tag 139** | 2027-05-11 | Zu wissen, dass ein neuer Tag mit dir vor mir liegt, ist der schönste Wecker der Welt. |
| **Tag 140** | 2027-05-12 | Egal ob Metelen, Berlin oder irgendwo dazwischen – mit dir fühlt sich selbst der größte Neuanfang nicht nach Wagnis an, sondern nach Abenteuer. |
| **Tag 141** | 2027-05-13 | Wenn du mir im Vorbeigehen kurz die Hand auf die Schulter legst, reicht das oft schon, um wieder runterzukommen. |
| **Tag 142** | 2027-05-14 | Mit dir kann ich einfach ganz ich selbst sein, ohne mich jemals verstellen zu müssen. |
| **Tag 143** | 2027-05-15 | Wenn wir zusammen Pläne für die Zukunft schmieden, spüre ich dieses wunderbare Kribbeln im Bauch. |
| **Tag 144** | 2027-05-16 | Wenn irgendwas unfair läuft, sagst du deine Meinung – auch wenn es unbequem ist. Dafür mag ich dich nur noch mehr. |
| **Tag 145** | 2027-05-17 | Dich glücklich zu sehen, ist das schönste Ziel, das ich mir für jeden Tag vornehmen kann. |
| **Tag 146** | 2027-05-18 | Dieses heimliche Lächeln, das du mir schenkst, wenn du glaubst, ich schaue gar nicht hin, verzaubert mich. |
| **Tag 147** | 2027-05-19 | Sobald du da bist, ist die Stimmung im Raum irgendwie gleich eine andere. Im besten Sinn. |
| **Tag 148** | 2027-05-20 | Wenn ich mal wieder mit einem neuen Projekt, einer Idee oder irgendeiner Bastelei um die Ecke komme, steckt dahinter meistens nur ein Gedanke: Ich will dir eine Freude machen. Auch wenn es manchmal etwas ausartet. |
| **Tag 149** | 2027-05-21 | Als Team sind wir durch nichts zu erschüttern – gemeinsam packen wir einfach alles an. |
| **Tag 150** | 2027-05-22 | Seit du an meiner Seite bist, hat sich mein ganzes Leben auf die allerschönste Weise verändert. |
| **Tag 151** | 2027-05-23 | Wenn deine Hand ganz unbemerkt in meine gleitet und einfach bleibt, ist alles gut. |
| **Tag 152** | 2027-05-24 | Die wertvollsten Erinnerungen meines Lebens sind alle mit deinem Namen verknüpft. |
| **Tag 153** | 2027-05-25 | Wenn wir was abmachen, dann gilt das. Ich muss mir bei dir nie zweimal überlegen, ob es klappt. |
| **Tag 154** | 2027-05-26 | Deine fröhliche, lebendige Art bringt an jedem Tag sofort gute Laune in unser Zuhause. |
| **Tag 155** | 2027-05-27 | Selbst wenn du eigene Sorgen hast, denkst du noch an andere – du bist einfach unglaublich fürsorglich. |
| **Tag 156** | 2027-05-28 | Deine Augen leuchten so wunderschön, wenn du dich über etwas ehrlich freust. |
| **Tag 157** | 2027-05-29 | Dir kann ich die Sachen hinlegen, die mir selbst noch peinlich oder unklar sind – ohne Angst, blöd dazustehen. |
| **Tag 158** | 2027-05-30 | Selbst wenn ich noch gar nicht richtig wach bin, macht dein verschlafenes Lächeln am Morgen sofort alles gut. |
| **Tag 159** | 2027-05-31 | Sobald dir eine Sache wichtig ist, steckst du da nicht halbherzig drin, sondern voll. Das sieht man dir sofort an. |
| **Tag 160** | 2027-06-01 | Mit dir an meiner Seite habe ich alles gefunden, was ich mir je im Leben gewünscht habe. |
| **Tag 161** | 2027-06-02 | Danke, dass du mir immer den Rücken stärkst und fest an mich glaubst. |
| **Tag 162** | 2027-06-03 | Nach einem langen Tag reicht eine einzige Umarmung von dir, und mein Kopf wird endlich wieder frei. |
| **Tag 163** | 2027-06-04 | Mit dir vergeht die Zeit wie im Flug – jede gemeinsame Minute ist mir unendlich kostbar. |
| **Tag 164** | 2027-06-05 | Wie du in ganz alltäglichen Kleinigkeiten etwas Schönes und Besonderes entdeckst, liebe ich an dir. |
| **Tag 165** | 2027-06-06 | Dein Lachen verwandelt selbst den trübsten Tag im Nu in einen sonnigen. |
| **Tag 166** | 2027-06-07 | Das schönste Abenteuer meines Lebens war kein Urlaub und keine Reise. Es war der Moment, in dem aus „wir beide“ irgendwann „für immer wir beide“ wurde. |
| **Tag 167** | 2027-06-08 | Wegen dir hetze ich nicht mehr nur zum nächsten Termin, sondern kriege auch mal mit, was gerade passiert. |
| **Tag 168** | 2027-06-09 | Du spielst nie auf hart, und gerade deine ruhige Art hilft mir an den Tagen, an denen vieles echt nervt. |
| **Tag 169** | 2027-06-10 | Allein wär mein Leben deutlich ruhiger, aber auch nur halb so gut. Schön, dass du da bist, mein Hase. |
| **Tag 170** | 2027-06-11 | Oft reicht schon deine bloße Anwesenheit im Zimmer, damit ich mich wieder stark fühle. |
| **Tag 171** | 2027-06-12 | Wie du dich für deine Ideen begeistern kannst und andere mitreißt, fasziniert mich jeden Tag. |
| **Tag 172** | 2027-06-13 | Und nein, ich hab mich noch lange nicht an dich gewöhnt – du kannst mich immer noch ziemlich aus dem Konzept bringen. |
| **Tag 173** | 2027-06-14 | Unsere kleinen, ganz eigenen Rituale machen unsere Beziehung zu etwas Einzigartigem. |
| **Tag 174** | 2027-06-15 | Es gibt nicht viele Menschen, bei denen man einfach den Druck rausnehmen kann. Bei dir geht das sofort. |
| **Tag 175** | 2027-06-16 | Zuhause ist für mich, wenn ich deine Schlüssel in der Tür höre, du reinkommst, deine Jacke aufhängst und als Erstes nach mir rufst. Dann ist die Welt wieder so, wie sie sein soll. |
| **Tag 176** | 2027-06-17 | Man merkt dir an, dass es dir wichtig ist, wie wir zwei wohnen und uns daheim fühlen. Danke dafür. |
| **Tag 177** | 2027-06-18 | Wenn du dir was vornimmst, machst du es ordentlich – nicht bloß irgendwie halb, damit es weg ist. |
| **Tag 178** | 2027-06-19 | Wenn wir zusammen lachen, bis der Bauch wehtut, weiß ich: Es gibt keinen Menschen, mit dem ich lieber Zeit verbringe. |
| **Tag 179** | 2027-06-20 | Ich freu mich jedes Mal über die Kleinigkeiten, die du zwischendurch machst, ohne großes Aufheben drum zu machen. |
| **Tag 180** | 2027-06-21 | Du bist ein grundehrlicher, anständiger Mensch. Ich bin froh, dass ich meinen Alltag mit genau dir teile. |

### Teil 3: Tag 181 bis Tag 270 (22.06.2027 – 19.09.2027)

| Tag | Datum | Liebesbotschaft für Nina |
| :---: | :--- | :--- |
| **Tag 181** | 2027-06-22 | An deiner Seite möchte ich wachsen, lernen und gemeinsam jede Hürde meistern. |
| **Tag 182** | 2027-06-23 | Ich brauche keine großen Reden von dir – ich merke im Alltag jeden Tag, dass du es ernst meinst. |
| **Tag 183** | 2027-06-24 | Du siehst verdammt gut aus, klar – aber noch besser gefällt mir, wie du mit den Leuten umgehst. |
| **Tag 184** | 2027-06-25 | Manchmal erwische ich mich mitten am Tag dabei, wie ich einfach lächle, weil mir einfällt, dass du meine Frau bist. |
| **Tag 185** | 2027-06-26 | Du merkst dir nebenbei, was ich mal erwähnt habe, und kommst Wochen später genau darauf zurück. Das vergess ich dir nie. |
| **Tag 186** | 2027-06-27 | Wenn ich mal wieder zu kompliziert denke, kommst du mit einem klaren Satz um die Ecke und das Problem ist halb so groß. |
| **Tag 187** | 2027-06-28 | Manche kaufen einfach Blumen, ich programmiere halbe Nächte lang Apps und Pinnwände für dich – und du lächelst trotzdem liebevoll über meinen Technik-Fimmel. |
| **Tag 188** | 2027-06-29 | Du bringst ganz ohne Druck immer die besten Seiten in mir zum Vorschein. |
| **Tag 189** | 2027-06-30 | Wenn du so herrlich fröhlich bist, ist jede schlechte Laune im Nu verflogen. |
| **Tag 190** | 2027-07-01 | Gegenüber von dir am Tisch zu sitzen oder neben dir auf der Couch – ein schöneres Bild gibt es nicht. |
| **Tag 191** | 2027-07-02 | Ich kann bei dir mein eigenes Ding machen und weiß trotzdem, dass wir abends wieder zusammen landen. Beides zusammen ist Gold wert. |
| **Tag 192** | 2027-07-03 | Du sagst manchmal ganz nebenbei etwas, über das ich noch den halben Abend nachdenken muss, weil es halt wirklich stimmt. |
| **Tag 193** | 2027-07-04 | Mit dir gucke ich mir selbst denselben Film dreimal an, einfach nur, um deine Reaktionen zu sehen. |
| **Tag 194** | 2027-07-05 | Alles Liebe zu unserem Hochzeitstag, mein Schatz – dich zu heiraten war die beste Entscheidung meines Lebens, und ich würde jeden Tag wieder „Ja“ zu dir sagen. |
| **Tag 195** | 2027-07-06 | Ich liebe es, wie wir selbst nach all den Jahren noch stundenlang reden können, ohne dass uns der Stoff ausgeht. |
| **Tag 196** | 2027-07-07 | Durch deine Augen sehe ich die Welt aus ganz neuen, spannenden Blickwinkeln. |
| **Tag 197** | 2027-07-08 | Immer genau dann, wenn mir nicht nach Lachen zumute ist, bringst du mich mit deinem verschmitzten Humor zum Schmunzeln. |
| **Tag 198** | 2027-07-09 | Dass wir uns blind aufeinander verlassen können, ist das schönste Fundament unserer Ehe. |
| **Tag 199** | 2027-07-10 | Bei dir finde ich immer Ruhe, Geborgenheit und Halt – ganz egal, was um uns herum passiert. |
| **Tag 200** | 2027-07-11 | Selbst wenn ringsum alles drunter und drüber geht, behältst du den Überblick und strahlst Ruhe aus. |
| **Tag 201** | 2027-07-12 | Bei dir habe ich nie das Gefühl, dass du nur halb hinhörst. Du merkst dir auch die Dinge zwischen den Zeilen. |
| **Tag 202** | 2027-07-13 | Mit dir fühlt sich selbst ein ganz gewöhnlicher Wochentag wie ein kleiner Urlaub an. |
| **Tag 203** | 2027-07-14 | Selbst wenn wir mal uneins sind, spüre ich immer das feste Band zwischen uns – wir finden immer zusammen. |
| **Tag 204** | 2027-07-15 | Du hast ein echt gutes Auge dafür, wann etwas zusammenpasst – ich frage dich nicht umsonst fast immer nach deiner Meinung. |
| **Tag 205** | 2027-07-16 | Mit dir möchte ich nicht nur die nächsten Jahre, sondern ein ganzes langes Leben teilen – bis wir irgendwann beide graue Haare haben. |
| **Tag 206** | 2027-07-17 | Nach einem richtig chaotischen Tag reicht ein ruhiger Abend mit dir, um die Welt wieder geradezurücken. |
| **Tag 207** | 2027-07-18 | Du lässt dir nicht so schnell reinreden, wenn du weißt, was dir wichtig ist. Finde ich stark. |
| **Tag 208** | 2027-07-19 | Mit dir im Kopf schlafe ich ein, und mit dem Gedanken an dich beginnt mein Tag. |
| **Tag 209** | 2027-07-20 | Danke für das Vertrauen und den Freiraum, den du mir lässt, während wir uns immer nah bleiben. |
| **Tag 210** | 2027-07-21 | Mit deiner Fröhlichkeit machst du selbst aus einem grauen Regentag einen bunten Nachmittag. |
| **Tag 211** | 2027-07-22 | Kein großes Geschwafel: Wenn ich es mir aussuchen könnte, würde ich mich jedes Mal wieder für dich entscheiden. |
| **Tag 212** | 2027-07-23 | Du nimmst dir für die Leute, die du magst, wirklich Zeit – nicht nur schnell zwischen Tür und Angel. |
| **Tag 213** | 2027-07-24 | Du machst aus dem, was du leistest, nie eine große Show. Aber ich merke jeden Tag, wie viel Kraft darin steckt. |
| **Tag 214** | 2027-07-25 | Wenn ich unsere Geschichte irgendwann mal erzähle, fange ich nicht mit den großen Momenten an. Sondern mit den kleinen – mit uns auf der Couch, dummen Sprüchen und diesem Gefühl, dass es genau so passt. |
| **Tag 215** | 2027-07-26 | Mit dir können wir uns auf eines immer verlassen: Bei uns bleibt garantiert kein Fenster offen und kein Licht an – und ich liebe dich auch für den fünften Kontrollblick. |
| **Tag 216** | 2027-07-27 | Du merkst meistens schon an Kleinigkeiten, wie es jemandem wirklich geht – oft schneller als die Person selbst. |
| **Tag 217** | 2027-07-28 | Weißt du eigentlich, wie sehr ich es liebe, dass du meine verrückten Ideen nicht nur mitmachst, sondern richtig feierst? |
| **Tag 218** | 2027-07-29 | Du holst mich immer wieder auf den Boden der Tatsachen zurück und erinnerst mich an das Wesentliche. |
| **Tag 219** | 2027-07-30 | Wenn du mal aufdrehst und gute Laune hast, kannst du mich in Sekunden mitziehen – da hab ich gar keine Chance. |
| **Tag 220** | 2027-07-31 | Selbst wenn es mir mal nicht gut geht, schaffst du es immer, mich aufzubauen und wieder zum Lachen zu bringen. |
| **Tag 221** | 2027-08-01 | Dass du meine Ecken und Kanten kennst und mich genauso liebst, wie ich bin, bedeutet mir alles. |
| **Tag 222** | 2027-08-02 | Ich könnte dein Lächeln unter tausend anderen erkennen. Und es gibt keinen einzigen Tag, an dem ich es nicht sehen will. |
| **Tag 223** | 2027-08-03 | Man merkt es immer sofort an der Stimmung im Raum, wenn dein Tag gut war – und ich freu mich jedes Mal mit. |
| **Tag 224** | 2027-08-04 | Ich plane gar nicht gern bis ins letzte Detail. Mit dir reicht mir zu wissen, dass wir es zusammen angehen. |
| **Tag 225** | 2027-08-05 | Früher hätte ich nie gedacht, dass es mal so unkompliziert sein kann mit jemandem. Bei dir stimmt es halt. |
| **Tag 226** | 2027-08-06 | Ob tiefe Lebensphilosophie oder alberner Quatsch: Mit dir rede ich am allerliebsten. |
| **Tag 227** | 2027-08-07 | Seit du da bist, fühlt sich selbst ein ganz normaler Tag nicht mehr bloß wie Abhaken an, sondern nach Leben. |
| **Tag 228** | 2027-08-08 | Wenn du dich mal in ein Ziel verbissen hast, ziehst du das durch. Ich bin echt stolz auf dich. |
| **Tag 229** | 2027-08-09 | Mit dir würde ich sogar meinen allerletzten Keks teilen – und das will wirklich was heißen. |
| **Tag 230** | 2027-08-10 | Dass du so fest an unsere gemeinsame Zukunft glaubst, gibt mir jeden Tag neuen Rückenwind. |
| **Tag 231** | 2027-08-11 | Du hast so viel Liebe für die Welt – und ich bin dankbar, mittendrin zu sein. |
| **Tag 232** | 2027-08-12 | Dein Gesicht ist das Letzte, was ich abends sehen will, und das Erste am Morgen. |
| **Tag 233** | 2027-08-13 | Wie du selbst aus verregneten Tagen das Allerbeste machst, ist eine echte Kunst. |
| **Tag 234** | 2027-08-14 | Bei dir muss niemand eine Rolle spielen – deine ehrliche, unverstellte Art liebe ich über alles. |
| **Tag 235** | 2027-08-15 | Das Gute an uns ist: Es wird nach all der Zeit nicht langweiliger, sondern nur immer vertrauter. |
| **Tag 236** | 2027-08-16 | Wenn ich mal zweifle, bist du diejenige, die mir Mut zuspricht und an mich glaubt. |
| **Tag 237** | 2027-08-17 | Es fühlt sich mit dir selten nach Anstrengung an – meistens passt es ohne viel Hin und Her. |
| **Tag 238** | 2027-08-18 | Ob Sonnenschein oder rauer Gegenwind: An deiner Hand gehe ich durch jede Lebenslage. |
| **Tag 239** | 2027-08-19 | Dass wir zusammen albern sein können wie Kinder, ist eines der schönsten Geschenke. |
| **Tag 240** | 2027-08-20 | Ohne deine Liebe wäre mein Alltag nur halb so bunt und lebendig. |
| **Tag 241** | 2027-08-21 | Ob wir was Großes vorhaben oder nur den Nachmittag vertrödeln – du bist meine liebste Gesellschaft. |
| **Tag 242** | 2027-08-22 | Einmal kurz in deinen Arm, tief durchatmen – und der nervige Teil des Tages ist erst mal abgehakt. |
| **Tag 243** | 2027-08-23 | Danke, dass du auf mich achtest, auch wenn ich selbst behaupte, dass ich das gar nicht brauche, mein Hase. |
| **Tag 244** | 2027-08-24 | Ich bewundere, mit wie viel Herz, Wissen und Disziplin du für andere da bist – deine Augen leuchten immer, wenn du jemandem helfen kannst, und das liebe ich so an dir. |
| **Tag 245** | 2027-08-25 | Unsere Gespräche bis spät in die Nacht gehören zu den Momenten, die ich für nichts auf der Welt eintauschen würde. |
| **Tag 246** | 2027-08-26 | Mit deinem ganz eigenen Charme bringst du mich selbst im stressigsten Moment zum Lächeln. |
| **Tag 247** | 2027-08-27 | Jeder Tag an deiner Seite vergeht viel zu schnell – ich will einfach jede Sekunde mit dir auskosten. |
| **Tag 248** | 2027-08-28 | Wenn du mit leuchtenden Augen von unseren Reiseplänen sprichst, freue ich mich riesig darauf. |
| **Tag 249** | 2027-08-29 | Dass du so loyal zu mir stehst, ist eines der größten Geschenke überhaupt. |
| **Tag 250** | 2027-08-30 | Du bist nicht nur meine Frau. Du bist die Person, der ich als Erstes alles erzählen will – egal ob gut, banal oder komplett scheiße. Vor allen anderen. Immer. |
| **Tag 251** | 2027-08-31 | Wenn wir unterwegs sind und kurz deine Hand meine sucht, fühlt sich alles sofort ruhig und richtig an. |
| **Tag 252** | 2027-09-01 | Manchmal schaue ich dich einfach kurz an, wenn du es gar nicht merkst, und denke: Wie habe ich das eigentlich verdient? Und dann lächelst du, als hättest du es doch gemerkt. |
| **Tag 253** | 2027-09-02 | Bei dir darf ich schwach sein und lernen, dass genau darin echtes Vertrauen liegt. |
| **Tag 254** | 2027-09-03 | Wie wir unsere schönsten Augenblicke gemeinsam festhalten, schenkt uns Erinnerungen fürs ganze Leben. |
| **Tag 255** | 2027-09-04 | Oft fragst du gar nicht lange, sondern siehst sofort, wo jemand gerade Hilfe braucht, und packst mit an. |
| **Tag 256** | 2027-09-05 | Wenn draußen alles laut ist – Termine, Nachrichten, Stress –, dann reicht es, wenn du dich abends kurz an mich lehnst. Mehr Ruhe brauche ich nicht. |
| **Tag 257** | 2027-09-06 | Manchmal sagst du nur kurz beim Vorbeigehen was Liebes – und der Rest vom Tag fühlt sich sofort leichter an. |
| **Tag 258** | 2027-09-07 | Du musst dich nicht verstellen und nicht aufbrezeln, um mich umzuhauen – so wie du bist, passt das komplett. |
| **Tag 259** | 2027-09-08 | Auch nach all dieser Zeit bringst du mein Herz mit einem einzigen Blick zum Pochen. |
| **Tag 260** | 2027-09-09 | Ein kurzes „Ich denk an dich“ von dir auf dem Handy reicht schon, um alles wieder leicht zu machen. |
| **Tag 261** | 2027-09-10 | Du sagst klar, was du denkst, ohne ewig um den heißen Brei zu reden. Genau das macht Gespräche mit dir so angenehm. |
| **Tag 262** | 2027-09-11 | Ob spontan losfahren oder den ganzen Tag daheim rumhängen – mit dir ist beides ein guter Plan. |
| **Tag 263** | 2027-09-12 | Dich in meinen Armen friedlich einschlafen zu spüren, ist das schönste Gefühl am Abend. |
| **Tag 264** | 2027-09-13 | Deine Leute sind dir wichtig, und Zusammenhalt ist für dich kein leeres Wort – das mag ich sehr an dir. |
| **Tag 265** | 2027-09-14 | Nach dem Urlaub freu ich mich genauso drauf, mit dir wieder daheim zu sein, wie aufs Wegfahren selbst. |
| **Tag 266** | 2027-09-15 | Wenn mal etwas schiefgeht, schüttelst du es ab und lachst einfach drüber – diese Gelassenheit liebe ich. |
| **Tag 267** | 2027-09-16 | Man merkt, dass uns beiden das hier nicht egal ist. Wir nehmen uns nicht für selbstverständlich. |
| **Tag 268** | 2027-09-17 | Dass dein Wort felsenfest steht und ich mich blind auf dich verlassen kann, ist unbezahlbar. |
| **Tag 269** | 2027-09-18 | Wenn du herzlich über meine schrägen Sprüche den Kopf schüttelst und lachst, ist das die schönste Bestätigung. |
| **Tag 270** | 2027-09-19 | Mitten im größten Durcheinander bleibst du erstaunlich cool. Keine Ahnung, wie du das hinkriegst. |

### Teil 4: Tag 271 bis Tag 365 (20.09.2027 – 23.12.2027)

| Tag | Datum | Liebesbotschaft für Nina |
| :---: | :--- | :--- |
| **Tag 271** | 2027-09-20 | Du merkst oft schon Sachen, bevor sie überhaupt ausgesprochen sind – und liegst damit fast nie daneben. |
| **Tag 272** | 2027-09-21 | Auch im vollsten Alltag findest du immer noch einen Moment für uns zwei, statt uns hintenanzustellen. |
| **Tag 273** | 2027-09-22 | Dass du an mich glaubst, spornt mich mehr an als alles andere. |
| **Tag 274** | 2027-09-23 | Egal, ob morgens am Frühstückstisch oder abends auf der Couch – neben dir ist mein Lieblingsplatz. |
| **Tag 275** | 2027-09-24 | Wenn hier mal wieder alles gleichzeitig brennt, behältst du den Überblick und bringst fix Ordnung rein. Ohne dich wär ich oft aufgeschmissen. |
| **Tag 276** | 2027-09-25 | Du bleibst freundlich, selbst wenn andere es dir nicht leicht machen. Das schätze ich ehrlich. |
| **Tag 277** | 2027-09-26 | Zwischen uns braucht es oft gar keine großen Erklärungen – wir sind einfach auf derselben Wellenlänge. |
| **Tag 278** | 2027-09-27 | Wenn du albern wirst und über deinen eigenen Spruch losprustest, ist mein Tag sofort gerettet. |
| **Tag 279** | 2027-09-28 | Wenn es mal hakelig wird, verlierst du nicht gleich die Nerven, sondern bleibst ruhig dran. |
| **Tag 280** | 2027-09-29 | Du merkst oft schon an einem einzigen Satz von mir, wie es mir wirklich geht – diese Nähe ist unbezahlbar. |
| **Tag 281** | 2027-09-30 | Ein kurzes Herzchen von dir mitten am Tag reicht, und ich muss sofort schmunzeln. |
| **Tag 282** | 2027-10-01 | Wenn du helfen kannst, tust du es – ohne großes Gerede und ohne was zurückzuerwarten. |
| **Tag 283** | 2027-10-02 | Früher hatte ich oft das Gefühl, irgendwas fehlt noch. Seit dir hab ich das nicht mehr. |
| **Tag 284** | 2027-10-03 | Dass du mich liebevoll anspornst, Neues auszuprobieren, tut mir unglaublich gut. |
| **Tag 285** | 2027-10-04 | Es braucht oft gar nichts Besonderes: Ein kurzer Blick zwischen uns, und wir wissen beide sofort Bescheid. |
| **Tag 286** | 2027-10-05 | Spät abends noch kurz raus, kühle Luft, kein Lärm – und den Tag zusammen ausklingen lassen. |
| **Tag 287** | 2027-10-06 | Unsere ruhigen Stunden zu zweit sind das Wertvollste in meinem Alltag. |
| **Tag 288** | 2027-10-07 | Ich bewundere, wie liebevoll du verzeihen kannst und wie wir nach kleinen Reibereien immer wieder zueinanderfinden. |
| **Tag 289** | 2027-10-08 | Wenn wir abends auf der Couch einfach noch ein bisschen quatschen, vergesse ich jeden Alltagsstress. |
| **Tag 290** | 2027-10-09 | Bei dir hab ich nie das Gefühl, dass ich nur so nebenher laufe. Du nimmst mich wirklich ernst. |
| **Tag 291** | 2027-10-10 | Langweilig wird es mit dir jedenfalls nicht – dafür hast du eh viel zu viel Energie. |
| **Tag 292** | 2027-10-11 | Selbst die ganz normalen, alltäglichen Dinge machen mit dir einfach doppelt so viel Spaß. |
| **Tag 293** | 2027-10-12 | Wenn du dich in ein Thema richtig reinfuchst, leuchten deine Augen – ich könnte dir dabei ewig zusehen. |
| **Tag 294** | 2027-10-13 | Dass wir gemeinsam durch dick und dünn gehen, bedeutet mir die Welt. |
| **Tag 295** | 2027-10-14 | Vier Wände kann jeder haben. Ein richtiges Zuhause entsteht erst, wenn jemand auf einen wartet, einen zum Schmunzeln bringt und abends fragt: „Und, wie war dein Tag?“ Bei mir bist das du. |
| **Tag 296** | 2027-10-15 | Wenn du begeistert von deinen Ideen erzählst, höre ich dir am allerliebsten zu. |
| **Tag 297** | 2027-10-16 | Selbst wenn mal ordentlich was querliegt, kneifst du nicht, sondern packst es an. Das beeindruckt mich echt. |
| **Tag 298** | 2027-10-17 | Draußen Herbstregen, drinnen eine Decke, „Hubert ohne Staller“ im Fernsehen und du neben mir – mein absoluter Lieblingsabend, mein Hase. |
| **Tag 299** | 2027-10-18 | Deine Hand in meiner – und jeder Weg fühlt sich leicht und richtig an. |
| **Tag 300** | 2027-10-19 | Dass ich dich an meiner Seite habe, ist das größte Glück meines Lebens. |
| **Tag 301** | 2027-10-20 | Zusammen unseren Alltag aufzubauen und daraus unser Ding zu machen, darauf hab ich jeden Tag Bock. |
| **Tag 302** | 2027-10-21 | Du machst aus jedem Raum, in dem wir leben, einen Ort, in dem man gern ist. Ich selbst hätt da wahrscheinlich nur zwei Kabel und einen Monitor stehen. |
| **Tag 303** | 2027-10-22 | Wenn du für eine Idee brennst, redest du dich richtig in Fahrt – und ich hör dir gern zu. |
| **Tag 304** | 2027-10-23 | Selbst die nervigsten Erledigungen oder doofes Warten sind mit dir plötzlich nur noch halb so ätzend. |
| **Tag 305** | 2027-10-24 | Mit deinem Zuspruch fühle ich mich mutig genug, jede Herausforderung zu meistern. |
| **Tag 306** | 2027-10-25 | Mit dir fühlen sich selbst lange Autofahrten, Wartezeiten und graue Montage irgendwie nach uns beiden an. |
| **Tag 307** | 2027-10-26 | Jeder neue Morgen an deiner Seite fühlt sich an wie ein kleines Geschenk. |
| **Tag 308** | 2027-10-27 | Dieser warme, tiefe Blick von dir quer über den Tisch geht mir jedes Mal mitten ins Herz. |
| **Tag 309** | 2027-10-28 | Du kannst ziemlich direkt sein und dich durchsetzen – und im nächsten Moment wieder total liebevoll. Genau die Mischung macht’s. |
| **Tag 310** | 2027-10-29 | Du bist mein größter Rückhalt und gleichzeitig der ehrlichste Mensch in meinem Leben – und genau das liebe ich an dir. |
| **Tag 311** | 2027-10-30 | Wenn es drauf ankommt, übernimmst du Verantwortung, statt dich wegzuducken. Das weiß ich sehr zu schätzen. |
| **Tag 312** | 2027-10-31 | Oft sind es genau die kleinen Sachen, an die sonst keiner denkt, die bei dir nie untergehen. |
| **Tag 313** | 2027-11-01 | Du merkst meistens schon an meinem Tonfall, wenn mich was nervt, noch bevor ich überhaupt was sage. |
| **Tag 314** | 2027-11-02 | Dass wir uns auch mal Zeit nur für uns nehmen und alles andere liegen lassen, tut uns beiden echt gut. |
| **Tag 315** | 2027-11-03 | Wenn ich gerade schlechte Laune schiebe, redest du nicht alles schön, aber kriegst mich trotzdem wieder hoch. |
| **Tag 316** | 2027-11-04 | Mitten im ganz normalen Wahnsinn wird mir plötzlich klar, wie verdammt gut ich es mit dir getroffen habe, mein Hase. |
| **Tag 317** | 2027-11-05 | Manchmal sind es die ganz unscheinbaren Augenblicke – ein kurzer Blick quer durchs Zimmer –, in denen ich mich neu in dich verliebe. |
| **Tag 318** | 2027-11-06 | Dass wir so offen und ehrlich über alles reden können, ist das größte Fundament zwischen uns. |
| **Tag 319** | 2027-11-07 | Du schaffst es hundertmal am Tag, mich einfach so zum Lächeln zu bringen. |
| **Tag 320** | 2027-11-08 | An kalten Abenden eng eingekuschelt auf dem Sofa liegen – genau da gehöre ich hin. |
| **Tag 321** | 2027-11-09 | Dich fest im Arm zu halten ist für mich das schönste Gefühl nach einem langen Tag. |
| **Tag 322** | 2027-11-10 | Egal, was ich tagsüber mache – in Gedanken bin ich ständig bei dir. |
| **Tag 323** | 2027-11-11 | Dir fällt oft noch irgendeine spontane Kleinigkeit ein, damit wir nicht im Alltagstrott hängen bleiben. |
| **Tag 324** | 2027-11-12 | Du gibst nie an und brauchst kein großes Theater um dich selbst. Einfach bodenständig. |
| **Tag 325** | 2027-11-13 | Seit du da bist, sind selbst die nervigen Pflichten halb so schlimm. Wäsche, Aufräumen, Papierkram – mit dir wird da irgendwie immer ein Gespräch oder ein neuer Insider draus. |
| **Tag 326** | 2027-11-14 | Wenn ich mal brummelig bin, nimmst du es mit Humor und bringst mich sofort wieder runter. |
| **Tag 327** | 2027-11-15 | November, früh dunkel, draußen ungemütlich – mir egal, solange du abends da bist. |
| **Tag 328** | 2027-11-16 | Ob Frühlingsblüten oder Winterkälte: Jede Jahreszeit ist mit dir die allerschönste. |
| **Tag 329** | 2027-11-17 | Ich liebe es, mit wie viel Gefühl du unsere besonderen Tage zu etwas Unvergesslichem machst. |
| **Tag 330** | 2027-11-18 | Man sieht an tausend Kleinigkeiten, wie viel Mühe du dir gibst, dass wir es zusammen schön haben. |
| **Tag 331** | 2027-11-19 | Kurz gesagt: Wenn ich an uns zwei denke, habe ich kein Bauchgrummeln, sondern nur Bock auf mehr. |
| **Tag 332** | 2027-11-20 | Wegen dir freue ich mich nicht nur auf Urlaube oder Feiertage, sondern auch auf ganz normale Tage zwischendurch. |
| **Tag 333** | 2027-11-21 | Wie unkompliziert du bist und wie schön du von Natur aus strahlst, haut mich jedes Mal um. |
| **Tag 334** | 2027-11-22 | Weißt du eigentlich, dass „Mein Hase“ für mich kein normaler Spitzname mehr ist, sondern das schönste Wort für Zuhause? |
| **Tag 335** | 2027-11-23 | Nichts vorhaben, Füße hochlegen und mal gar nichts müssen – mit dir ist das der beste Plan. |
| **Tag 336** | 2027-11-24 | Dass du mich selbst dann verstehst, wenn ich mal wortkarg bin, zeigt mir, wie nah wir uns sind. |
| **Tag 337** | 2027-11-25 | Mit jedem neuen Morgen verliebe ich mich noch ein kleines bisschen mehr in dich. |
| **Tag 338** | 2027-11-26 | Du achtest darauf, dass wir einander nicht aus den Augen verlieren, auch wenn es gerade rundgeht. |
| **Tag 339** | 2027-11-27 | Deine gute Laune am Wochenende steckt mich jedes Mal an und macht sogar graue Tage leicht. |
| **Tag 340** | 2027-11-28 | Dich nicht mehr loszulassen, war mit Abstand die schlauste Sache, die ich je gemacht habe. |
| **Tag 341** | 2027-11-29 | Mit dir fühlt sich vieles nicht so schwer an wie allein. Das merke ich besonders an den blöden Tagen. |
| **Tag 342** | 2027-11-30 | Morgens neben dir aufzuwachen ist der schönste Start in jeden neuen Tag. |
| **Tag 343** | 2027-12-01 | Ein Jahr näher dran an alt und grau – und ehrlich gesagt mag ich dich heute noch lieber als damals. |
| **Tag 344** | 2027-12-02 | Mitten im stressigsten Alltag genügt ein Anruf von dir, und mein Puls wird wieder ruhig. |
| **Tag 345** | 2027-12-03 | Dein Lachen hallt in mir nach – den ganzen Tag lang. |
| **Tag 346** | 2027-12-04 | Noch 19 Tage, dann hast du alle 365 gelesen. Und ich denke mir jetzt schon: Eigentlich müsste ich direkt wieder von vorne anfangen, weil mir schon wieder neue Gründe einfallen. |
| **Tag 347** | 2027-12-05 | Danke, dass du mich nimmst, wie ich bin – auch wenn ich meinen Dickkopf habe. |
| **Tag 348** | 2027-12-06 | Nikolaus, Winter, kalt draußen – und drinnen gemütlich, weil du da bist. Reicht mir völlig. |
| **Tag 349** | 2027-12-07 | Mit dir gibt es immer einen Grund zum Feiern – selbst an einem ganz normalen Dienstag. |
| **Tag 350** | 2027-12-08 | Deine kleinen, liebevollen Aufmerksamkeiten im Alltag bedeuten mir unendlich viel. |
| **Tag 351** | 2027-12-09 | 350 Gründe hast du schon geöffnet – und irgendwie gehen mir die Sachen, die ich an dir mag, noch lange nicht aus. |
| **Tag 352** | 2027-12-10 | Rückblickend auf die letzten Monate hast du wirklich jeden Tag zu etwas Kostbarem gemacht. |
| **Tag 353** | 2027-12-11 | Deine Liebe hat dieses Jahr zum schönsten Jahr meines Lebens gemacht. |
| **Tag 354** | 2027-12-12 | Wenn ich mir die Welt noch einmal aussuchen dürfte, würde ich sie jedes Mal wieder mit dir teilen. |
| **Tag 355** | 2027-12-13 | So langsam neigt sich dieses Jahr dem Ende zu – und ich hab jetzt schon Lust auf alles, was wir nächstes Jahr zusammen anstellen. |
| **Tag 356** | 2027-12-14 | Kurz vor dem Ende dieses Jahres will ich einfach mal Danke sagen – für all die selbstverständlichen Dinge, die du jeden Tag tust, und dafür, dass wir dieses Jahr so echt zusammen erlebt haben. |
| **Tag 357** | 2027-12-15 | Fast ein Jahr später weiß ich es noch sicherer als am Anfang: Dich an meiner Seite zu haben, ist durch nichts zu ersetzen. |
| **Tag 358** | 2027-12-16 | Nach fast einem ganzen Jahr bin ich mir sicherer denn je: Das hier mit dir ist nicht bloß Glück, sondern für echt. |
| **Tag 359** | 2027-12-17 | Jeder einzelne Tag an deiner Seite zeigt mir, wie viel Glück ich mit dir habe. |
| **Tag 360** | 2027-12-18 | Ohne groß zu übertreiben: Du bist der wichtigste Mensch in meinem Leben, mein Hase. |
| **Tag 361** | 2027-12-19 | Fast ein ganzes Jahr voller kleiner Liebesbotschaften liegt hinter uns – und meine Liebe zu dir wächst trotzdem jeden Tag weiter. |
| **Tag 362** | 2027-12-20 | Zusammen mit dir habe ich das feste Vertrauen, dass wir jede Hürde im Leben meistern. |
| **Tag 363** | 2027-12-21 | Beste Freundin, Ehefrau und die Person, mit der ich auch in 40 Jahren noch Blödsinn machen will. |
| **Tag 364** | 2027-12-22 | Ich liebe dich – heute, am 364. Tag, genauso unendlich wie am allerersten. |
| **Tag 365** | 2027-12-23 | 365 Tage, 365 kleine Liebesbotschaften und unendlich viele Gründe, dich zu lieben. Danke, dass es dich gibt, meine wunderbare Nina. Ich würde mich jeden Tag wieder für dich entscheiden – heute, morgen und für immer. ❤️ |

