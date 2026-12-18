const QUESTIONS = [
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Auf welchen Rechtsgrundlagen beruht die Kenntnisprüfung für Ärztinnen und Ärzte aus Drittstaaten?",
    "options": {
      "A": "Auf § 3 Absatz 3 BÄO in Verbindung mit § 37 der Approbationsordnung für Ärzte",
      "B": "Auf dem Infektionsschutzgesetz in Verbindung mit der Weiterbildungsordnung",
      "C": "Auf § 10 der Bundesärzteordnung in Verbindung mit der Berufsordnung der Ärztekammer",
      "D": "Auf § 630a des Bürgerlichen Gesetzbuchs in Verbindung mit dem Niedersächsischen Kammergesetz"
    },
    "answer": "A",
    "explanation": "Die Kenntnisprüfung wird in der Bundesärzteordnung geregelt, ihr Ablauf in § 37 der Approbationsordnung. Die anderen Regelwerke betreffen Behandlungsvertrag, Berufserlaubnis, Berufsrecht oder Infektionsschutz.",
    "id": 1
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Form hat die Kenntnisprüfung in Niedersachsen?",
    "options": {
      "A": "Mündlich-praktische staatliche Prüfung in deutscher Sprache vor einer Kommission",
      "B": "Schriftliche Multiple-Choice-Prüfung mit 320 Fragen an einem einzigen Prüfungstag der Kammer",
      "C": "Computerbasierte Prüfung mit Zufallsfragen aus einem Katalog der Kammer",
      "D": "Reine Hospitation mit Beurteilung durch den Chefarzt der Klinik"
    },
    "answer": "A",
    "explanation": "Die Prüfung ist mündlich-praktisch, mit Patientenvorstellung und Prüfungsgespräch. Multiple-Choice-Fragen sind lediglich die Übungsform dieses Buches.",
    "id": 2
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie lange dauert die Patientenvorstellung (Teil 1) der Kenntnisprüfung ungefähr?",
    "options": {
      "A": "Etwa 15 Minuten, danach folgt unmittelbar das Prüfungsergebnis",
      "B": "Etwa 3 Stunden, im Anschluss an die schriftliche Klausur",
      "C": "Etwa 30 Minuten, danach entfällt das Prüfungsgespräch",
      "D": "Etwa 60 Minuten, danach folgt das Prüfungsgespräch"
    },
    "answer": "D",
    "explanation": "Teil 1 umfasst Anamnese und Untersuchung eines Simulationspatienten mit anschließendem Bericht und dauert etwa eine Stunde. Das Prüfungsgespräch folgt als Teil 2.",
    "id": 3
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie viele Antragstellende prüft die Kommission im Prüfungsgespräch gleichzeitig höchstens?",
    "options": {
      "A": "Höchstens zwei Personen als Zweiergespräch mit zwei Prüfenden",
      "B": "Genau eine Person in einer Einzelprüfung",
      "C": "Höchstens zehn Personen in einem Hörsaal",
      "D": "Höchstens vier Antragstellende in einer Gruppe"
    },
    "answer": "D",
    "explanation": "Das Prüfungsgespräch ist eine Gruppenprüfung mit bis zu vier Antragstellenden. Die Zeit je Person beträgt 60 bis 90 Minuten.",
    "id": 4
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Zeit ist im Prüfungsgespräch (Teil 2) je Antragstellender Person vorgesehen?",
    "options": {
      "A": "10 bis 20 Minuten",
      "B": "30 bis 45 Minuten",
      "C": "60 bis 90 Minuten",
      "D": "120 bis 180 Minuten"
    },
    "answer": "C",
    "explanation": "Laut Informationsblatt dauert das Gespräch je Person 60 bis 90 Minuten. Es beginnt mit Fragen zur eigenen Patientenvorstellung und geht in fächerübergreifende Aufgaben über.",
    "id": 5
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "In welchen beiden Fächern wird nach § 37 Absatz 1 ÄApprO geprüft?",
    "options": {
      "A": "Innere Medizin und Chirurgie",
      "B": "Allgemeinmedizin und Pädiatrie",
      "C": "Neurologie und Psychiatrie",
      "D": "Anatomie und Physiologie"
    },
    "answer": "A",
    "explanation": "Die Approbationsordnung nennt Innere Medizin und Chirurgie als Prüfungsfächer. Ergänzend werden Notfallmedizin, Pharmakologie, Bildgebung, Strahlenschutz und Rechtsfragen einbezogen.",
    "id": 6
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Themen gehören zusätzlich zu den Pflichtfächern in das Prüfungsgespräch?",
    "options": {
      "A": "Psychotherapie, Sozialpädagogik, Ernährungsberatung, Sportmedizin, Pflegewissenschaft und Gesundheitsökonomie",
      "B": "Zahnmedizin, Veterinärmedizin, Arbeitsrecht, Steuerrecht und Betriebswirtschaft",
      "C": "Biochemie, Histologie, Physik, Chemie und Statistik als Grundlagenfächer",
      "D": "Notfallmedizin, klinische Pharmakologie, bildgebende Verfahren, Strahlenschutz und Rechtsfragen der Berufsausübung"
    },
    "answer": "D",
    "explanation": "Das Gespräch ist fächerübergreifend und praxisnah. Es umfasst Notfälle, Arzneitherapie, Bildgebung, Strahlenschutz und Rechtsfragen, nicht die vorklinischen Grundlagenfächer.",
    "id": 7
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie setzt sich die Prüfungskommission zusammen?",
    "options": {
      "A": "Aus zwei Fachärzten und einem Juristen der Ärztekammer",
      "B": "Aus einem Vertreter des NiZzA und zwei Pflegekräften der Klinik",
      "C": "Aus drei approbierten Fachärzten, Vorsitz hat ein habilitierter Facharzt",
      "D": "Aus fünf Hochschullehrern und einem Vertreter des Gesundheitsamts der Stadt Hannover"
    },
    "answer": "C",
    "explanation": "Die Kommission besteht aus dem Vorsitzenden und zwei weiteren Mitgliedern, alle approbierte Fachärzte. Nach § 37 Absatz 4 ÄApprO prüft der Vorsitzende selbst mit.",
    "id": 8
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie wird das Ergebnis der Kenntnisprüfung ermittelt?",
    "options": {
      "A": "Durch Addition von Punkten mit einer Bestehensgrenze von 60 Prozent der Gesamtpunkte",
      "B": "Durch Gesamtbetrachtung von Patientenvorstellung, Bericht und Fachleistungen",
      "C": "Durch die Note des Berichts, die Fachgespräche zählen nicht",
      "D": "Durch Mehrheitsentscheid der Gruppenmitglieder untereinander"
    },
    "answer": "B",
    "explanation": "Es gibt weder Punkte noch Prozentgrenzen. Die Kommission bewertet Patientenvorstellung, Bericht und Fachgespräch gemeinsam.",
    "id": 9
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Unter welcher Voraussetzung gilt die Kenntnisprüfung nach § 37 Absatz 6 ÄApprO als bestanden?",
    "options": {
      "A": "Wenn die Leistung trotz ihrer Mängel noch den Anforderungen genügt",
      "B": "Wenn kein Fehler in der Anamnese und im Bericht aufgetreten ist",
      "C": "Wenn zwei von drei Prüfenden die Fächer überwiegend mit sehr gut bewerten",
      "D": "Wenn mindestens 70 Prozent der Fragen richtig beantwortet wurden und kein Fach ausfiel"
    },
    "answer": "A",
    "explanation": "Der Maßstab ist qualitativ: Die Leistung muss trotz Mängeln noch genügen. Eine Prozentgrenze kennt die Prüfung nicht, auch wenn das Übungsformat dieses Buches eine solche verwendet.",
    "id": 10
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Ein Kandidat fragt, wie viele Prozent er zum Bestehen erreichen muss. Welche Antwort ist richtig?",
    "options": {
      "A": "Es gibt keine Prozentgrenze, entscheidend ist die Gesamtbewertung der Kommission",
      "B": "Mindestens 75 Prozent in der Patientenvorstellung",
      "C": "Mindestens 50 Prozent in Innerer Medizin und mindestens 50 Prozent in Chirurgie getrennt",
      "D": "Mindestens 60 Prozent in den ergänzenden Fächern"
    },
    "answer": "A",
    "explanation": "Die Prüfung wird in einer Gesamtbetrachtung bewertet, ohne feste Prozent- oder Punktgrenze. Die Prozentangabe im Simulator dient nur der Selbstkontrolle.",
    "id": 11
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Bestandteile enthält der Bericht, der nach § 37 Absatz 5 ÄApprO zur Patientenvorstellung gehört?",
    "options": {
      "A": "Befundkopie, Röntgenaufnahmen, Abrechnungsziffern und Zusammenfassung",
      "B": "Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise",
      "C": "Anamnese, Kostenübersicht, Entlassdatum und Besucherregelung",
      "D": "Diagnose, Rechnung, Einwilligung und Pflegeplanung"
    },
    "answer": "B",
    "explanation": "Der Bericht fasst den vorgestellten Fall systematisch zusammen. Er ist ein Teil der Bewertung. Verwaltungs- oder Abrechnungsangaben gehören nicht dazu.",
    "id": 12
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Ein Kandidat hält den schriftlichen Bericht für nebensächlich. Was ist richtig?",
    "options": {
      "A": "Der Bericht ersetzt bei guter Qualität das Prüfungsgespräch",
      "B": "Der Bericht wird zur Akte genommen und archiviert, aber nicht bewertet",
      "C": "Der Bericht wird erst bei einem Wiederholungsversuch von der Kommission gelesen",
      "D": "Der Bericht ist Teil der Bewertung und fließt in die Gesamtbetrachtung ein"
    },
    "answer": "D",
    "explanation": "Nach § 37 Absatz 5 ÄApprO ist der Bericht Teil der bewerteten Leistung. Er ersetzt das Prüfungsgespräch nicht.",
    "id": 13
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Ein Kandidat besteht die Kenntnisprüfung nicht. Wie ist die Wiederholung geregelt?",
    "options": {
      "A": "Es wird das Fach mit der schlechtesten Bewertung nachgeprüft",
      "B": "Es muss der nicht bestandene Prüfungsteil wiederholt werden",
      "C": "Die Prüfung muss als Ganzes wiederholt werden, nicht in Teilen",
      "D": "Eine Wiederholung ist nicht möglich, der Antrag erlischt"
    },
    "answer": "C",
    "explanation": "Die Kenntnisprüfung kennt keine Teilwiederholung. Wer sie nicht besteht, legt die gesamte Prüfung erneut ab.",
    "id": 14
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie oft kann die Kenntnisprüfung wiederholt werden?",
    "options": {
      "A": "Einmal, insgesamt zwei Prüfungsversuche",
      "B": "Zweimal, also insgesamt bis zu drei Prüfungsversuche",
      "C": "Beliebig oft, solange die Gebühr jeweils erneut gezahlt wird",
      "D": "Dreimal, insgesamt vier Prüfungsversuche"
    },
    "answer": "B",
    "explanation": "Nach § 37 Absatz 7 ÄApprO kann die Prüfung zweimal wiederholt werden. Die Wiederholung ist auf diese Zahl begrenzt.",
    "id": 15
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie oft im Jahr muss die Kenntnisprüfung nach § 37 Absatz 7 ÄApprO mindestens angeboten werden?",
    "options": {
      "A": "Mindestens zweimal jährlich",
      "B": "Mindestens einmal jährlich",
      "C": "Mindestens monatlich",
      "D": "Mindestens viermal jährlich in Hannover"
    },
    "answer": "A",
    "explanation": "Die Verordnung verlangt mindestens zwei Termine pro Jahr. In der Praxis entstehen Wartezeiten, weil die Plätze begrenzt sind.",
    "id": 16
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wann muss die Ladung zum Prüfungstermin spätestens bei der antragstellenden Person eingehen?",
    "options": {
      "A": "Spätestens 30 Kalendertage vor dem Termin",
      "B": "Spätestens 24 Stunden vor dem Termin",
      "C": "Spätestens 5 Wochen vor dem Termin",
      "D": "Spätestens 5 Kalendertage vor dem Termin"
    },
    "answer": "D",
    "explanation": "§ 37 Absatz 3 ÄApprO sieht eine Ladungsfrist von fünf Kalendertagen vor. Ein Termin kann daher recht kurzfristig angesetzt werden.",
    "id": 17
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Prüfungsgebühr nennt das Informationsblatt des NiZzA mit Stand 01.01.2026?",
    "options": {
      "A": "830 Euro",
      "B": "980 Euro",
      "C": "500 Euro",
      "D": "1.250 Euro"
    },
    "answer": "B",
    "explanation": "Das aktuelle Informationsblatt nennt 980 Euro. Der Betrag von 830 Euro stammt aus älteren Unterlagen und ist veraltet.",
    "id": 18
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wann ist die Prüfungsgebühr zu überweisen?",
    "options": {
      "A": "Sofort bei der Anmeldung zur Warteliste als Voraussetzung",
      "B": "Erst am Prüfungstag in bar vor Ort",
      "C": "Erst nach Aufforderung des NiZzA, nicht schon bei der Anmeldung",
      "D": "Erst nach dem Bestehen der Prüfung"
    },
    "answer": "C",
    "explanation": "Die Zahlung wird vorab fällig, aber erst auf Aufforderung des NiZzA. Eine Zahlung bei Anmeldung oder erst nach der Prüfung ist nicht vorgesehen.",
    "id": 19
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Eine Kandidatin erscheint ohne Entschuldigung nicht zur Prüfung. Welche Folge ist vorgesehen?",
    "options": {
      "A": "Der Versuch wird als bestanden gewertet",
      "B": "Sie muss die Kosten der Prüfung tragen",
      "C": "Sie wird für drei Jahre von der Prüfung gesperrt",
      "D": "Der Termin wird kostenlos auf das nächste Halbjahr verschoben"
    },
    "answer": "B",
    "explanation": "Bei unentschuldigtem Fehlen bleibt die Gebühr zu zahlen. Eine Sperre oder Wertung als bestanden sind nicht vorgesehen.",
    "id": 20
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wo melden sich Antragstellende zur Kenntnisprüfung in Niedersachsen an?",
    "options": {
      "A": "Beim Zweckverband zur Approbationserteilung (NiZzA)",
      "B": "Direkt bei der Prüfungskommission am Prüfungsort in Hannover",
      "C": "Beim Gesundheitsamt des Wohnorts",
      "D": "Bei der Kassenärztlichen Vereinigung Niedersachsen"
    },
    "answer": "A",
    "explanation": "Der NiZzA führt das Approbationsverfahren und nimmt die Anmeldung entgegen. Er gibt die Daten an die Ärztekammer weiter.",
    "id": 21
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie lautet die im Informationsblatt genannte Bezeichnung der Behörde, die das Approbationsverfahren in Niedersachsen führt?",
    "options": {
      "A": "Niedersächsische Zentralstelle für ausländische Berufsqualifikationen",
      "B": "Niedersächsischer Zweckverband zur Approbationserteilung (NiZzA)",
      "C": "Landesamt für Gesundheit und Approbation Niedersachsen",
      "D": "Zentrale Prüfungsstelle der Kassenärztlichen Vereinigung"
    },
    "answer": "B",
    "explanation": "Das Informationsblatt nennt den NiZzA mit Sitz in Hannover. Die anderen Bezeichnungen sind nicht bestätigt.",
    "id": 22
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Aufgabe hat die Ärztekammer Niedersachsen im Verfahren?",
    "options": {
      "A": "Sie erteilt die Approbation und setzt die Prüfungsgebühr fest",
      "B": "Sie entscheidet im Einzelfall über die Anerkennung der Gleichwertigkeit der Ausbildung",
      "C": "Sie wirkt bei Organisation und Durchführung mit und lädt zum Termin ein",
      "D": "Sie führt die Prüfung allein ohne staatliche Kommission durch"
    },
    "answer": "C",
    "explanation": "Die Prüfung ist eine staatliche Prüfung, die in Zusammenarbeit mit der Kammer organisiert wird. Die Approbation erteilt die zuständige Behörde, nicht die Kammer.",
    "id": 23
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "In welcher Stadt findet die Kenntnisprüfung in Niedersachsen statt?",
    "options": {
      "A": "In Braunschweig",
      "B": "In Göttingen",
      "C": "In Oldenburg",
      "D": "In Hannover"
    },
    "answer": "D",
    "explanation": "Der Prüfungsort ist laut Informationsblatt Hannover, wo auch der NiZzA und die Kammer ihren Sitz haben.",
    "id": 24
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Nach welcher Regel werden Prüfungstermine vergeben?",
    "options": {
      "A": "Per Los unter den Anmeldungen eines Quartals",
      "B": "Über eine Warteliste nach Reihenfolge der Anmeldung, Wartezeit mehrere Monate",
      "C": "Nach dem Abschlussland, die Prüfungsplätze werden nach Herkunftsstaaten verteilt",
      "D": "Nach der Note des Sprachzertifikats der Antragstellenden"
    },
    "answer": "B",
    "explanation": "Die Termine werden nach Anmeldereihenfolge vergeben. Wunschmonate können genannt werden, ein Anspruch darauf besteht aber nicht.",
    "id": 25
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wann kommt anstelle der Gleichwertigkeitsprüfung die Kenntnisprüfung in Betracht?",
    "options": {
      "A": "Wenn der Antragsteller keine Berufserfahrung nachweisen kann",
      "B": "Wenn die Sprachprüfung nicht bestanden wurde",
      "C": "Wenn bei einem Drittstaatsabschluss wesentliche Unterschiede zur deutschen Ausbildung bestehen",
      "D": "Wenn der Abschluss in einem EU-Staat mit Richtlinienanerkennung erworben wurde"
    },
    "answer": "C",
    "explanation": "Die Kenntnisprüfung ersetzt die Gleichwertigkeitsprüfung bei Drittstaatsabschlüssen mit wesentlichen Unterschieden. EU-Abschlüsse werden nach anderen Regeln anerkannt.",
    "id": 26
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Ein Antragsteller überlegt, ob er die Entscheidung für die Kenntnisprüfung später ändern kann. Was gilt?",
    "options": {
      "A": "Sie ist bis zum Ladungsbescheid frei widerruflich",
      "B": "Sie kann nach dem ersten Versuch durch einen Wechselantrag geändert werden",
      "C": "Sie kann nach Antrag ohne Gebühr in eine Gleichwertigkeitsprüfung umgewandelt werden",
      "D": "Die Entscheidung ist laut anerkennung-in-deutschland.de nicht rückgängig zu machen"
    },
    "answer": "D",
    "explanation": "Die Entscheidung für den Prüfungsweg ist endgültig. Antragstellende sollten sie daher nach sorgfältiger Prüfung der Unterlagen treffen.",
    "id": 27
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wofür ist die Berufserlaubnis nach § 10 der Bundesärzteordnung gedacht?",
    "options": {
      "A": "Für eine befristete ärztliche Tätigkeit, sie ersetzt die Approbation nicht",
      "B": "Für die Ausübung der Heilkunde ohne Einschränkung im ganzen Bundesgebiet",
      "C": "Für die Teilnahme an der Kenntnisprüfung als Zulassungsnachweis",
      "D": "Für eine unbefristete selbstständige Tätigkeit mit voller Niederlassung"
    },
    "answer": "A",
    "explanation": "Die Berufserlaubnis gestattet eine befristete und eingeschränkte Tätigkeit. Sie ist keine Approbation und keine Voraussetzung der Prüfung.",
    "id": 28
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Rolle spielt die Fachsprachprüfung im Verfahren?",
    "options": {
      "A": "Sie ist ein Teil der Kenntnisprüfung und wird in Teil 1 bewertet",
      "B": "Sie ist eine eigene Hürde auf Niveau C1 Medizin, getrennt von der Kenntnisprüfung",
      "C": "Sie entfällt, wenn die Kenntnisprüfung bestanden wird",
      "D": "Sie wird durch das Gesundheitsamt abgenommen und ersetzt die Kommission der Kenntnisprüfung"
    },
    "answer": "B",
    "explanation": "Die Fachsprachprüfung liegt bei der Ärztekammer und prüft die ärztliche Kommunikation auf Niveau C1. Sie ist ein eigener Nachweis neben der Kenntnisprüfung.",
    "id": 29
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Eine Kandidatin hat die Kenntnisprüfung nicht bestanden. Welche Wahl hat sie nach dem Bescheid?",
    "options": {
      "A": "Sie kann den Nichtbestehensbescheid durch Zahlung einer Gebühr ändern",
      "B": "Sie kann die Prüfung wiederholen oder den Antrag zurücknehmen",
      "C": "Sie kann stattdessen ein Gutachten zur Gleichwertigkeit einreichen",
      "D": "Sie muss die Prüfung innerhalb von sieben Tagen wiederholen"
    },
    "answer": "B",
    "explanation": "Bei Nichtbestehen ergeht ein Bescheid, danach entscheidet die Kandidatin über Wiederholung oder Rücknahme des Antrags.",
    "id": 30
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Kosten kommen zur Prüfungsgebühr gesondert hinzu?",
    "options": {
      "A": "Die Gebühr für den eingesetzten Simulationspatienten",
      "B": "Die Gebühr für den Prüfungsbericht",
      "C": "Die Gebühr für die Ladung zum Termin",
      "D": "Die Gebühr für die Erteilung der Approbation"
    },
    "answer": "D",
    "explanation": "Die Prüfungsgebühr deckt die Prüfung. Die Approbation wird nach bestandener Prüfung gesondert gebührenpflichtig erteilt.",
    "id": 31
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wie ist der Ablauf des Prüfungsgesprächs (Teil 2) gegliedert?",
    "options": {
      "A": "Zuerst ein Sprachtest, danach die Beurteilung des Zeugnisses",
      "B": "Zuerst Rechtsfragen, danach eine schriftliche Fallbearbeitung über zwei Stunden",
      "C": "Zuerst Fragen zur eigenen Patientenvorstellung, dann fächerübergreifende praktische Aufgaben zu wichtigen Krankheitsbildern",
      "D": "Zuerst eine Gruppendiskussion mit anderen Kandidaten, danach die Vorstellung des Berichts durch die Kommission"
    },
    "answer": "C",
    "explanation": "Das Gespräch knüpft an den eigenen Fall an und weitet sich dann auf mehrere Fächer aus. Es bleibt mündlich.",
    "id": 32
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Wer übernimmt in der Patientenvorstellung die Rolle des Patienten?",
    "options": {
      "A": "Ein Mitglied der Prüfungskommission",
      "B": "Ein anderer Antragsteller der Gruppe",
      "C": "Ein geschulter Simulationspatient",
      "D": "Ein Patient der Station mit realer Erkrankung"
    },
    "answer": "C",
    "explanation": "Zugewiesen wird ein geschulter Simulationspatient, damit alle unter vergleichbaren Bedingungen geprüft werden.",
    "id": 33
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Was wird in Teil 1 der Prüfung unter Aufsicht durchgeführt?",
    "options": {
      "A": "Ein Gespräch zu rechtlichen Fragen",
      "B": "Eine schriftliche Klausur über Innere Medizin und Chirurgie mit Fallbeispielen",
      "C": "Eine Operation am Modell mit Bewertung der Technik",
      "D": "Anamnese und körperliche Untersuchung am Simulationspatienten"
    },
    "answer": "D",
    "explanation": "Die Prüfenden beobachten Anamnese und Untersuchung. Danach schreibt die Kandidatin den Bericht, der später mitbewertet wird.",
    "id": 34
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "In welcher Sprache wird die Kenntnisprüfung abgelegt?",
    "options": {
      "A": "In der Muttersprache mit Dolmetscher der Kommission",
      "B": "In Deutsch, die Bewertung der Sprache erfolgt jedoch nicht",
      "C": "In deutscher Sprache",
      "D": "In Englisch oder Deutsch nach Wahl der Antragstellenden"
    },
    "answer": "C",
    "explanation": "Die Prüfung findet auf Deutsch statt. Fachsprache und Kommunikation fließen deshalb in die Beurteilung ein.",
    "id": 35
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Für welche Antragstellenden ist der Weg über die Kenntnisprüfung gedacht?",
    "options": {
      "A": "Für Absolventen deutscher Medizinischer Fakultäten nach dem Staatsexamen",
      "B": "Für Medizinstudierende vor dem Praktischen Jahr",
      "C": "Für Ärzte mit Abschluss in einem EU-Mitgliedstaat bei festgestellter Gleichwertigkeit der Ausbildung",
      "D": "Für Ärzte mit Drittstaatsabschluss und wesentlichen Unterschieden zur deutschen Ausbildung"
    },
    "answer": "D",
    "explanation": "Der Weg betrifft Abschlüsse aus Drittstaaten, deren Ausbildung wesentlich abweicht. Deutsche Absolventen und EU-Abschlüsse folgen anderen Verfahren.",
    "id": 36
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Was kann die Behörde im Bescheid zusätzlich zu Innerer Medizin und Chirurgie festlegen?",
    "options": {
      "A": "Ein weiteres Fach oder einen Querschnittsbereich",
      "B": "Eine gesonderte mündliche Prüfung vor dem Gesundheitsamt",
      "C": "Eine verlängerte Probezeit in einer Klinik von einem Jahr",
      "D": "Eine zusätzliche schriftliche Hausarbeit zur Fachsprache"
    },
    "answer": "A",
    "explanation": "Der Bescheid kann den Prüfungsstoff um ein Fach oder einen Querschnittsbereich erweitern. Das richtet sich nach den festgestellten Unterschieden.",
    "id": 37
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Welche Pflicht hat der Vorsitzende der Prüfungskommission nach § 37 Absatz 4 ÄApprO?",
    "options": {
      "A": "Er hört zu und verkündet das Ergebnis der Kommission",
      "B": "Er muss selbst prüfen und nicht nur die Sitzung leiten",
      "C": "Er prüft erst ab dem zweiten Wiederholungsversuch mit",
      "D": "Er prüft die Rechtsfragen"
    },
    "answer": "B",
    "explanation": "Der Vorsitzende ist Mitglied der Kommission und beteiligt sich aktiv an der Prüfung. Er ist nicht auf eine reine Leitungsrolle beschränkt.",
    "id": 38
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Ein Kandidat soll im Bericht seine Überlegungen zur voraussichtlichen Entwicklung der Erkrankung darstellen. Welcher Berichtsteil ist gemeint?",
    "options": {
      "A": "Die Epikrise",
      "B": "Die Anamnese",
      "C": "Die Prognose",
      "D": "Der Behandlungsplan"
    },
    "answer": "C",
    "explanation": "Die Prognose beschreibt die erwartete Entwicklung. Die Epikrise fasst den Verlauf rückblickend zusammen, der Behandlungsplan benennt die geplanten Maßnahmen.",
    "id": 39
  },
  {
    "domain": "verfahren_rechtsgrundlagen",
    "question": "Eine Kandidatin schreibt im Bericht eine kritische Zusammenfassung von Verlauf, Bewertung der Befunde und Empfehlung. Welcher Berichtsteil ist gemeint?",
    "options": {
      "A": "Die Epikrise",
      "B": "Die Anamnese",
      "C": "Die Prognose",
      "D": "Der Behandlungsplan"
    },
    "answer": "A",
    "explanation": "Die Epikrise ist die zusammenfassende ärztliche Bewertung von Verlauf und Befunden. Sie verbindet die Teile und ersetzt sie nicht.",
    "id": 40
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Arzt eröffnet das Gespräch mit einer Patientin im Prüfungsraum. Welcher Satz ist eine offene Einstiegsfrage?",
    "options": {
      "A": "Was führt Sie heute zu uns und wie kann ich Ihnen helfen?",
      "B": "Haben Sie seit gestern Schmerzen im Bauch, ja oder nein?",
      "C": "Sie haben doch bestimmt wieder zu viel gegessen, oder?",
      "D": "Seit wann haben Sie Fieber über 38 Grad?"
    },
    "answer": "A",
    "explanation": "Offene Fragen lassen den Patienten frei erzählen. Ja-nein-Fragen, Suggestivfragen und sehr enge Fragen sind für den Einstieg weniger geeignet.",
    "id": 41
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Frage ist eine Suggestivfrage?",
    "options": {
      "A": "Wie nehmen Sie Ihre Tabletten im Alltag ein?",
      "B": "Sie nehmen Ihre Tabletten doch regelmäßig ein, nicht wahr?",
      "C": "Welche Tabletten nehmen Sie derzeit ein?",
      "D": "Gab es Tage, an denen Sie die Einnahme vergessen haben?"
    },
    "answer": "B",
    "explanation": "Eine Suggestivfrage legt die erwartete Antwort nahe und verfälscht die Anamnese. Neutrale offene Formulierungen sind besser.",
    "id": 42
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Was gehört zur Sozialanamnese?",
    "options": {
      "A": "Frühere Operationen, Krankenhausaufenthalte und Impfstatus",
      "B": "Beruf, Wohnsituation, Familienstand, Alkohol- und Nikotinkonsum",
      "C": "Aktuelle Medikamente einschließlich frei verkäuflicher Präparate",
      "D": "Erkrankungen der Eltern und Geschwister, Todesursachen"
    },
    "answer": "B",
    "explanation": "Zur Sozialanamnese zählen Lebens- und Arbeitsumstände sowie Genussmittel. Operationen gehören zur Vorgeschichte, Medikamente zur Medikamentenanamnese, Erkrankungen der Verwandten zur Familienanamnese.",
    "id": 43
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient raucht seit 20 Jahren 1,5 Päckchen pro Tag. Wie viele Packungsjahre ergibt das?",
    "options": {
      "A": "20 Packungsjahre",
      "B": "15 Packungsjahre",
      "C": "40 Packungsjahre",
      "D": "30 Packungsjahre"
    },
    "answer": "D",
    "explanation": "Packungsjahre werden aus Päckchen pro Tag mal Jahre berechnet: 1,5 mal 20 ergibt 30. Der Wert dient der Risikoabschätzung zum Beispiel für das Bronchialkarzinom.",
    "id": 44
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient trinkt täglich zwei Flaschen Bier mit je 0,5 l und 5 Volumenprozent Alkohol. Wie viel reinen Alkohol nimmt er ungefähr auf (Dichte 0,8 g/ml)?",
    "options": {
      "A": "Rund 80 g reinen Alkohol pro Tag",
      "B": "Rund 20 g reinen Alkohol pro Tag",
      "C": "Rund 40 g reinen Alkohol pro Tag",
      "D": "Rund 10 g reinen Alkohol pro Tag"
    },
    "answer": "C",
    "explanation": "Ein Liter Bier mit 5 Volumenprozent enthält 50 ml Alkohol, das sind 40 g bei einer Dichte von 0,8. Eine Flasche enthält also etwa 20 g.",
    "id": 45
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Frage gehört zum CAGE-Fragebogen?",
    "options": {
      "A": "Haben Sie in den letzten Monaten Gewicht verloren?",
      "B": "Haben Sie Beschwerden beim Wasserlassen bemerkt?",
      "C": "Haben Sie in der Familie Fälle von Darmkrebs?",
      "D": "Haben Sie morgens als Erstes Alkohol getrunken?"
    },
    "answer": "D",
    "explanation": "CAGE steht für Cut down, Annoyed, Guilty und Eye-opener. Der Eye-opener bezeichnet das Trinken am Morgen und ist ein Hinweis auf Abhängigkeit.",
    "id": 46
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Angabe gehört zur B-Symptomatik bei einem Lymphom?",
    "options": {
      "A": "Fieber, Nachtschweiß und starker Gewichtsverlust",
      "B": "Husten, Auswurf und Atemnot über zehn Tage",
      "C": "Bauchschmerz, Übelkeit und Durchfall nach Reisen",
      "D": "Kopfschmerz, Lichtscheu und Nackensteifigkeit am Morgen"
    },
    "answer": "A",
    "explanation": "Die B-Symptome sind Fieber über 38 Grad, Nachtschweiß und ungewollter Gewichtsverlust. Sie beeinflussen Stadium und Therapie.",
    "id": 47
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient wog vor vier Monaten 80 kg und wiegt heute 70 kg. Wie hoch ist der Gewichtsverlust?",
    "options": {
      "A": "8 Prozent, was noch unauffällig ist",
      "B": "10 Prozent, was genau der Grenze entspricht",
      "C": "12,5 Prozent, was ein B-Symptom darstellt",
      "D": "15 Prozent, was einen Notfall bedeutet"
    },
    "answer": "C",
    "explanation": "Zehn Kilogramm von 80 sind 12,5 Prozent in vier Monaten. Das überschreitet die Grenze von zehn Prozent in sechs Monaten.",
    "id": 48
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient mit Gelbfärbung der Haut berichtet seit zwei Wochen über Juckreiz. Welche Fragen sind zur Einordnung besonders wichtig?",
    "options": {
      "A": "Nach Sehstörungen, Ohrgeräuschen und Schwindel beim Aufstehen",
      "B": "Nach Stuhlfarbe, Urinfarbe, Oberbauchschmerz und Alkohol",
      "C": "Nach Schluckbeschwerden, Heiserkeit und Nachtschweiß",
      "D": "Nach Gelenkschmerzen, Morgensteifigkeit und Hautausschlag am Gesicht"
    },
    "answer": "B",
    "explanation": "Heller Stuhl und dunkler Urin sprechen für eine Cholestase. Alkohol, Medikamente und Schmerzen helfen, zwischen Leber, Gallenwegen und Pankreas zu unterscheiden.",
    "id": 49
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein 66-jähriger Patient soll eine Koloskopie mit Biopsien erhalten. Welche Anamnesefrage ist vorher besonders wichtig?",
    "options": {
      "A": "Die Frage nach Zahnbehandlungen in den letzten Jahren",
      "B": "Die Frage nach Gerinnungshemmern wie Marcumar",
      "C": "Die Frage nach der Häufigkeit von Kopfschmerzen",
      "D": "Die Frage nach dem Impfstatus gegen die saisonale Grippe"
    },
    "answer": "B",
    "explanation": "Antikoagulation beeinflusst das Blutungsrisiko und muss vor einem Eingriff geklärt werden. Die Einnahme wird gegebenenfalls pausiert.",
    "id": 50
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Eine Patientin berichtet, sie sei gegen Penicillin allergisch. Welche Nachfrage ist hilfreich?",
    "options": {
      "A": "Wie viele Tabletten haben Sie damals eingenommen?",
      "B": "Welche Farbe hatte die Verpackung des Antibiotikums?",
      "C": "Welche Reaktion trat auf und wann?",
      "D": "Haben Ihre Nachbarn dieselbe Reaktion erlebt?"
    },
    "answer": "C",
    "explanation": "Art und Schwere der Reaktion unterscheiden eine echte Allergie von einer Unverträglichkeit. Das beeinflusst die Antibiotikawahl.",
    "id": 51
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein 45-jähriger Patient berichtet, sein Vater habe mit 48 Jahren ein Kolonkarzinom gehabt. Was folgt aus dieser Familienanamnese?",
    "options": {
      "A": "Eine Vorsorge ist erst ab dem 70. Lebensjahr empfehlenswert",
      "B": "Eine frühere und intensivere Darmkrebsvorsorge ist zu erwägen",
      "C": "Eine Vorsorge erübrigt sich, da Darmkrebs nicht erblich ist",
      "D": "Eine Vorsorge wird bei Beschwerden im Alter über 60 durchgeführt"
    },
    "answer": "B",
    "explanation": "Verwandte ersten Grades mit Kolonkarzinom in jungem Alter erhöhen das Risiko deutlich. Eine Koloskopie wird früher als im Normalfall empfohlen.",
    "id": 52
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient kommt mit Fieber und Durchfall aus einem Urlaub zurück. Welche Anamnesefrage ist besonders relevant?",
    "options": {
      "A": "Wie viele Mahlzeiten pro Tag üblicherweise gegessen werden?",
      "B": "Ob in der Familie Allergien bekannt sind?",
      "C": "Welche Länder wurden wann bereist?",
      "D": "Welche Schmerzmittel bei Kopfschmerz gelegentlich eingenommen werden?"
    },
    "answer": "C",
    "explanation": "Die Reiseanamnese lenkt den Verdacht auf Erreger wie Salmonellen, Amöben oder Malaria. Reiseziel und Zeitraum sind entscheidend.",
    "id": 53
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Was bedeutet das erste S in der Schmerzanamnese nach dem Schema SOCRATES?",
    "options": {
      "A": "Severity, also die Stärke des Schmerzes",
      "B": "Sensation, also das Gefühl auf der Haut",
      "C": "Sleep, also die Schlafstörung durch Schmerz",
      "D": "Site, also die Lokalisation des Schmerzes"
    },
    "answer": "D",
    "explanation": "SOCRATES steht für Site, Onset, Character, Radiation, Associations, Time course, Exacerbating und Relieving factors sowie Severity. Das erste S ist die Lokalisation, das letzte die Intensität.",
    "id": 54
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welcher Buchstabe steht in der Schmerzanamnese nach OPQRST für den zeitlichen Verlauf?",
    "options": {
      "A": "Der Buchstabe O für Onset",
      "B": "Der Buchstabe Q für Quality",
      "C": "Der Buchstabe T für Time",
      "D": "Der Buchstabe S für Severity"
    },
    "answer": "C",
    "explanation": "OPQRST steht für Onset, Provocation, Quality, Region und Radiation, Severity sowie Time. T beschreibt Dauer und Verlauf.",
    "id": 55
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient beschreibt wellenförmige, krampfartige Bauchschmerzen mit Erbrechen und Stuhlverhalt. An welche Ursache ist zuerst zu denken?",
    "options": {
      "A": "An eine Hohlorganobstruktion wie einen Ileus",
      "B": "An eine Entzündung der Haut wie Erysipel",
      "C": "An eine Muskelzerrung der Bauchwand",
      "D": "An eine Neuralgie der Interkostalnerven"
    },
    "answer": "A",
    "explanation": "Kolikartige Schmerzen entstehen durch die Peristaltik gegen ein Hindernis. Erbrechen und Stuhlverhalt unterstützen den Verdacht auf Ileus.",
    "id": 56
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Eine Patientin hat Schmerzen im rechten Oberbauch, die in die rechte Schulter ausstrahlen. Woran ist zu denken?",
    "options": {
      "A": "An eine Nierenkolik der linken Seite",
      "B": "An eine Divertikulitis des Sigmas",
      "C": "An eine Gastritis mit Schmerzen im linken Oberbauch",
      "D": "An eine Gallenblasenerkrankung"
    },
    "answer": "D",
    "explanation": "Der Nervus phrenicus vermittelt Reizungen des Zwerchfells in die Schulter. Bei Cholezystitis ist diese Ausstrahlung typisch.",
    "id": 57
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Anforderung stellt § 630e BGB an die Aufklärung?",
    "options": {
      "A": "Sie erfolgt schriftlich durch ein Merkblatt ohne Gespräch am Tag des Eingriffs",
      "B": "Sie erfolgt durch einen Pflegedienst am Krankenbett kurz vor dem Eingriff",
      "C": "Sie erfolgt durch den Patienten selbst mithilfe eines Videos im Internet",
      "D": "Sie erfolgt mündlich, rechtzeitig vor der Maßnahme und für den Patienten verständlich"
    },
    "answer": "D",
    "explanation": "Das Gespräch führt der Behandelnde oder eine Person mit entsprechender Ausbildung. Unterlagen ergänzen das Gespräch, ersetzen es aber nicht.",
    "id": 58
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Der Patient hat einen Aufklärungsbogen unterschrieben. Welche Pflicht besteht nach § 630e BGB zusätzlich?",
    "options": {
      "A": "Der Patient muss den Bogen binnen einer Woche zurückgeben",
      "B": "Der Patient erhält Abschriften der unterzeichneten Unterlagen",
      "C": "Der Patient muss eine zweite Unterschrift bei einem Notar leisten",
      "D": "Der Patient muss den Bogen erneut mit den Angehörigen besprechen"
    },
    "answer": "B",
    "explanation": "Die Abschrift gehört zu den Patientenrechten. Sie hilft dem Patienten, das Gespräch nachzuvollziehen.",
    "id": 59
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient sagt ausdrücklich, er wolle auf eine Aufklärung über Risiken der Untersuchung verzichten. Wie ist das zu bewerten?",
    "options": {
      "A": "Der Verzicht ist unwirksam, da eine Aufklärung vorgeschrieben ist",
      "B": "Der Verzicht ist gültig, wenn die Angehörigen zustimmen",
      "C": "Der Verzicht ist gültig, wenn die Pflegekraft ihn bestätigt",
      "D": "Der Verzicht ist gültig, wenn er ausdrücklich erklärt und dokumentiert wird"
    },
    "answer": "D",
    "explanation": "Der Patient kann auf Aufklärung verzichten, der Verzicht ist eine Willenserklärung und wird festgehalten. Die Pflicht zur Einwilligung bleibt bestehen.",
    "id": 60
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein bewusstloser Patient mit akutem Abdomen wird eingeliefert, ein Betreuer ist nicht erreichbar, der Eingriff ist dringlich. Worauf stützt sich die Behandlung?",
    "options": {
      "A": "Auf die Zustimmung des behandelnden Arztes ohne Patientenbezug",
      "B": "Auf die Unterschrift einer beliebigen Begleitperson im Wartezimmer",
      "C": "Auf den mutmaßlichen Willen des Patienten",
      "D": "Auf das Einverständnis der Krankenkasse nach Antrag"
    },
    "answer": "C",
    "explanation": "Im Notfall wird nach dem mutmaßlichen Willen gehandelt, soweit eine Einwilligung nicht rechtzeitig eingeholt werden kann. Die Behandlung wird so früh wie möglich mit dem Betreuer besprochen.",
    "id": 61
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein 15-jähriger Patient soll aufgeklärt werden. Wer entscheidet über die Einwilligung?",
    "options": {
      "A": "Die Einsichts- und Urteilsfähigkeit des Jugendlichen",
      "B": "Maßgeblich ist das Alter, da erst ab 18 Jahren eine Einwilligung möglich ist",
      "C": "Maßgeblich ist der Wunsch der Lehrer, die den Jugendlichen kennen",
      "D": "Maßgeblich ist die Entscheidung der Krankenkasse nach Kosten"
    },
    "answer": "A",
    "explanation": "Bei Minderjährigen entscheidet je nach Eingriff der Reifegrad. Bei schweren Eingriffen werden die Sorgeberechtigten einbezogen.",
    "id": 62
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient spricht kaum Deutsch. Wer sollte für das Aufklärungsgespräch übersetzen?",
    "options": {
      "A": "Ein professioneller Dolmetscher mit Schweigepflicht",
      "B": "Das zehnjährige Kind des Patienten, das gut Deutsch spricht",
      "C": "Ein zufällig anwesender Besucher von Nebenzimmer",
      "D": "Die Reinigungskraft, die dieselbe Sprache beherrscht"
    },
    "answer": "A",
    "explanation": "Professionelle Dolmetscher übersetzen vollständig und neutral. Kinder und Zufallsdolmetscher können Inhalte verfälschen oder überfordert sein.",
    "id": 63
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Die Tochter einer Patientin fragt am Krankenbett nach den Befunden, während die Patientin wach und ansprechbar ist. Wie verhält sich der Arzt?",
    "options": {
      "A": "Er holt zuvor die Zustimmung der Patientin ein, bevor er Auskunft gibt",
      "B": "Er informiert die Tochter, da Angehörige ein Recht auf Auskunft haben",
      "C": "Er verweigert ein Gespräch, auch wenn die Patientin zustimmt",
      "D": "Er gibt die Information an die Nachbarin im Zimmer weiter"
    },
    "answer": "A",
    "explanation": "Die ärztliche Schweigepflicht gilt auch gegenüber Angehörigen. Mit Einwilligung der Patientin darf der Arzt Auskunft geben.",
    "id": 64
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "In welcher Reihenfolge wird das Abdomen körperlich untersucht?",
    "options": {
      "A": "Palpation, Perkussion, Auskultation, Inspektion",
      "B": "Perkussion, Palpation, Inspektion, Auskultation",
      "C": "Inspektion, Auskultation, Perkussion, Palpation",
      "D": "Auskultation, Palpation, Inspektion, Perkussion"
    },
    "answer": "C",
    "explanation": "Beim Abdomen wird die Auskultation vor Perkussion und Palpation durchgeführt, weil Berührung die Darmgeräusche verändern kann.",
    "id": 65
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Wie beginnt eine strukturierte körperliche Untersuchung am Simulationspatienten?",
    "options": {
      "A": "Mit der Palpation des schmerzhaften Bereichs ohne Ankündigung",
      "B": "Mit der Anordnung einer Computertomografie vor dem Gespräch",
      "C": "Mit der Frage nach der Zahlungsart der Behandlung",
      "D": "Mit Vorstellung, Händedesinfektion und Einverständnis"
    },
    "answer": "D",
    "explanation": "Zur guten Praxis gehören Vorstellung, Hygiene, Information und Einverständnis. Untersuchungsschritte werden angekündigt.",
    "id": 66
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Funktion hat das Zusammenfassen im Arztgespräch?",
    "options": {
      "A": "Es prüft das Verständnis und ordnet die Informationen",
      "B": "Es ersetzt die körperliche Untersuchung und spart Zeit",
      "C": "Es beendet das Gespräch, sobald der Patient widerspricht",
      "D": "Es dient der Abrechnung nach Gebührenordnung"
    },
    "answer": "A",
    "explanation": "Eine kurze Zusammenfassung zeigt dem Patienten, dass er verstanden wurde, und deckt Missverständnisse auf.",
    "id": 67
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Wie wird die Teach-back-Methode angewendet?",
    "options": {
      "A": "Der Arzt wiederholt die Information dreimal in gleicher Formulierung",
      "B": "Der Patient wiederholt das Erklärte mit eigenen Worten",
      "C": "Der Arzt überlässt dem Patienten ein Lehrbuch zum Selbststudium",
      "D": "Der Arzt bittet die Angehörigen, den Befund zu erklären"
    },
    "answer": "B",
    "explanation": "Mit Teach-back wird geprüft, ob der Arzt gut erklärt hat. Die Methode verbessert Verständnis und Therapietreue.",
    "id": 68
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Der Befund lautet Hämatochezie. Welche Formulierung ist für den Patienten verständlich?",
    "options": {
      "A": "Sie haben eine Hämatochezie im Sinne einer Enterorrhagie",
      "B": "Sie haben eine unspezifische gastrointestinale Symptomatik",
      "C": "Sie haben ein Blutungsereignis im unteren Verdauungstrakt unklarer Genese",
      "D": "Sie haben frisches, hellrotes Blut im Stuhl"
    },
    "answer": "D",
    "explanation": "Fachbegriffe werden in verständliche Sprache übersetzt. Für die Dokumentation und den Bericht bleibt der Fachbegriff richtig.",
    "id": 69
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Eine Patientin beginnt zu weinen, nachdem sie die Diagnose Pankreaskarzinom erfahren hat. Welche Reaktion ist angemessen?",
    "options": {
      "A": "Eine Pause lassen, die Emotion benennen und Unterstützung anbieten",
      "B": "Direkt mit der Aufzählung der Chemotherapien fortfahren",
      "C": "Das Thema wechseln und über das Wetter sprechen",
      "D": "Den Raum verlassen, um sie für sich zu lassen"
    },
    "answer": "A",
    "explanation": "Nach SPIKES und NURSE werden Gefühle wahrgenommen und benannt. Erst danach wird über das weitere Vorgehen gesprochen.",
    "id": 70
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welcher Schritt steht im SPIKES-Protokoll an erster Stelle?",
    "options": {
      "A": "Setting, also ein ruhiger, ungestörter Rahmen",
      "B": "Strategy, also die Planung der weiteren Behandlung",
      "C": "Knowledge, also die Mitteilung der Diagnose",
      "D": "Emotions, also der Umgang mit den Gefühlen"
    },
    "answer": "A",
    "explanation": "SPIKES beginnt mit dem Setting. Danach folgen Perception, Invitation, Knowledge, Emotions und Strategy sowie Summary.",
    "id": 71
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Was bedeutet das P im SPIKES-Protokoll?",
    "options": {
      "A": "Perception, also die Wahrnehmung des Patienten",
      "B": "Prognosis, also die Mitteilung der Überlebenszeit",
      "C": "Palliation, also der Beginn der Schmerztherapie",
      "D": "Prevention, also die Planung der Vorsorge"
    },
    "answer": "A",
    "explanation": "Der Arzt fragt, was der Patient über seine Krankheit schon weiß. So kann er die Aufklärung an das Vorwissen anpassen.",
    "id": 72
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Was bedeutet das I im SPIKES-Protokoll?",
    "options": {
      "A": "Information, also die Mitteilung aller Laborwerte",
      "B": "Intervention, also der Beginn der Therapie",
      "C": "Invitation, also der Informationswunsch",
      "D": "Isolation, also die Trennung vom Angehörigen"
    },
    "answer": "C",
    "explanation": "Patienten haben unterschiedliche Informationsbedürfnisse. Der Arzt klärt zuvor, was und wie viel gewünscht wird.",
    "id": 73
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Wie wird eine schlechte Nachricht eingeleitet?",
    "options": {
      "A": "Mit einem Ankündigungssatz wie: Leider habe ich keine guten Nachrichten für Sie",
      "B": "Mit der Mitteilung der Diagnose ohne Vorwarnung gleich zu Beginn des Gesprächs",
      "C": "Mit einer Aufzählung aller Nebenwirkungen der Therapie",
      "D": "Mit einem Scherz zur Auflockerung der Situation"
    },
    "answer": "A",
    "explanation": "Ein Warnschuss bereitet den Patienten auf die Nachricht vor. Danach wird klar, verständlich und in kurzen Sätzen informiert.",
    "id": 74
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Eine Patientin erhält die Diagnose Magenkarzinom. Welche Aussage zur Prognose ist im Gespräch angemessen?",
    "options": {
      "A": "Eine exakte Überlebenszeit in Monaten, ohne Vorbehalt",
      "B": "Ehrlich, in Spannbreiten und mit Empathie",
      "C": "Eine Beschwichtigung, dass alles gut ausgehen wird",
      "D": "Eine Weigerung, über die Prognose zu sprechen"
    },
    "answer": "B",
    "explanation": "Prognosen sind unsicher und werden als Spannbreiten vermittelt. Ehrlichkeit mit Empathie stärkt das Vertrauen.",
    "id": 75
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Eine Patientin ist nach einem Schlaganfall nicht ansprechbar. Welche Information aus der Fremdanamnese ist am wichtigsten?",
    "options": {
      "A": "Die Dauer der bekannten Hypertonie",
      "B": "Der Zeitpunkt der letzten Mahlzeit",
      "C": "Der Zeitpunkt der letzten Grippeimpfung",
      "D": "Der Zeitpunkt der letzten Symptomfreiheit"
    },
    "answer": "D",
    "explanation": "Der Zeitpunkt der letzten Symptomfreiheit bestimmt, ob eine Lyse oder Thrombektomie noch möglich ist. Weitere wichtige Punkte sind Antikoagulation und Vorerkrankungen.",
    "id": 76
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient berichtet, er nehme seine Medikamente nicht regelmäßig. Welche Reaktion fördert die Offenheit?",
    "options": {
      "A": "Ein Vorwurf, dass dies unverantwortlich sei",
      "B": "Eine nicht wertende Nachfrage nach den Gründen",
      "C": "Ein Hinweis, dass dann kein Behandlungsanspruch mehr bestehe",
      "D": "Ein Abbruch des Gesprächs mit Hinweis auf die Hausordnung"
    },
    "answer": "B",
    "explanation": "Wer sich nicht verurteilt fühlt, spricht offener über Probleme mit der Therapie. Gründe wie Nebenwirkungen oder Kosten lassen sich dann lösen.",
    "id": 77
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Eine Patientin wünscht, dass die Untersuchung des Abdomens durch eine Ärztin erfolgt. Wie ist das zu handhaben?",
    "options": {
      "A": "Der Wunsch wird ignoriert, weil Ärzte nicht wählen lassen",
      "B": "Der Wunsch wird nach Möglichkeit respektiert",
      "C": "Die Untersuchung wird abgebrochen und die Patientin entlassen",
      "D": "Die Untersuchung erfolgt ohne Ankündigung während des Gesprächs"
    },
    "answer": "B",
    "explanation": "Kulturelle und persönliche Bedürfnisse werden beachtet. Eine Begleitperson als Chaperon schützt beide Seiten.",
    "id": 78
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Arzt klärt über eine Chemotherapie bei kolorektalem Karzinom auf. Welche Inhalte gehören nach § 630e BGB zur Aufklärung?",
    "options": {
      "A": "Die Dauer der Behandlung und die Kosten für den Patienten",
      "B": "Der Name des Präparats und die Dosis in Milligramm",
      "C": "Art, Risiken, Erfolgsaussichten und Alternativen der Behandlung",
      "D": "Die Erfolgsaussichten, aber keine Risiken, um Ängste zu vermeiden"
    },
    "answer": "C",
    "explanation": "Auch die Alternative, zum Beispiel keine Behandlung, wird erklärt, wenn mehrere Wege medizinisch vertretbar sind. Der Patient soll eine fundierte Entscheidung treffen können.",
    "id": 79
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Wie sind Eintragungen in der Patientenakte nach § 630f BGB zu behandeln?",
    "options": {
      "A": "Sie erfolgen am Monatsende, und Änderungen dürfen den Text überschreiben",
      "B": "Sie erfolgen zeitnah, und Änderungen müssen den ursprünglichen Inhalt erkennbar lassen",
      "C": "Sie erfolgen mündlich, und eine schriftliche Fassung ist nicht nötig",
      "D": "Sie erfolgen durch den Patienten selbst, und der Arzt unterschreibt später"
    },
    "answer": "B",
    "explanation": "Die Dokumentation wird zeitnah geführt. Berichtigungen sind erlaubt, solange der ursprüngliche Inhalt erkennbar bleibt und Zeitpunkt der Änderung ersichtlich ist.",
    "id": 80
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Wie ist die Vorstellung eines Patienten in der Prüfung sinnvoll aufgebaut?",
    "options": {
      "A": "Zuerst die Therapie, dann die Hauptbeschwerde und zuletzt der Name",
      "B": "Alter, Beschwerde, Anamnese, Vorgeschichte, Befund, Diagnose, Plan",
      "C": "Zuerst die Laborwerte, dann die Familie, danach das Wetter",
      "D": "Zuerst die Kosten, dann der Befund, ohne Diagnose und Plan"
    },
    "answer": "B",
    "explanation": "Eine klare Struktur zeigt ärztliches Denken. Sie erleichtert der Kommission, den Fall nachzuvollziehen.",
    "id": 81
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient berichtet über Teerstuhl und Bluterbrechen. Welche gezielte Anschlussfrage ist sinnvoll?",
    "options": {
      "A": "Nach Reisen in die Tropen und Insektenstichen",
      "B": "Nach Kopfverletzungen und Sehstörungen",
      "C": "Nach NSAR, Alkohol und Antikoagulation",
      "D": "Nach Gelenkbeschwerden und Hautausschlägen"
    },
    "answer": "C",
    "explanation": "Das Bild spricht für eine obere gastrointestinale Blutung. NSAR, Alkohol, Ulkus und Gerinnungshemmer sind wichtige Risikofaktoren.",
    "id": 82
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient klagt über Kopfschmerz, Fieber und Nackensteifigkeit seit gestern. Welche Anamnesefrage ist zur Einordnung am wichtigsten?",
    "options": {
      "A": "Nach Lichtscheu, Bewusstsein und Hautveränderungen",
      "B": "Nach Durchfall und Erbrechen in den letzten Tagen",
      "C": "Nach Rückenschmerzen und früheren Bandscheibenvorfällen",
      "D": "Nach der Einnahme von Schmerzmitteln gegen Kopfschmerz"
    },
    "answer": "A",
    "explanation": "Fieber, Kopfschmerz und Nackensteifigkeit sind Alarmzeichen einer Meningitis. Petechien und Bewusstseinsstörung erhöhen die Dringlichkeit.",
    "id": 83
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Wie beendet der Arzt das Gespräch mit dem Patienten sinnvoll?",
    "options": {
      "A": "Mit einem abrupten Wechsel zum nächsten Patienten",
      "B": "Mit einer Verabschiedung ohne Hinweis auf das weitere Vorgehen",
      "C": "Mit dem Hinweis, dass die Fragen bei der Nachsorge geklärt werden",
      "D": "Mit einer Zusammenfassung, Raum für Fragen und Klärung der nächsten Schritte"
    },
    "answer": "D",
    "explanation": "Ein gutes Gesprächsende sichert das Verständnis und gibt Orientierung. Der Patient weiß danach, was als Nächstes passiert.",
    "id": 84
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Technik zeigt dem Patienten, dass seine Gefühle wahrgenommen werden?",
    "options": {
      "A": "Das Ablenken auf ein anderes Thema",
      "B": "Das Wiederholen der Diagnose in Fachsprache",
      "C": "Das Spiegeln des Gefühls der Patientin",
      "D": "Das Hinweisen auf die begrenzte Zeit des Arztes"
    },
    "answer": "C",
    "explanation": "Empathisches Spiegeln nach NURSE (Naming, Understanding, Respecting, Supporting, Exploring) stärkt die Beziehung. Es ersetzt keine Information, sondern ergänzt sie.",
    "id": 85
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Aussage zur Raucherentwöhnung nach dem 5-A-Schema ist richtig?",
    "options": {
      "A": "Es umfasst Ask, Admit, Ban, Cure und Discharge",
      "B": "Es umfasst Alert, Analyze, Apply, Arrest und Audit",
      "C": "Es umfasst Ask, Advise, Assess, Assist und Arrange",
      "D": "Es umfasst Allow, Alter, Avoid, Assume und Ask"
    },
    "answer": "C",
    "explanation": "Der Arzt fragt nach dem Rauchen, rät zum Aufhören, schätzt die Bereitschaft ein, unterstützt und vereinbart Folgekontakte.",
    "id": 86
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Frage klärt die Medikamentenanamnese am vollständigsten?",
    "options": {
      "A": "Nehmen Sie ein Medikament gegen Ihre Hauptbeschwerde ein?",
      "B": "Haben Sie schon einmal etwas aus der Apotheke gekauft?",
      "C": "Wann waren Sie zuletzt bei Ihrem Hausarzt?",
      "D": "Welche Mittel nehmen Sie ein, auch frei verkäufliche?"
    },
    "answer": "D",
    "explanation": "Frei verkäufliche Mittel wie Ibuprofen oder Johanniskraut verursachen Blutungen oder Interaktionen. Sie werden daher aktiv erfragt.",
    "id": 87
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Ein Patient mit Tumorerkrankung fragt, ob er sterben müsse. Wie reagiert der Arzt am besten?",
    "options": {
      "A": "Er nimmt die Frage ernst und antwortet ehrlich",
      "B": "Er sagt, darüber solle sich der Patient keine Gedanken machen",
      "C": "Er antwortet mit einer genauen Statistik zur Fünf-Jahres-Überlebensrate",
      "D": "Er verweist die Frage an die Angehörigen"
    },
    "answer": "A",
    "explanation": "Hinter der Frage steht oft Angst. Der Arzt erkundet, was den Patienten beschäftigt, und bleibt wahrhaftig.",
    "id": 88
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Aussage zur Anamnese bei bewusstseinsgetrübten Patienten stimmt?",
    "options": {
      "A": "Eine Anamnese ist nicht möglich, bis der Patient wieder spricht",
      "B": "Eine Fremdanamnese durch Angehörige oder Rettungsdienst",
      "C": "Eine Anamnese erfolgt durch Zufallsbefragung im Wartebereich",
      "D": "Eine Anamnese kann ohne Einholung weiterer Quellen als abgeschlossen gelten"
    },
    "answer": "B",
    "explanation": "Quellen wie Angehörige, Rettungsdienst, Hausarzt und Unterlagen liefern Vorerkrankungen, Medikamente und Ereignisablauf.",
    "id": 89
  },
  {
    "domain": "gespraechsfuehrung_anamnese",
    "question": "Welche Aussage zur Schweigepflicht gegenüber dem Dolmetscher im Gespräch trifft zu?",
    "options": {
      "A": "Der Dolmetscher darf Inhalte frei weitergeben, da er nicht Teil des Teams ist",
      "B": "Der Dolmetscher muss das Gespräch aufzeichnen und veröffentlichen",
      "C": "Der Dolmetscher entscheidet, welche Inhalte der Arzt erfährt",
      "D": "Auch der Dolmetscher ist zur Verschwiegenheit verpflichtet"
    },
    "answer": "D",
    "explanation": "Der Dolmetscher wird in den Behandlungsablauf einbezogen und zur Verschwiegenheit verpflichtet. Damit bleibt das Vertrauensverhältnis gewahrt.",
    "id": 90
  },
  {
    "domain": "bericht_epikrise",
    "question": "Ein Patient mit Child-Pugh B, Aszites und gelegentlichem Teerstuhl wird in der Prüfung vorgestellt. Welche Elemente muss der schriftliche Bericht nach der Prüfungsordnung enthalten?",
    "options": {
      "A": "Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise",
      "B": "Diagnose, Therapiekosten, Versicherungsstatus und Anamnese",
      "C": "Anamnese, Abrechnungsziffern, Zahlungsplan und Entlassungsdatum",
      "D": "Anamnese und Diagnose, während Prognose und Behandlungsplan mündlich im Prüfungsgespräch erfolgen"
    },
    "answer": "A",
    "explanation": "Nach § 37 Abs. 5 ÄApprO umfasst der schriftliche Bericht Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise. Verwaltungsangaben und Kosten gehören nicht dazu.",
    "id": 91
  },
  {
    "domain": "bericht_epikrise",
    "question": "Was beschreibt die Epikrise im ärztlichen Bericht?",
    "options": {
      "A": "Die Beschreibung der Aufnahmeformalitäten und der Station",
      "B": "Die wörtliche Wiedergabe aller Laborwerte in Tabellenform mit Referenzbereichen",
      "C": "Die zusammenfassende, begründende Bewertung des Krankheitsverlaufs",
      "D": "Die Aufzählung der Medikamente mit Handelsnamen und Preisen"
    },
    "answer": "C",
    "explanation": "Die Epikrise fasst Verlauf und Entscheidungen zusammen und begründet sie. Labortabellen und Formalien sind Teil der Dokumentation, aber nicht die Epikrise.",
    "id": 92
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welches Merkmal unterscheidet die Hauptdiagnose von einer Nebendiagnose?",
    "options": {
      "A": "Die Hauptdiagnose ist die Erkrankung mit der höchsten Nummer in der ICD-Klassifikation",
      "B": "Die Hauptdiagnose ist die zuerst gestellte Verdachtsdiagnose",
      "C": "Die Erkrankung, die nach Analyse hauptsächlich den Aufenthalt veranlasst hat",
      "D": "Die Hauptdiagnose ist die Erkrankung, die bereits am längsten besteht"
    },
    "answer": "C",
    "explanation": "Hauptdiagnose ist die nach Analyse veranlassende Erkrankung, unabhängig von Verdachtsdiagnose bei Aufnahme oder Dauer. Nebendiagnosen sind zusätzliche Erkrankungen mit Einfluss auf den Verlauf.",
    "id": 93
  },
  {
    "domain": "bericht_epikrise",
    "question": "Ein Patient wird wegen einer oberen GI-Blutung bei Ulcus duodeni stationär behandelt, zusätzlich besteht Diabetes mellitus. Wie sind die Diagnosen im Bericht zu ordnen?",
    "options": {
      "A": "Es wird die chronische Erkrankung als Hauptdiagnose dokumentiert, die akute Blutung als Nebendiagnose",
      "B": "Hauptdiagnose Ulcus duodeni mit Blutung, Nebendiagnose Diabetes mellitus",
      "C": "Beide Diagnosen als Hauptdiagnose ohne Gewichtung",
      "D": "Hauptdiagnose Diabetes mellitus, Nebendiagnose Ulcus duodeni"
    },
    "answer": "B",
    "explanation": "Der Aufnahmegrund bestimmt die Hauptdiagnose. Begleiterkrankungen werden als Nebendiagnosen genannt, wenn sie den Verlauf beeinflussen.",
    "id": 94
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wie wird im Bericht die Prognose sinnvoll formuliert?",
    "options": {
      "A": "Als begründete Einschätzung des voraussichtlichen Verlaufs",
      "B": "Als Wiederholung der Diagnose mit anderen Worten",
      "C": "Als sichere Vorhersage der Lebensdauer in Jahren nach Diagnosestellung",
      "D": "Als Aufzählung der Vorerkrankungen ohne Bewertung"
    },
    "answer": "A",
    "explanation": "Die Prognose ist eine begründete Einschätzung zu Verlauf, Heilungschance und Rückfallrisiko, bezogen auf Stadium, Alter, Komorbiditäten und Therapieansprechen.",
    "id": 95
  },
  {
    "domain": "bericht_epikrise",
    "question": "Der Behandlungsplan im Bericht eines Patienten mit akuter biliärer Pankreatitis sollte welche Elemente enthalten?",
    "options": {
      "A": "Eine Liste der behandelnden Ärzte ohne Maßnahmen",
      "B": "Eine allgemeine Aussage, dass der Patient gesund werden soll",
      "C": "Die Erklärung der Pankreasanatomie mit Lage der Gänge ohne Bezug zum Patienten",
      "D": "Konkrete Maßnahmen wie Flüssigkeit, Analgesie, Ernährungsaufbau und ERCP"
    },
    "answer": "D",
    "explanation": "Der Behandlungsplan benennt Maßnahmen, Prioritäten und Kontrollen. Er ist handlungsorientiert und patientenbezogen.",
    "id": 96
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Angabe gehört in die Medikamentenanamnese eines Berichts bei Verdacht auf eine NSAR-induzierte Blutung?",
    "options": {
      "A": "Medikamente, die der Patient als wichtig bezeichnet, mit Dosis und Dauer der Einnahme",
      "B": "Verschreibungspflichtige Präparate der letzten Wochen mit Dosis und Einnahmedauer",
      "C": "Name, Dosis, Dauer und Indikation aller Medikamente, auch rezeptfreier Schmerzmittel",
      "D": "Angaben sind bei GI-Blutung entbehrlich, wenn die Gastroskopie die Quelle zeigt und eine Therapie erfolgt"
    },
    "answer": "C",
    "explanation": "Rezeptfreie NSAR und ASS sind für die Blutungsursache entscheidend. Eine vollständige Medikamentenanamnese umfasst Dosis, Dauer und Indikation.",
    "id": 97
  },
  {
    "domain": "bericht_epikrise",
    "question": "Eine Patientin berichtet von Gewichtsverlust, Nachtschweiß und Lymphknotenschwellung. Wie gliedert der Bericht diese Anamnese am besten?",
    "options": {
      "A": "Als B-Symptomatik mit Zeitverlauf und Ausmaß",
      "B": "Als reine Diagnose Lymphom ohne Symptombeschreibung",
      "C": "Als Fließtext ohne zeitliche Angaben zu Beginn und Verlauf der Beschwerden",
      "D": "Als Aufzählung der Laborwerte ohne klinische Angaben"
    },
    "answer": "A",
    "explanation": "B-Symptome sind Fieber, Nachtschweiß und Gewichtsverlust. Der Bericht dokumentiert Beginn, Dauer und Ausmaß sowie relevante negative Befunde.",
    "id": 98
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wie sollte eine Differenzialdiagnose im Bericht dargestellt werden?",
    "options": {
      "A": "Als Liste möglichst vieler Erkrankungen ohne Wertung",
      "B": "Als bloße Aufzählung aller denkbaren Erkrankungen ohne Gewichtung oder Bezug zu den Befunden des Patienten",
      "C": "Als Aufzählung der seltensten Erkrankungen zuerst",
      "D": "Mit Begründung, warum sie wahrscheinlich oder unwahrscheinlich ist, anhand von Anamnese, Befund und Diagnostik"
    },
    "answer": "D",
    "explanation": "Eine gute Differenzialdiagnose gewichtet die Möglichkeiten und begründet Ein- und Ausschluss. Eine reine Liste zeigt kein klinisches Denken.",
    "id": 99
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Information ist im Entlassbrief für den weiterbehandelnden Hausarzt besonders wichtig?",
    "options": {
      "A": "Die Dauer der Visite und die Anzahl der Mitpatienten im Zimmer",
      "B": "Die Entlassmedikation mit Änderungen und Kontrollen",
      "C": "Der vollständige Wortlaut aller Pflegeberichte des Aufenthalts",
      "D": "Die Abrechnungsdaten der Krankenkasse ohne medizinische Angaben"
    },
    "answer": "B",
    "explanation": "Der Hausarzt braucht Diagnosen, Therapie, Medikation mit Änderungen und Nachsorgeempfehlungen, um die Behandlung fortzusetzen.",
    "id": 100
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Aussage zur sprachlichen Form eines ärztlichen Berichts trifft zu?",
    "options": {
      "A": "Er soll erzählend und umgangssprachlich formuliert sein, damit er persönlich wirkt",
      "B": "Er soll sachlich, präzise und mit korrekter Fachsprache formuliert sein",
      "C": "Er soll die Einschätzung des Arztes zur Familie des Patienten enthalten",
      "D": "Er soll mit teaminternen Abkürzungen verfasst sein, um Platz zu sparen und Wiederholungen zu vermeiden"
    },
    "answer": "B",
    "explanation": "Ärztliche Berichte verwenden eine standardisierte Fachsprache, klare Gliederung und verständliche Abkürzungen. Persönliche Wertungen gehören nicht hinein.",
    "id": 101
  },
  {
    "domain": "bericht_epikrise",
    "question": "Im Bericht wird ein ischämischer Schlaganfall mit Hemiparese rechts beschrieben. Welche Angabe zur Zeit ist für die Therapieentscheidung wichtig?",
    "options": {
      "A": "Der Zeitpunkt der ersten Gabe von Acetylsalicylsäure im Rettungsdienst vor der Aufnahme in die Klinik",
      "B": "Der Zeitpunkt der Aufnahme auf die Normalstation nach der Bildgebung",
      "C": "Der Zeitpunkt der ersten Mobilisation durch die Physiotherapie",
      "D": "Der Zeitpunkt des Symptombeginns beziehungsweise der Zeitpunkt, zu dem der Patient zuletzt symptomfrei gesehen wurde"
    },
    "answer": "D",
    "explanation": "Der Symptombeginn bestimmt, ob Lyse oder Thrombektomie in Frage kommen. Bei unklarem Beginn gilt der Zeitpunkt, zu dem der Patient zuletzt gesund gesehen wurde.",
    "id": 102
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Aussage zur Dokumentation der körperlichen Untersuchung im Bericht ist richtig?",
    "options": {
      "A": "Es werden die Ergebnisse von Labor und Bildgebung genannt, die klinische Untersuchung bleibt unerwähnt",
      "B": "Es werden auffällige Befunde in der Reihenfolge genannt, in der sie aufgefallen sind, ohne Gliederung",
      "C": "Befunde werden systematisch nach Organsystemen mit auffälligen und relevanten unauffälligen Befunden dokumentiert",
      "D": "Es wird eine Diagnose genannt, ohne Befunde zu beschreiben"
    },
    "answer": "C",
    "explanation": "Eine systematische Befunddokumentation nach Organsystemen mit relevanten Negativbefunden macht die Befunde nachvollziehbar.",
    "id": 103
  },
  {
    "domain": "bericht_epikrise",
    "question": "Warum ist die Dokumentation von Befunden im Bericht auch rechtlich bedeutsam?",
    "options": {
      "A": "Sie ersetzt die Aufklärung des Patienten",
      "B": "Sie ist freiwillig und kann jederzeit gelöscht werden",
      "C": "Sie dient vor allem der Abrechnung gegenüber Krankenkassen und Versicherungen sowie dem Qualitätsbericht",
      "D": "Sie dient dem Nachweis der Behandlung und folgt der Dokumentationspflicht nach § 630f BGB"
    },
    "answer": "D",
    "explanation": "Die Patientenakte muss Anamnese, Diagnosen, Untersuchungen, Therapien und Einwilligungen enthalten und darf nicht heimlich geändert werden.",
    "id": 104
  },
  {
    "domain": "bericht_epikrise",
    "question": "Ein Patient hat Diabetes, KHK und eine Kolonkarzinom-Operation in der Vorgeschichte. Wo wird dies im Bericht festgehalten?",
    "options": {
      "A": "Als Teil der Epikrise, in der die Vorerkrankungen ohne genaue Zeitangaben aufgezählt werden",
      "B": "In der Sozialanamnese",
      "C": "In der Vorgeschichte (Eigenanamnese) mit Zeitangaben",
      "D": "In der Familienanamnese"
    },
    "answer": "C",
    "explanation": "Die Eigenanamnese enthält frühere Erkrankungen und Operationen mit Zeitangaben. Die Familienanamnese betrifft Verwandte, die Sozialanamnese Lebensumstände.",
    "id": 105
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Information gehört zur Sozialanamnese bei einer Patientin mit chronischer Lebererkrankung?",
    "options": {
      "A": "Die Anzahl der Medikamente im Medikationsplan",
      "B": "Der Verlauf der Aszitespunktion und die entnommene Menge",
      "C": "Beruf, Wohnsituation, Alkohol- und Nikotinkonsum",
      "D": "Die Ergebnisse der Sonografie"
    },
    "answer": "C",
    "explanation": "Alkohol, Beruf und Lebensumstände beeinflussen Ursache, Verlauf und Therapie. Sie gehören in die Sozialanamnese.",
    "id": 106
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wie sollte im Bericht mit einem Befund umgegangen werden, der nicht eindeutig ist?",
    "options": {
      "A": "Den Befund weglassen, damit der Bericht übersichtlicher bleibt",
      "B": "Unsicherheit offen benennen und das weitere diagnostische Vorgehen begründen",
      "C": "Eine sichere Diagnose angeben, auch wenn die Befunde nicht ausreichen",
      "D": "Den Befund einem früheren Aufenthalt zuordnen, ohne ihn zu prüfen"
    },
    "answer": "B",
    "explanation": "Ein ehrlicher Umgang mit Unsicherheit zeigt klinische Reife. Der Bericht nennt Verdachtsdiagnose, Differenzialdiagnosen und nächste Schritte.",
    "id": 107
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Bedeutung hat der schriftliche Bericht in der Kenntnisprüfung?",
    "options": {
      "A": "Er wird durch einen Dolmetscher verfasst",
      "B": "Er wird bei Nichtbestehen als zusätzliches Kriterium zur Begründung der Entscheidung herangezogen",
      "C": "Er dient der Dokumentation der Vorstellung und beeinflusst die Bewertung der Prüfung allenfalls mittelbar",
      "D": "Er ist Gegenstand der Bewertung und wird in die Gesamtbetrachtung einbezogen"
    },
    "answer": "D",
    "explanation": "Nach § 37 Abs. 5 ÄApprO ist der Bericht Gegenstand der Bewertung. Die Gesamtbetrachtung umfasst Patientenvorstellung und fachliche Leistungen.",
    "id": 108
  },
  {
    "domain": "bericht_epikrise",
    "question": "Bei einem Patienten mit Verdacht auf Meningitis fehlt im Bericht die Angabe des Impfstatus und der Reiseanamnese. Warum ist dies ein Mangel?",
    "options": {
      "A": "Beides gehört in die Sozialanamnese und nicht in den Bericht",
      "B": "Beides ist bei Meningitis ohne Bedeutung für die Diagnose",
      "C": "Beides wird für die Abrechnung der Behandlung benötigt und betrifft die Diagnose lediglich am Rande",
      "D": "Beides ist für Erregerspektrum und Infektionsschutz relevant"
    },
    "answer": "D",
    "explanation": "Impfstatus und Reiseanamnese engen das Erregerspektrum ein und bestimmen Isolationsmaßnahmen und Meldepflichten.",
    "id": 109
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Formulierung beschreibt den Verlauf in der Epikrise sachgerecht?",
    "options": {
      "A": "Unter antibiotischer Therapie kam es innerhalb von 48 Stunden zur Entfieberung und Besserung des Allgemeinzustandes",
      "B": "Der Patient wurde behandelt, es ging ihm später etwas besser und er wurde dann nach Hause entlassen",
      "C": "Nach einiger Zeit zeigte sich eine Besserung und die Behandlung wurde beendet",
      "D": "Die Therapie wurde durchgeführt und es kam zu Veränderungen der Laborwerte"
    },
    "answer": "A",
    "explanation": "Die Epikrise beschreibt den Verlauf präzise mit Zeitangaben und Bezug zur Therapie. Umgangssprache und Allgemeinplätze sind ungeeignet.",
    "id": 110
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Angabe hilft bei der Verlaufsbeschreibung nach einer Cholezystektomie wegen akuter Cholezystitis?",
    "options": {
      "A": "Operationsdatum, Verfahren, Komplikationen, Drainagen und postoperativer Verlauf",
      "B": "Die Anzahl der Blutkonserven ohne Bezug zum Operationsverlauf",
      "C": "Die Dauer der Operation und die Narkoseform, ohne die intraoperativen Befunde im Einzelnen",
      "D": "Die Entlassmedikation ohne Operationsdatum und Verfahren"
    },
    "answer": "A",
    "explanation": "Ein Operationsbericht und Verlauf nennen Datum, Technik, intraoperative Befunde, Komplikationen und Drainagen.",
    "id": 111
  },
  {
    "domain": "bericht_epikrise",
    "question": "Der Hausarzt erhält einen Entlassbrief nach Pankreatitis. Welche Empfehlung zur Nachsorge ist bei alkoholischer Ursache sinnvoll?",
    "options": {
      "A": "Verzicht auf Kontrollen, wenn die Lipase normalisiert ist",
      "B": "Alkoholabstinenz, Suchtberatung und Kontrolle der Pankreasfunktion",
      "C": "Dauerhafte parenterale Ernährung zur Schonung der Bauchspeicheldrüse",
      "D": "Mäßiger Alkoholkonsum in kleinen Mengen ist nach Abheilung unbedenklich"
    },
    "answer": "B",
    "explanation": "Alkoholkarenz verhindert Rezidive und die Chronifizierung. Suchtberatung und Kontrolle der Pankreasfunktion gehören zur Nachsorge.",
    "id": 112
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Aussage zur Verwendung von Abkürzungen im Bericht trifft zu?",
    "options": {
      "A": "Abkürzungen werden beliebig erfunden",
      "B": "Nur allgemein gebräuchliche Abkürzungen sind sinnvoll, bei Unsicherheit wird die Langform ausgeschrieben",
      "C": "Fachbegriffe werden durch persönliche Kürzel ersetzt, damit der Bericht kurz und übersichtlich bleibt",
      "D": "Abkürzungen sind im Bericht unzulässig, Begriffe müssen in der Langform ausgeschrieben werden"
    },
    "answer": "B",
    "explanation": "Standardisierte Abkürzungen verbessern die Lesbarkeit, eigene Kürzel sind für Dritte nicht verständlich.",
    "id": 113
  },
  {
    "domain": "bericht_epikrise",
    "question": "Ein Patient mit akuter myeloischer Leukämie hat Fieber bei Neutropenie. Welche Angabe ist in der Epikrise zur Therapie wichtig?",
    "options": {
      "A": "Die Wiederholung der Aufnahmediagnose mit Angabe des Aufnahmedatums, der Station und des Bettes",
      "B": "Der Name des Stationsarztes und die Namen der beteiligten Konsiliarärzte",
      "C": "Die Gründe für die empirische Breitspektrum-Antibiotikatherapie und deren Anpassung nach Erregernachweis",
      "D": "Die Aussage, dass die Therapie nicht beschrieben werden muss"
    },
    "answer": "C",
    "explanation": "Bei febriler Neutropenie ist die rasche empirische Antibiose entscheidend. Der Bericht begründet Auswahl und Anpassung.",
    "id": 114
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Information gehört in den Medikationsplan beim Entlassbrief?",
    "options": {
      "A": "Die Packungsgröße, der Handelsname und die Apotheke, die das Medikament abgegeben hat",
      "B": "Die Einnahmedauer und der Handelsname, ohne dass der Wirkstoff genannt wird",
      "C": "Der Handelsname des Präparats, wobei Dosierung und Zeitpunkt dem Hausarzt überlassen bleiben",
      "D": "Wirkstoff, Dosis, Einnahmezeitpunkt, Indikation und Änderungen gegenüber der Aufnahmemedikation"
    },
    "answer": "D",
    "explanation": "Ein vollständiger Medikationsplan nennt Wirkstoff, Dosis, Zeitpunkt, Indikation und Änderungen und dient der Arzneimitteltherapiesicherheit.",
    "id": 115
  },
  {
    "domain": "bericht_epikrise",
    "question": "Bei der Patientenvorstellung nennt der Prüfling zuerst die Diagnose, dann die Anamnese. Welche Struktur ist für eine Vorstellung günstiger?",
    "options": {
      "A": "Zuerst die Epikrise, dann das Leitsymptom",
      "B": "Zuerst die Behandlungskosten, dann die Anamnese",
      "C": "Zuerst die Prognose, dann der Name des Patienten und die Anamnese",
      "D": "Zuerst Leitsymptom und Anamnese, dann Befunde, dann Diagnose"
    },
    "answer": "D",
    "explanation": "Eine logische Reihenfolge von Leitsymptom, Anamnese, Befund, Zusammenfassung und Diagnose macht das klinische Denken nachvollziehbar.",
    "id": 116
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Funktion hat die Zusammenfassung (Problemliste) in der Patientenvorstellung?",
    "options": {
      "A": "Sie bündelt die Befunde und führt zur Arbeitsdiagnose",
      "B": "Sie wiederholt wörtlich die Aufnahmepapiere",
      "C": "Sie ersetzt den Behandlungsplan",
      "D": "Sie ersetzt die körperliche Untersuchung durch eine Zusammenfassung der Beschwerden"
    },
    "answer": "A",
    "explanation": "Die Problemliste verdichtet Informationen und begründet die Arbeitsdiagnose. Sie ersetzt nicht Untersuchung oder Plan.",
    "id": 117
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wie ist bei einem Patienten mit Hepatitis B ein Vermerk zum Infektionsschutz im Bericht zu formulieren?",
    "options": {
      "A": "Mit Nennung des Arbeitgebers des Patienten",
      "B": "Mit dem Hinweis, dass Infektionsschutzmaßnahmen bei einer ausgeheilten Infektion nicht erforderlich sind",
      "C": "Mit Hinweis auf Hygienemaßnahmen, Kontaktpersonen, Impfempfehlung und gegebenenfalls Meldung nach IfSG",
      "D": "Ohne Hinweis, weil die Meldung die Epikrise ersetzt"
    },
    "answer": "C",
    "explanation": "Infektionsschutz umfasst Hygiene, Umgebungsuntersuchung, Impfung und Meldepflichten nach Infektionsschutzgesetz. Der Bericht dokumentiert diese Schritte.",
    "id": 118
  },
  {
    "domain": "bericht_epikrise",
    "question": "Ein Prüfling gibt im Bericht an, der Patient habe 'wahrscheinlich Krebs'. Was ist an dieser Formulierung zu verbessern?",
    "options": {
      "A": "Die Aussage soll ohne Begründung wiederholt werden",
      "B": "Die Verdachtsdiagnose soll konkret benannt und begründet werden",
      "C": "Der Verdacht soll weggelassen werden",
      "D": "Das Wort Krebs soll durch den Hinweis auf auffällige Befunde ersetzt werden"
    },
    "answer": "B",
    "explanation": "Eine Verdachtsdiagnose wird mit Lokalisation, Befunden und geplanter Histologie oder Bildgebung formuliert.",
    "id": 119
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wann ist die Angabe 'Z. n.' im Bericht sinnvoll?",
    "options": {
      "A": "Zur Kennzeichnung eines Zustands nach früherer Erkrankung oder Operation",
      "B": "Zur Bezeichnung einer aktuell laufenden Therapie mit Dosis und Dauer der Gabe",
      "C": "Zur Beschreibung der Familienanamnese",
      "D": "Zur Angabe der Medikamentendosis"
    },
    "answer": "A",
    "explanation": "Z. n. bedeutet Zustand nach und beschreibt abgeschlossene Ereignisse in der Vorgeschichte.",
    "id": 120
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Information fehlt, wenn ein Bericht keine Allergieanamnese enthält?",
    "options": {
      "A": "Ein Hinweis auf Unverträglichkeiten mit Bedeutung für Medikamente",
      "B": "Ein Vermerk über die letzte Röntgenkontrolle der Lunge",
      "C": "Eine Angabe zur Dauer der bisherigen Berufstätigkeit und zum Arbeitgeber",
      "D": "Ein Hinweis auf die Vorerkrankungen der Eltern des Patienten"
    },
    "answer": "A",
    "explanation": "Allergien, insbesondere gegen Antibiotika und Kontrastmittel, sind für die Therapiesicherheit wichtig und gehören in jeden Bericht.",
    "id": 121
  },
  {
    "domain": "bericht_epikrise",
    "question": "Ein Patient mit einem Karotisstenose-Schlaganfall wird operiert. Welche Angabe zur Aufklärung gehört in die Dokumentation?",
    "options": {
      "A": "Die Unterschrift der Pflegekraft, die bei der Aufklärung anwesend war, als Nachweis",
      "B": "Die Aufklärung bleibt mündlich, deshalb sind Angaben zu Inhalt und Zeitpunkt nicht vorgesehen",
      "C": "Das Datum der Operation und der Name des Operateurs, die Einwilligung ist durch die Aufnahme abgedeckt",
      "D": "Inhalt, Zeitpunkt und Einwilligung des Patienten nach ausreichender Bedenkzeit"
    },
    "answer": "D",
    "explanation": "Nach §§ 630d, 630e BGB ist die Aufklärung rechtzeitig und verständlich durchzuführen, die Einwilligung wird dokumentiert.",
    "id": 122
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Angabe gehört in die Prognose bei einem Patienten mit Child-Pugh-C-Zirrhose?",
    "options": {
      "A": "Eine Angabe, dass die Erkrankung harmlos sei",
      "B": "Eine vollständige Heilung ohne Therapie in wenigen Wochen",
      "C": "Die Aussage, dass bei Zirrhose im Stadium C eine individuelle Prognose nicht möglich ist",
      "D": "Eine eingeschränkte Prognose mit Hinweis auf Transplantationsevaluation und Komplikationsrisiko"
    },
    "answer": "D",
    "explanation": "Child-Pugh C geht mit hoher Mortalität einher. Eine Transplantationsevaluation und Prävention von Komplikationen sind zentrale Punkte.",
    "id": 123
  },
  {
    "domain": "bericht_epikrise",
    "question": "Eine Patientin wünscht keine weitere Chemotherapie. Wie wird dies im Behandlungsplan dokumentiert?",
    "options": {
      "A": "Als dokumentierte Entscheidung nach Aufklärung mit Symptomkontrolle",
      "B": "Als Missachtung der ärztlichen Anweisung durch die Patientin mit Vermerk im Verlauf",
      "C": "Als Hinweis, dass die Patientin nicht ansprechbar sei",
      "D": "Es wird nichts dokumentiert"
    },
    "answer": "A",
    "explanation": "Die selbstbestimmte Entscheidung nach Aufklärung wird dokumentiert und mit einem Plan zur Symptomkontrolle verbunden.",
    "id": 124
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wie wird die Nachkontrolle nach Entlassung eines Patienten mit Ulcus ventriculi im Bericht empfohlen?",
    "options": {
      "A": "Als Kontrollgastroskopie mit Biopsie zum Ausschluss eines Malignoms und zur Dokumentation der Abheilung",
      "B": "Als Kontrolle durch eine Sonografie des Oberbauchs nach einem Jahr",
      "C": "Als Kontrollgastroskopie bei erneuten Beschwerden, wobei auf Biopsien nach Abheilung verzichtet werden kann",
      "D": "Als Kontrolle der Eradikation allein durch Antikörper im Serum"
    },
    "answer": "A",
    "explanation": "Magenulzera werden nach der Therapie endoskopisch kontrolliert, um Abheilung zu bestätigen und ein Malignom auszuschließen.",
    "id": 125
  },
  {
    "domain": "bericht_epikrise",
    "question": "Was gilt für Namen und Daten des Patienten im Bericht im Hinblick auf die Schweigepflicht?",
    "options": {
      "A": "Die Daten dürfen frei an Bekannte weitergegeben werden",
      "B": "Die Daten dürfen nur an Behandelnde oder mit Einwilligung weitergegeben werden",
      "C": "Die Daten dürfen dem Arbeitgeber mitgeteilt werden, wenn der Patient krankgeschrieben wurde",
      "D": "Die Daten dürfen in sozialen Medien veröffentlicht werden"
    },
    "answer": "B",
    "explanation": "Die ärztliche Schweigepflicht (§ 203 StGB) schützt Patientendaten. Weitergabe ist an Behandelnde oder mit Einwilligung zulässig.",
    "id": 126
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Maßnahme sichert die Nachvollziehbarkeit nachträglicher Änderungen in der Patientenakte?",
    "options": {
      "A": "Der ursprüngliche Eintrag wird unkenntlich gemacht",
      "B": "Änderungen werden im Team mündlich besprochen und müssen in der Akte nicht vermerkt werden",
      "C": "Der ursprüngliche Inhalt bleibt erkennbar, der Zeitpunkt der Änderung ist ersichtlich",
      "D": "Änderungen werden ohne Datum vorgenommen"
    },
    "answer": "C",
    "explanation": "Nach § 630f BGB sind Berichtigungen und Änderungen nur zulässig, wenn der ursprüngliche Inhalt erkennbar bleibt.",
    "id": 127
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wie sollte eine Patientin mit akuter Cholezystitis im Behandlungsplan des Berichts versorgt werden?",
    "options": {
      "A": "Mit rein abwartender Haltung über mehrere Monate und Kontrolle in der Praxis",
      "B": "Mit Analgesie, Antibiotika bei Bedarf und früher Cholezystektomie",
      "C": "Mit Entlassung ohne weitere Planung",
      "D": "Mit Eisensubstitution und diätetischer Beratung allein"
    },
    "answer": "B",
    "explanation": "Bei akuter Cholezystitis ist die frühe laparoskopische Cholezystektomie Standard, ergänzt durch Analgesie und gegebenenfalls Antibiotika.",
    "id": 128
  },
  {
    "domain": "bericht_epikrise",
    "question": "Welche Information gehört in die Familienanamnese bei Verdacht auf ein erbliches kolorektales Karzinom?",
    "options": {
      "A": "Die Anzahl der Geschwister ohne Erkrankungen",
      "B": "Darmkrebs oder Polypen bei Verwandten mit Alter",
      "C": "Der Beruf des Vaters",
      "D": "Die Blutgruppe des Patienten und die Zahl der Geschwister"
    },
    "answer": "B",
    "explanation": "Familiäre Häufung und frühes Erkrankungsalter weisen auf hereditäre Syndrome wie Lynch-Syndrom hin und beeinflussen die Vorsorge.",
    "id": 129
  },
  {
    "domain": "bericht_epikrise",
    "question": "Wie ist die Rolle des Behandlungsplans bei einem Patienten mit Vorhofflimmern und Schlaganfall im Bericht zu beschreiben?",
    "options": {
      "A": "Mit Verzicht auf Antikoagulation wegen des Alters und des Blutungsrisikos",
      "B": "Mit Entlassung ohne Rehabilitation",
      "C": "Mit Antikoagulation, Risikofaktorkontrolle und Rehabilitation",
      "D": "Mit alleiniger Gabe von Vitaminpräparaten"
    },
    "answer": "C",
    "explanation": "Nach kardioembolischem Schlaganfall ist die Antikoagulation Standard der Sekundärprävention. Rehabilitation und Risikofaktorkontrolle gehören dazu.",
    "id": 130
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein 58-jähriger Mann mit bekanntem Alkoholabusus erbricht frisches Blut. Hb 7,8 g/dl, RR 90/55 mmHg, Puls 118/min. Welche Maßnahme steht an erster Stelle?",
    "options": {
      "A": "Zunächst Hb nach zwölf Stunden kontrollieren und bis dahin ohne Zugang beobachten",
      "B": "Eine Magensonde legen und mit eiskalter Lösung spülen, bevor weitere Schritte erfolgen",
      "C": "Zwei großlumige venöse Zugänge legen, Volumen geben, Blut kreuzen und die Endoskopie vorbereiten",
      "D": "Sofort gastroskopieren, ohne den Kreislauf vorher zu stabilisieren, damit die Quelle schnell gefunden wird"
    },
    "answer": "C",
    "explanation": "Bei hämodynamisch instabiler oberer GI-Blutung kommt zuerst die Kreislaufstabilisierung nach ABCDE mit Volumen und Blutprodukten, parallel wird die Endoskopie organisiert. Eine Endoskopie am instabilen Patienten ist gefährlich, die Eiswasserspülung ist veraltet und Abwarten gefährdet den Patienten.",
    "id": 131
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Bei der Gastroskopie zeigt ein Ulcus duodeni einen sichtbaren Gefäßstumpf ohne aktive Blutung. Welche Forrest-Klasse liegt vor?",
    "options": {
      "A": "Forrest IIc, der Ulkusgrund ist mit Hämatin bedeckt, sodass eine endoskopische Blutstillung in der Regel entfällt",
      "B": "Forrest Ib, es handelt sich um eine Sickerblutung und die Läsion wird endoskopisch behandelt",
      "C": "Forrest IIa, die Läsion hat ein hohes Rezidivrisiko und wird endoskopisch behandelt",
      "D": "Forrest III, der Ulkusgrund ist sauber und eine medikamentöse Therapie reicht aus"
    },
    "answer": "C",
    "explanation": "Ein sichtbarer Gefäßstumpf entspricht Forrest IIa. Forrest Ia, Ib und IIa gelten als endoskopisch therapiebedürftig. Ib ist die Sickerblutung, IIc der Hämatinbelag und III ein sauberer Ulkusgrund.",
    "id": 132
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zum Glasgow-Blatchford-Score bei oberer GI-Blutung trifft zu?",
    "options": {
      "A": "Ein hoher Score ist ein Hinweis auf eine rein variköse Blutungsquelle",
      "B": "Der Score setzt einen endoskopischen Befund voraus und ersetzt damit die Forrest-Klassifikation",
      "C": "Der Score bestimmt die Forrest-Klasse anhand des endoskopischen Befundes",
      "D": "Bei einem Score von 0 bis 1 kann eine ambulante Versorgung erwogen werden"
    },
    "answer": "D",
    "explanation": "Der Glasgow-Blatchford-Score nutzt klinische und Laborwerte (unter anderem Harnstoff, Hb, Blutdruck, Puls, Melaena, Synkope) und braucht keine Endoskopie. Bei 0 bis 1 gilt das Risiko als niedrig, eine ambulante Abklärung ist möglich. Die Forrest-Klassifikation ist ein davon getrenntes endoskopisches System.",
    "id": 133
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Zeitvorgabe gilt in der Regel für die Endoskopie bei nicht-variköser oberer GI-Blutung nach hämodynamischer Stabilisierung?",
    "options": {
      "A": "Innerhalb von 72 Stunden nach Aufnahme",
      "B": "Innerhalb von 5 Tagen, sobald der Patient wieder essen kann",
      "C": "Innerhalb von 24 Stunden nach Aufnahme",
      "D": "Erst nach vollständiger Abheilung des Ulkus in sieben Tagen"
    },
    "answer": "C",
    "explanation": "Leitlinien empfehlen die Endoskopie bei oberer GI-Blutung innerhalb von 24 Stunden, bei instabilen Patienten und bei Varizenverdacht früher. Spätere Zeitpunkte verschlechtern die Ergebnisse, weil eine Rezidivblutung nicht rechtzeitig behandelt wird.",
    "id": 134
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine Patientin mit Leberzirrhose hat eine akute Ösophagusvarizenblutung. Welche Kombination ist als medikamentöse Initialtherapie zusammen mit der Endoskopie sinnvoll?",
    "options": {
      "A": "Desmopressin und ein Prokinetikum, um die Magenentleerung zu beschleunigen",
      "B": "Terlipressin intravenös und eine Antibiotikaprophylaxe, zum Beispiel mit Ceftriaxon",
      "C": "Heparin in therapeutischer Dosis zur Verhinderung eines Pfortaderthrombus",
      "D": "Hochdosierte Betablocker intravenös und ein Kalziumantagonist zur Drucksenkung"
    },
    "answer": "B",
    "explanation": "Bei Varizenblutung senken Vasokonstriktoren wie Terlipressin den Pfortaderdruck. Die Antibiotikaprophylaxe senkt Infektionen und Letalität. Betablocker sind in der akuten Blutung kontraindiziert, Heparin würde die Blutung verstärken.",
    "id": 135
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche endoskopische Methode wird bei Ösophagusvarizenblutung bevorzugt?",
    "options": {
      "A": "Das Anlegen eines Clips an der Kardia",
      "B": "Die Injektion von Adrenalin als alleinige Maßnahme",
      "C": "Die Sklerosierung mit Alkohol in die Ösophaguswand",
      "D": "Die Gummibandligatur der Varizen"
    },
    "answer": "D",
    "explanation": "Die Gummibandligatur ist Standard der endoskopischen Varizentherapie und der Sklerosierung überlegen, weil sie weniger Komplikationen hat. Adrenalin allein genügt nicht, Clips sind für Ulzera gedacht.",
    "id": 136
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Maßnahme gehört zur Primärprophylaxe der Varizenblutung bei Zirrhose mit mittelgroßen Ösophagusvarizen?",
    "options": {
      "A": "Ein nicht selektiver Betablocker wie Carvedilol oder Propranolol oder eine Gummibandligatur",
      "B": "Eine tägliche Gabe von Acetylsalicylsäure zur Thrombozytenhemmung",
      "C": "Ein niedrig dosierter Protonenpumpenhemmer am Morgen, weil die Säurehemmung das Risiko einer Varizenblutung senkt",
      "D": "Eine monatliche Gabe von Vitamin K zur Gerinnungsstabilisierung"
    },
    "answer": "A",
    "explanation": "Nicht selektive Betablocker senken den Pfortaderdruck, die Ligatur ist die endoskopische Alternative. Ein PPI schützt nicht vor Varizenblutung, ASS erhöht das Blutungsrisiko und Vitamin K beeinflusst den Pfortaderdruck nicht.",
    "id": 137
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein 64-jähriger Patient nimmt seit Monaten Diclofenac. Er klagt über Oberbauchschmerzen und hat Teerstuhl. Welcher Mechanismus ist für die Ulkusentstehung entscheidend?",
    "options": {
      "A": "Hemmung der Cyclooxygenase und damit Verminderung schützender Prostaglandine der Magenschleimhaut",
      "B": "Direkte Stimulation der Gastrinfreisetzung im Antrum durch den Wirkstoff",
      "C": "Hemmung der Bikarbonatsekretion im Duodenum durch Bindung an Muscarinrezeptoren",
      "D": "Zerstörung der Belegzellen durch einen toxischen Metaboliten in der Leber"
    },
    "answer": "A",
    "explanation": "NSAR hemmen die COX und damit die Bildung gastroprotektiver Prostaglandine, sodass Schleim und Bikarbonat abnehmen. Bei Hochrisikopatienten ist eine PPI-Prophylaxe sinnvoll. Die anderen genannten Mechanismen gehören nicht zur NSAR-Gastropathie.",
    "id": 138
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Therapie ist in Deutschland für die erste Eradikation von Helicobacter pylori empfohlen?",
    "options": {
      "A": "Eine Kombination aus Mesalazin und Budesonid über zwei Wochen",
      "B": "Amoxicillin als Monotherapie über sieben Tage",
      "C": "Ein PPI als Monotherapie über vier Wochen",
      "D": "Eine Bismut-Quadrupeltherapie mit PPI über zehn Tage"
    },
    "answer": "D",
    "explanation": "Die S2k-Leitlinie empfiehlt als Erstlinie die Bismut-haltige Quadrupeltherapie mit PPI, Tetrazyklin und Metronidazol über zehn Tage. Eine PPI-Monotherapie oder Amoxicillin allein eradiziert den Keim nicht. Mesalazin und Budesonid gehören zur Therapie der Colitis.",
    "id": 139
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Wann soll der Erfolg einer H.-pylori-Eradikation kontrolliert werden?",
    "options": {
      "A": "Eine Kontrolle ist bei guter Therapietreue und Beschwerdefreiheit nicht erforderlich, weil die Eradikation nach Schema in der Regel gelingt",
      "B": "Am letzten Tag der Therapie unter laufender PPI-Gabe mit dem Atemtest",
      "C": "Frühestens vier Wochen nach Therapieende und nach zwei Wochen PPI-Pause, zum Beispiel mit dem Atemtest",
      "D": "Nach einem Jahr durch Bestimmung der Antikörper im Serum"
    },
    "answer": "C",
    "explanation": "PPI und Antibiotika können Tests falsch negativ machen, daher gilt eine Wartezeit von vier Wochen und eine PPI-Pause von zwei Wochen. Antikörper bleiben lange positiv und eignen sich nicht zur Kontrolle.",
    "id": 140
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welcher Befund spricht bei einem Magengeschwür besonders für die Notwendigkeit mehrerer Biopsien?",
    "options": {
      "A": "Die Suche nach einem Gallenstein, der in der Magenwand sitzt",
      "B": "Der Malignomverdacht, weil ein Ulcus ventriculi auch ein Karzinom sein kann",
      "C": "Der Verdacht auf eine Hepatitis, weil Biopsien aus dem Magen Leberwerte klären",
      "D": "Die Vermutung einer Zöliakie, weil im Magen Zottenatrophie auftritt"
    },
    "answer": "B",
    "explanation": "Magengeschwüre können maligne sein und werden daher biopsiert, bei der Kontrolle nach Abheilung wiederholt. Beim Ulcus duodeni ist Malignität selten. Zöliakie wird im Duodenum biopsiert.",
    "id": 141
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient klagt über Schmerzen, die im Duodenalulkus typischerweise nüchtern auftreten und nach Nahrungsaufnahme nachlassen. Welcher Zusammenhang erklärt dies?",
    "options": {
      "A": "Nahrung steigert den Pylorusdruck und lindert dadurch den Reflux von Galle",
      "B": "Nahrung puffert vorübergehend die Magensäure, der Schmerz tritt bei leerem Magen wieder auf",
      "C": "Nahrung hemmt über eine Rückkopplung die Gastrinfreisetzung, sodass die Säureproduktion nach dem Essen deutlich abfällt",
      "D": "Nahrung löst eine Kontraktion der Gallenblase aus, die den Schmerz überlagert"
    },
    "answer": "B",
    "explanation": "Beim Ulcus duodeni lindert Essen kurzfristig den Schmerz durch Pufferung der Säure, nachts und nüchtern treten die Beschwerden auf. Beim Magenulkus verstärkt Essen den Schmerz eher.",
    "id": 142
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Mann mit rezidivierenden Ulzera an ungewöhnlicher Stelle, Durchfällen und deutlich erhöhtem Gastrin im Serum. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Ein Reizdarmsyndrom mit Hypersekretion von Schleim",
      "B": "Zollinger-Ellison-Syndrom mit gastrinproduzierendem Tumor",
      "C": "Eine Zöliakie mit sekundärer Hypergastrinämie durch Gluten",
      "D": "Autoimmungastritis mit perniziöser Anämie und Hypersekretion von Säure im Korpus"
    },
    "answer": "B",
    "explanation": "Das Zollinger-Ellison-Syndrom führt durch überschießende Gastrinsekretion zu Hypersekretion von Säure, therapieresistenten Ulzera und Durchfall. Bei Autoimmungastritis ist Gastrin zwar hoch, die Säure aber fehlt und Ulzera sind nicht typisch.",
    "id": 143
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Konstellation beschreibt eine Autoimmungastritis (Typ A)?",
    "options": {
      "A": "Eine Mukosaschädigung durch NSAR mit Erosionen im Korpus",
      "B": "Chemische Schädigung durch Gallereflux nach Magenoperation",
      "C": "Antikörper gegen Parietalzellen und Intrinsic Factor",
      "D": "Besiedlung mit Helicobacter pylori im Antrum mit Hypersekretion"
    },
    "answer": "C",
    "explanation": "Typ A ist autoimmun, betrifft Korpus und Fundus und führt über den Intrinsic-Factor-Mangel zur perniziösen Anämie. Typ B ist durch H. pylori bedingt, Typ C chemisch-toxisch.",
    "id": 144
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient mit Leberzirrhose hat neu aufgetretenen Aszites. Welche Untersuchung ist als nächster diagnostischer Schritt vorgesehen?",
    "options": {
      "A": "Eine sofortige Gabe von Furosemid in hoher Dosis ohne weitere Diagnostik",
      "B": "Eine diagnostische Aszitespunktion mit Bestimmung von Zellzahl, Albumin und Kultur",
      "C": "Eine Leberbiopsie über die Bauchdecke zur Bestimmung der Zirrhoseursache",
      "D": "Eine Röntgenaufnahme des Abdomens im Stehen zur Aszitesquantifizierung"
    },
    "answer": "B",
    "explanation": "Bei neu aufgetretenem Aszites oder klinischer Verschlechterung wird eine diagnostische Punktion durchgeführt, um eine spontan bakterielle Peritonitis auszuschließen und die Ursache über den Serum-Aszites-Albumin-Gradienten einzuordnen.",
    "id": 145
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Der Serum-Aszites-Albumin-Gradient (SAAG) beträgt 1,6 g/dl. Worauf deutet dies hin?",
    "options": {
      "A": "Auf eine tuberkulöse Peritonitis mit eiweißreichem Aszites",
      "B": "Auf ein nephrotisches Syndrom mit Eiweißverlust",
      "C": "Auf eine Peritonealkarzinose als Ursache des Aszites",
      "D": "Auf eine portale Hypertension, etwa bei Zirrhose"
    },
    "answer": "D",
    "explanation": "Ein SAAG von 1,1 g/dl oder mehr spricht für portale Hypertension. Ein niedriger Gradient findet sich bei Peritonealkarzinose, Tuberkulose oder nephrotischem Syndrom.",
    "id": 146
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Diuretika-Kombination wird bei Zirrhose-Aszites zur Ausschwemmung typischerweise gewählt?",
    "options": {
      "A": "Torasemid und ein ACE-Hemmer zur Senkung des Pfortaderdrucks",
      "B": "Spironolacton und Furosemid im Verhältnis von etwa 100 mg zu 40 mg",
      "C": "Furosemid hochdosiert ohne Aldosteronantagonist",
      "D": "Hydrochlorothiazid und Amilorid im Verhältnis eins zu eins"
    },
    "answer": "B",
    "explanation": "Beim Zirrhose-Aszites steht der Hyperaldosteronismus im Vordergrund, daher ist Spironolacton Basis, ergänzt durch Furosemid, meist im Verhältnis 100 zu 40 mg. ACE-Hemmer sind wegen Nierenfunktionsverschlechterung ungeeignet.",
    "id": 147
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Bei einer Aszitespunktion werden 8 Liter abgelassen. Welche begleitende Maßnahme ist empfohlen?",
    "options": {
      "A": "Eine einmalige Heparingabe zum Schutz vor Thrombose",
      "B": "Gabe von Kalium in hoher Dosis zur Elektrolytkorrektur",
      "C": "Albuminsubstitution von etwa 8 g pro entnommenem Liter",
      "D": "Gabe von Furosemid intravenös nach der Punktion"
    },
    "answer": "C",
    "explanation": "Bei Entnahme von mehr als 5 Litern Aszites wird Albumin (etwa 8 g pro Liter) gegeben, um eine postparazentetische Zirkulationsstörung und Nierenversagen zu vermeiden.",
    "id": 148
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welcher Laborwert im Aszites sichert die Diagnose einer spontan bakteriellen Peritonitis?",
    "options": {
      "A": "Eine Leukozytenzahl von mindestens 25 pro Mikroliter",
      "B": "Ein Gesamteiweiß von weniger als 1 g/dl",
      "C": "Ein Laktat im Aszites über 4 mmol/l",
      "D": "Eine Granulozytenzahl von mindestens 250 pro Mikroliter"
    },
    "answer": "D",
    "explanation": "Die SBP ist durch ≥250 neutrophile Granulozyten/µl im Aszites definiert, unabhängig vom Kulturergebnis. Die Therapie beginnt sofort, nicht erst nach dem Kulturbefund.",
    "id": 149
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Therapie ist bei spontan bakterieller Peritonitis indiziert?",
    "options": {
      "A": "Eine orale Gabe von Mesalazin über vier Wochen",
      "B": "Eine sofortige Notfalllaparotomie mit Spülung der gesamten Bauchhöhle",
      "C": "Eine empirische Antibiotikatherapie mit Ceftriaxon und Albumin",
      "D": "Eine alleinige Aszitesdrainage ohne Antibiotika"
    },
    "answer": "C",
    "explanation": "Die SBP wird sofort antibiotisch behandelt, meist mit einem Cephalosporin der dritten Generation. Albumin senkt das Risiko eines hepatorenalen Syndroms. Eine Laparotomie ist bei SBP nicht indiziert.",
    "id": 150
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Nach einer überstandenen spontan bakteriellen Peritonitis soll das Rezidivrisiko gesenkt werden. Was ist angezeigt?",
    "options": {
      "A": "Eine regelmäßige Aszitespunktion ohne Medikamente",
      "B": "Die Gabe von Laxanzien zur Beschleunigung der Darmpassage im Alltag",
      "C": "Eine Sekundärprophylaxe mit Ciprofloxacin oder Norfloxacin",
      "D": "Eine Dauergabe von Kortikosteroiden in niedriger Dosis"
    },
    "answer": "C",
    "explanation": "Nach einer SBP besteht ein hohes Rezidivrisiko, daher erfolgt eine antibiotische Sekundärprophylaxe. Steroide würden das Infektionsrisiko erhöhen.",
    "id": 151
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Parameter gehen in den Child-Pugh-Score ein?",
    "options": {
      "A": "Albumin, Kalium, Aszites, Thrombozyten und Körpergewicht",
      "B": "Bilirubin, Albumin, Quick-Wert (INR), Aszites und hepatische Enzephalopathie",
      "C": "Bilirubin, GOT, GPT, Alter und Ausmaß der Splenomegalie",
      "D": "Kreatinin, Natrium, Bilirubin, INR und Alter des Patienten sowie Gewicht"
    },
    "answer": "B",
    "explanation": "Der Child-Pugh-Score nutzt fünf Parameter: Bilirubin, Albumin, INR, Aszites und Enzephalopathie. Stadium A entspricht 5 bis 6 Punkten, B 7 bis 9 und C 10 bis 15 Punkten. Kreatinin und Natrium gehören zum MELD-Na.",
    "id": 152
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat im Child-Pugh-Score 11 Punkte. Welchem Stadium entspricht das?",
    "options": {
      "A": "Child-Pugh A mit gut erhaltener Syntheseleistung",
      "B": "Child-Pugh B mit mäßig erhaltener Leberfunktion",
      "C": "Child-Pugh C mit schlechter Prognose",
      "D": "Child-Pugh D, die höchste Stufe der Skala"
    },
    "answer": "C",
    "explanation": "10 bis 15 Punkte entsprechen Stadium C. Eine Stufe D gibt es nicht. Der Patient sollte hinsichtlich Lebertransplantation evaluiert werden.",
    "id": 153
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Laborwerte gehen in den MELD-Score ein?",
    "options": {
      "A": "AFP, CA 19-9 und CEA im Serum",
      "B": "Ammoniak, Lipase und Amylase im Serum",
      "C": "Bilirubin, INR und Kreatinin",
      "D": "Albumin, Cholinesterase und Gamma-GT im Serum"
    },
    "answer": "C",
    "explanation": "Der MELD-Score beruht auf Bilirubin, INR und Kreatinin, die Erweiterung MELD-Na berücksichtigt das Serumnatrium. Er dient der Organallokation bei Lebertransplantation.",
    "id": 154
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Zirrhosepatient ist verwirrt, hat ein Flapping Tremor und schläfrig wirkt. Welche Therapie ist Mittel der ersten Wahl?",
    "options": {
      "A": "Haloperidol zur Dämpfung der Unruhe und der Verwirrtheit",
      "B": "Hochdosiert Benzodiazepine zur Sedierung",
      "C": "Eine eiweißfreie Ernährung über mehrere Wochen",
      "D": "Lactulose, bei Rezidiv zusätzlich Rifaximin"
    },
    "answer": "D",
    "explanation": "Lactulose senkt die Ammoniakresorption und ist Therapie der Wahl, Rifaximin wird bei Rezidiven ergänzt. Eine strikte Eiweißrestriktion ist heute nicht mehr empfohlen, Benzodiazepine können die Enzephalopathie verschlechtern.",
    "id": 155
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Auslöser einer hepatischen Enzephalopathie sollten aktiv gesucht werden?",
    "options": {
      "A": "Eine Laktoseintoleranz, Kopfschmerzen und Fieber ohne Infektion",
      "B": "Blutung, Infektion, Obstipation, Elektrolytstörung und Sedativa",
      "C": "Eine Hypertonie, Rauchen und Kaffee",
      "D": "Eine Vitamin-C-Zufuhr, vermehrte Bewegung und eine hohe Flüssigkeitszufuhr"
    },
    "answer": "B",
    "explanation": "Typische Auslöser sind Blutung, Infekte, Obstipation, Hypokaliämie, Dehydratation durch Diuretika und Sedativa. Die Behandlung des Auslösers gehört zur Therapie der Enzephalopathie.",
    "id": 156
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine Zirrhosepatientin mit Aszites entwickelt eine Kreatininerhöhung nach Gabe von Diuretika und Albumin. Welche Verdachtsdiagnose und Therapie sind gemeint?",
    "options": {
      "A": "Glomerulonephritis, behandelt mit hochdosiertem Cortison",
      "B": "Prärenales Nierenversagen, behandelt mit höheren Diuretikadosen",
      "C": "Postrenales Nierenversagen, behandelt mit Nierenbeckenfistel",
      "D": "Hepatorenales Syndrom, Therapie mit Terlipressin und Albumin"
    },
    "answer": "D",
    "explanation": "Beim hepatorenalen Syndrom führt die Splanchnikusvasodilatation zur Minderperfusion der Nieren. Diuretika werden abgesetzt, Terlipressin und Albumin sind Therapie der Wahl. Höhere Diuretikadosen verschlechtern das Nierenversagen.",
    "id": 157
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zum diagnostischen Vorgehen bei Verdacht auf eine akute Virushepatitis A trifft zu?",
    "options": {
      "A": "Anti-HAV-IgM im Serum weist die akute Infektion nach",
      "B": "Eine Leberbiopsie ist zur Sicherung der Diagnose regelmäßig erforderlich",
      "C": "HBsAg weist die akute Hepatitis A nach",
      "D": "Anti-HAV-IgG allein beweist die akute Infektion"
    },
    "answer": "A",
    "explanation": "Der Nachweis von Anti-HAV-IgM sichert die akute Hepatitis A. IgG zeigt Immunität nach Infektion oder Impfung. Die Übertragung erfolgt fäkal-oral, eine Biopsie ist nicht nötig.",
    "id": 158
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Die Serologie eines Patienten zeigt HBsAg negativ, Anti-HBs positiv, Anti-HBc negativ. Wie ist der Befund zu deuten?",
    "options": {
      "A": "Es liegt eine ausgeheilte Hepatitis B mit Immunität vor",
      "B": "Es liegt eine chronische Hepatitis B mit hoher Infektiosität vor",
      "C": "Es liegt eine akute Hepatitis B im Fenster vor",
      "D": "Es liegt ein Impfschutz ohne durchgemachte Infektion vor"
    },
    "answer": "D",
    "explanation": "Anti-HBs allein ohne Anti-HBc zeigt Impfimmunität. Bei ausgeheilter Infektion wäre Anti-HBc positiv, bei chronischer Infektion HBsAg positiv.",
    "id": 159
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat HBsAg positiv, Anti-HBc-IgM positiv und Anti-HBs negativ. Welche Aussage trifft zu?",
    "options": {
      "A": "Es liegt eine reine Hepatitis-A-Infektion vor",
      "B": "Es liegt eine abgeschlossene Infektion mit Immunität vor",
      "C": "Es liegt ein Impfschutz vor",
      "D": "Es handelt sich um eine akute Hepatitis-B-Infektion"
    },
    "answer": "D",
    "explanation": "HBsAg zusammen mit Anti-HBc-IgM kennzeichnet die akute Hepatitis B. Anti-HBs tritt erst bei Ausheilung auf.",
    "id": 160
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Wie lässt sich eine floride chronische Hepatitis-C-Infektion sichern?",
    "options": {
      "A": "Durch erhöhtes Ferritin und eine hohe Transferrinsättigung",
      "B": "Durch Anti-HCV-Antikörper allein, weil sie die Aktivität anzeigen",
      "C": "Durch den Nachweis von Anti-HBs im Serum",
      "D": "Durch den Nachweis von HCV-RNA im Blut"
    },
    "answer": "D",
    "explanation": "Anti-HCV zeigt Kontakt mit dem Virus, die Virämie wird durch HCV-RNA belegt. Moderne direkt antiviral wirkende Substanzen heilen die Infektion in über 95 Prozent der Fälle.",
    "id": 161
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zur Therapie der chronischen Hepatitis C ist zutreffend?",
    "options": {
      "A": "Direkt antivirale Substanzen über 8 bis 12 Wochen",
      "B": "Eine lebenslange Therapie mit Kortison ist erforderlich",
      "C": "Interferon über ein Jahr ist weiterhin Standard der Therapie",
      "D": "Die Behandlung besteht aus Aderlass und Eisenentzug"
    },
    "answer": "A",
    "explanation": "DAA-Regime heilen die Hepatitis C meist (SVR über 95 Prozent) und haben den Interferon-Einsatz abgelöst. Aderlass ist die Therapie der Hämochromatose.",
    "id": 162
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat Leberwerte erhöht, Ferritin 1800 µg/l, Transferrinsättigung 85 Prozent, Diabetes und Hautpigmentierung. Was ist die wahrscheinlichste Diagnose und Therapie?",
    "options": {
      "A": "Autoimmunhepatitis, behandelt mit Aderlässen",
      "B": "Primär biliäre Cholangitis, behandelt mit Eisentabletten",
      "C": "Morbus Wilson, behandelt mit Eisenchelatoren",
      "D": "Hereditäre Hämochromatose, behandelt mit regelmäßigen Aderlässen"
    },
    "answer": "D",
    "explanation": "Hohe Transferrinsättigung und Ferritin bei Diabetes und Pigmentierung sprechen für Hämochromatose (HFE-Mutation C282Y). Therapie ist der Aderlass.",
    "id": 163
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine 22-jährige Patientin hat Leberwerterhöhung, neurologische Auffälligkeiten und einen Kayser-Fleischer-Kornealring. Welcher Befund ist typisch?",
    "options": {
      "A": "Erniedrigtes Coeruloplasmin und erhöhte Kupferausscheidung im Urin",
      "B": "Eine erhöhte Transferrinsättigung mit Ferritin über 1000 µg/l bei Aderlassbedarf",
      "C": "Antimitochondriale Antikörper in hohem Titer",
      "D": "Eine erhöhte Lipase im Serum"
    },
    "answer": "A",
    "explanation": "Morbus Wilson ist eine Kupferspeicherkrankheit mit erniedrigtem Coeruloplasmin und erhöhter Kupferausscheidung. Therapie sind Chelatbildner wie D-Penicillamin oder Zink.",
    "id": 164
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine 52-jährige Frau hat Juckreiz, erhöhte alkalische Phosphatase und antimitochondriale Antikörper. Welche Diagnose und Therapie sind richtig?",
    "options": {
      "A": "Primär biliäre Cholangitis, Therapie mit Ursodesoxycholsäure",
      "B": "Hämochromatose, Therapie mit Aderlass",
      "C": "Primär sklerosierende Cholangitis, Therapie mit Colchicin und Steroiden",
      "D": "Akute Hepatitis A, Therapie mit Interferon"
    },
    "answer": "A",
    "explanation": "Antimitochondriale Antikörper und cholestatisches Enzymmuster bei einer Frau mittleren Alters sprechen für die PBC. Ursodesoxycholsäure ist Standardtherapie.",
    "id": 165
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Mann mit Colitis ulcerosa entwickelt eine Cholestase, die MRCP zeigt perlschnurartige Gangveränderungen. Welche Diagnose ist wahrscheinlich?",
    "options": {
      "A": "Hepatitis B mit begleitender Cholestase",
      "B": "Primär biliäre Cholangitis mit antimitochondrialen Antikörpern",
      "C": "Primär sklerosierende Cholangitis mit Cholangiokarzinomrisiko",
      "D": "Choledocholithiasis mit steinbedingtem Verschluss"
    },
    "answer": "C",
    "explanation": "Die PSC ist mit chronisch-entzündlichen Darmerkrankungen assoziiert, die MRCP zeigt Strikturen und Erweiterungen. Es besteht ein erhöhtes Risiko für das Cholangiokarzinom.",
    "id": 166
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche klinische Trias beschreibt die akute Cholangitis (Charcot-Trias)?",
    "options": {
      "A": "Fieber, Husten und Dyspnoe",
      "B": "Erbrechen, Durchfall und Exsikkose",
      "C": "Fieber, Ikterus und Oberbauchschmerzen rechts",
      "D": "Ikterus, Aszites und Enzephalopathie bei Zirrhose"
    },
    "answer": "C",
    "explanation": "Die Charcot-Trias besteht aus Fieber, Ikterus und rechtsseitigem Oberbauchschmerz. Kommen Hypotonie und Verwirrtheit hinzu, spricht man von der Reynolds-Pentade. Therapie sind Antibiotika und Gallengangsdrainage per ERCP.",
    "id": 167
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Wie ist bei Cholangitis mit Gallengangsstein das Vorgehen?",
    "options": {
      "A": "Antibiotika und zeitnahe ERCP mit Steinextraktion oder Drainage",
      "B": "Gabe von Spasmolytika und Abwarten der Spontanentleerung",
      "C": "Primär offene Cholezystektomie ohne Gangdrainage",
      "D": "Orale Antibiotika und Kontrolle in zwei Wochen"
    },
    "answer": "A",
    "explanation": "Bei Cholangitis ist die Gangobstruktion das Therapieziel, die endoskopische Drainage erfolgt bei Sepsis dringlich, sonst innerhalb von 24 bis 48 Stunden, zusammen mit Antibiotika.",
    "id": 168
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein 70-jähriger Mann hat schmerzlosen Ikterus und eine tastbare Gallenblase. Welche Verdachtsdiagnose beschreibt das Courvoisier-Zeichen?",
    "options": {
      "A": "Verschluss des distalen Gallengangs durch einen Tumor",
      "B": "Hepatitis A mit cholestatischem Verlauf",
      "C": "Akute Pankreatitis mit Gallengangsstein",
      "D": "Gallenblasenempyem durch einen Stein im Ductus cysticus mit Fieber"
    },
    "answer": "A",
    "explanation": "Beim Courvoisier-Zeichen ist die Gallenblase bei schmerzlosem Ikterus prall tastbar, was auf einen langsam wachsenden distalen Verschluss, meist tumorbedingt, hinweist. Bei Steinleiden ist die Gallenblase meist vernarbt und nicht dehnbar.",
    "id": 169
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat seit Stunden gürtelförmige Oberbauchschmerzen mit Ausstrahlung in den Rücken, Erbrechen und eine Lipase von 1200 U/l (Norm bis 60). Welches Kriterium bestätigt die akute Pankreatitis?",
    "options": {
      "A": "Eine Amylase im Urin über dem Doppelten der Normgrenze allein",
      "B": "Ein CRP über 100 mg/l zusammen mit Fieber und Leukozytose im Blutbild",
      "C": "Ein CA 19-9 über 37 U/ml in Kombination mit Fieber",
      "D": "Typische Schmerzen und eine Lipase über dem Dreifachen der Normgrenze"
    },
    "answer": "D",
    "explanation": "Die Diagnose stützt sich auf zwei von drei Kriterien: typischer Schmerz, Lipase über dem Dreifachen der Norm und charakteristische Bildgebung. CRP und CA 19-9 sind unspezifisch.",
    "id": 170
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche beiden Ursachen sind die häufigsten Auslöser der akuten Pankreatitis in Deutschland?",
    "options": {
      "A": "Hypothyreose und Diabetes mellitus",
      "B": "Hypertonie und Nikotinabusus",
      "C": "Gallensteine und Alkohol",
      "D": "Laktoseintoleranz und Zöliakie"
    },
    "answer": "C",
    "explanation": "Biliäre Genese und Alkohol machen den größten Teil der akuten Pankreatitiden aus. Seltener sind Hypertriglyzeridämie, Medikamente und ERCP.",
    "id": 171
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Infusionstherapie ist bei akuter Pankreatitis in den ersten Stunden angezeigt?",
    "options": {
      "A": "Gabe von Albumin als Volumenersatz der ersten Wahl bei den meisten Patienten",
      "B": "Zielgerichtete Flüssigkeitszufuhr mit balancierter kristalloider Lösung wie Ringer-Laktat",
      "C": "Restriktive Flüssigkeitsgabe wegen des Risikos eines Lungenödems",
      "D": "Gabe von Glukose 40 Prozent als Hauptinfusion"
    },
    "answer": "B",
    "explanation": "Frühe, bedarfsgerechte Volumentherapie mit Ringer-Laktat verbessert die Perfusion des Pankreas. Zu aggressive Gabe kann Komplikationen verursachen, eine Restriktion verschlechtert das Ergebnis.",
    "id": 172
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Wann soll bei akuter Pankreatitis mit leichtem Verlauf mit der enteralen Ernährung begonnen werden?",
    "options": {
      "A": "Nach mindestens zehn Tagen parenteraler Ernährung",
      "B": "Sobald es klinisch toleriert wird, meist innerhalb von 24 bis 72 Stunden",
      "C": "Erst nach vollständiger Normalisierung der Lipase im Serum und Schmerzfreiheit",
      "D": "Erst nach einer Operation des Pankreas"
    },
    "answer": "B",
    "explanation": "Die frühe orale oder enterale Ernährung senkt Infektionen und Liegedauer. Eine lange Nahrungskarenz ist überholt.",
    "id": 173
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zur revidierten Atlanta-Klassifikation trifft zu?",
    "options": {
      "A": "Eine schwere Pankreatitis liegt vor, sobald Erbrechen und eine Lipase über 1000 U/l zusammentreffen",
      "B": "Eine schwere akute Pankreatitis liegt bei persistierendem Organversagen über 48 Stunden vor",
      "C": "Die Schwere wird erst nach der Operation festgelegt",
      "D": "Die Schwere richtet sich allein nach der Höhe der Lipase"
    },
    "answer": "B",
    "explanation": "Die Klassifikation unterscheidet leicht, mäßig schwer und schwer. Schwer bedeutet persistierendes Organversagen länger als 48 Stunden. Die Lipasehöhe korreliert nicht mit dem Schweregrad.",
    "id": 174
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Bei einer Patientin mit biliärer Pankreatitis und gleichzeitiger Cholangitis. Wann erfolgt die ERCP?",
    "options": {
      "A": "Dringlich, innerhalb von 24 Stunden",
      "B": "Im geplanten Intervall nach der Entlassung, sobald die Entzündung abgeklungen ist und der Patient mobil ist",
      "C": "Erst nach drei Wochen, wenn die Entzündung abgeklungen ist",
      "D": "Erst nach Abklingen der Pankreatitis, weil die ERCP selbst eine Pankreatitis auslösen kann"
    },
    "answer": "A",
    "explanation": "Bei biliärer Pankreatitis mit Cholangitis oder Cholestase ist die frühe ERCP angezeigt. Ohne Cholangitis ist eine routinemäßige frühe ERCP nicht erforderlich.",
    "id": 175
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Wann sind bei Pankreasnekrosen Antibiotika angezeigt?",
    "options": {
      "A": "Bei einem CRP-Anstieg über 50 mg/l, der als Zeichen einer bakteriellen Infektion gewertet wird",
      "B": "Bei nachgewiesener Nekrose als Prophylaxe über sechs Wochen, um eine Infektion zu verhindern",
      "C": "Bei Verdacht auf infizierte Nekrosen, nicht als routinemäßige Prophylaxe",
      "D": "Erst nach einer chirurgischen Nekrosektomie"
    },
    "answer": "C",
    "explanation": "Infizierte Nekrosen werden antibiotisch behandelt und bevorzugt minimalinvasiv debridiert. Eine prophylaktische Gabe ist nicht empfohlen.",
    "id": 176
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient mit chronischer Pankreatitis klagt über Fettstühle und Gewichtsverlust. Welche Untersuchung und Therapie sind passend?",
    "options": {
      "A": "Elastase im Stuhl bestimmen und Pankreasenzyme ersetzen",
      "B": "Calprotectin im Stuhl und Mesalazin",
      "C": "Tissue-Transglutaminase-Antikörper und glutenfreie Kost",
      "D": "Lipase im Serum bestimmen und Ursodesoxycholsäure zu den Mahlzeiten geben"
    },
    "answer": "A",
    "explanation": "Eine exokrine Insuffizienz zeigt sich durch erniedrigte Elastase im Stuhl und wird durch Enzymsubstitution zu den Mahlzeiten behandelt. Die Serumlipase ist bei chronischem Verlauf oft normal.",
    "id": 177
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine 27-jährige Patientin hat blutige Durchfälle, Tenesmen und eine kontinuierliche Entzündung ab dem Rektum. Welche Diagnose passt?",
    "options": {
      "A": "Divertikulitis",
      "B": "Reizdarmsyndrom",
      "C": "Morbus Crohn mit segmentalem Befall",
      "D": "Colitis ulcerosa"
    },
    "answer": "D",
    "explanation": "Die Colitis ulcerosa beginnt im Rektum, breitet sich kontinuierlich nach oral aus und betrifft die Mukosa. Beim Morbus Crohn findet sich ein segmentaler, transmuraler Befall.",
    "id": 178
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welches Merkmal spricht eher für einen Morbus Crohn als für eine Colitis ulcerosa?",
    "options": {
      "A": "Kontinuierliche Entzündung ab dem Rektum ohne Fisteln",
      "B": "Befall, der auf das Kolon und das Rektum begrenzt bleibt und die Schleimhaut betrifft",
      "C": "Transmurale Entzündung mit Fisteln und segmentalem Befall im gesamten Magen-Darm-Trakt",
      "D": "Kryptenabszesse in der Mukosa mit Aussicht auf Heilung durch eine Kolektomie"
    },
    "answer": "C",
    "explanation": "Morbus Crohn kann den gesamten Verdauungstrakt segmental und transmural befallen, es treten Fisteln, Stenosen und Pflastersteinrelief auf. Eine Kolektomie heilt nur die Colitis ulcerosa.",
    "id": 179
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Therapie ist bei leichter bis mittelschwerer distaler Colitis ulcerosa Mittel der ersten Wahl?",
    "options": {
      "A": "Mesalazin lokal als Zäpfchen oder Einlauf",
      "B": "Antibiotika über sechs Wochen",
      "C": "Eine Kolektomie als primäre Maßnahme",
      "D": "Azathioprin als Monotherapie ab dem ersten Tag"
    },
    "answer": "A",
    "explanation": "5-ASA-Präparate sind Basis der Therapie bei leichter bis mittelschwerer Colitis ulcerosa. Bei schweren Schüben werden Steroide und Biologika eingesetzt.",
    "id": 180
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Kontrolle ist bei einer Dauertherapie mit Mesalazin vorgesehen?",
    "options": {
      "A": "Regelmäßige Bestimmung der Lipase wegen möglicher Pankreasschädigung unter Therapie",
      "B": "Halbjährliche Gabe von Vitamin-K-Antagonisten",
      "C": "Regelmäßige Kontrollen von Kreatinin und Urinstatus wegen möglicher Nierentoxizität",
      "D": "Monatliche Kontrolle von Troponin wegen Kardiotoxizität"
    },
    "answer": "C",
    "explanation": "Mesalazin kann selten eine interstitielle Nephritis auslösen, daher sind Nierenwerte zu kontrollieren.",
    "id": 181
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Vor Beginn einer Therapie mit Infliximab bei Morbus Crohn ist welche Untersuchung unerlässlich?",
    "options": {
      "A": "Bestimmung des Tumormarkers CA 19-9 und der Pankreaselastase im Stuhl",
      "B": "Ausschluss einer latenten Tuberkulose und einer Hepatitis B",
      "C": "Durchführung einer Koronarangiografie",
      "D": "Messung des Gastrins im Serum und ein Atemtest auf Helicobacter"
    },
    "answer": "B",
    "explanation": "TNF-alpha-Antikörper erhöhen das Risiko für Reaktivierung von Tuberkulose und Hepatitis B. Ein Screening vor Therapiebeginn gehört zur Standardprozedur.",
    "id": 182
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welches Medikament erfordert vor Therapie eine Bestimmung der Thiopurin-Methyltransferase (TPMT)?",
    "options": {
      "A": "Budesonid",
      "B": "Azathioprin",
      "C": "Mesalazin",
      "D": "Ursodesoxycholsäure"
    },
    "answer": "B",
    "explanation": "Bei niedriger TPMT-Aktivität kann Azathioprin eine schwere Knochenmarksuppression auslösen. Die Aktivität wird vor Therapiebeginn bestimmt.",
    "id": 183
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Bei einem Patienten mit schwerem Colitis-Schub treten Fieber, Tachykardie und eine Kolondilatation von 7 cm im Röntgenbild auf. Welche Komplikation liegt vor?",
    "options": {
      "A": "Gallenkolik mit Darmatonie",
      "B": "Toxisches Megakolon mit Perforationsgefahr",
      "C": "Zöliakie mit Zottenatrophie",
      "D": "Reizdarmsyndrom mit Blähungen und wechselnden Stuhlgewohnheiten"
    },
    "answer": "B",
    "explanation": "Ein Kolondurchmesser über 6 cm bei schwerer Kolitis kennzeichnet das toxische Megakolon. Es ist ein Notfall mit Perforationsrisiko, Therapie sind Steroide, Antibiotika und gegebenenfalls Kolektomie.",
    "id": 184
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ab wann sind bei ausgedehnter Colitis ulcerosa regelmäßige Überwachungskoloskopien wegen Karzinomrisiko angezeigt?",
    "options": {
      "A": "Bei Auftreten von Fieber oder Gewichtsverlust, jedoch ohne feste Intervalle",
      "B": "Etwa acht Jahre nach Krankheitsbeginn",
      "C": "Erst nach dem 70. Lebensjahr",
      "D": "Ab der Diagnose in dreimonatigen Abständen, bis die Schleimhaut abgeheilt ist"
    },
    "answer": "B",
    "explanation": "Das Karzinomrisiko steigt mit Dauer und Ausdehnung der Erkrankung. Überwachungskoloskopien werden etwa acht Jahre nach Beginn empfohlen.",
    "id": 185
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein 65-jähriger Mann hat linksseitigen Unterbauchschmerz, Fieber und Leukozytose. Welche Diagnostik ist bei Verdacht auf Divertikulitis am aussagekräftigsten?",
    "options": {
      "A": "Sonografie oder Computertomografie des Abdomens mit Kontrastmittel",
      "B": "Messung der Pankreaselastase im Stuhl",
      "C": "Koloskopie am selben Tag zur Beurteilung der Schleimhaut",
      "D": "Röntgenuntersuchung des Thorax im Stehen"
    },
    "answer": "A",
    "explanation": "Bildgebung mit Sonografie oder CT sichert die Diagnose und erkennt Komplikationen. Eine Koloskopie in der akuten Phase birgt das Risiko einer Perforation und erfolgt erst nach vier bis sechs Wochen.",
    "id": 186
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zur Behandlung der unkomplizierten Divertikulitis bei immunkompetenten Patienten ist laut aktueller Leitlinie zutreffend?",
    "options": {
      "A": "Eine Antibiotikatherapie kann bei gutem Allgemeinzustand unterbleiben",
      "B": "Eine sofortige Sigmaresektion ist Standard",
      "C": "Eine Antibiotikatherapie über 21 Tage ist bei Divertikulitis in der Leitlinie als Standard vorgesehen",
      "D": "Eine Nahrungskarenz über zwei Wochen ist erforderlich"
    },
    "answer": "A",
    "explanation": "Die Leitlinie erlaubt bei unkomplizierter Divertikulitis den Verzicht auf Antibiotika bei stabilen Patienten ohne Risikofaktoren. Komplizierte Verläufe werden antibiotisch behandelt.",
    "id": 187
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Im CT zeigt sich bei einer Divertikulitis ein parakolischer Abszess von 2 cm. Wie wird die Komplikation nach Hinchey einzuordnen sein?",
    "options": {
      "A": "Hinchey 0 ohne Entzündung",
      "B": "Hinchey Ib, ein kleiner parakolischer Abszess",
      "C": "Hinchey III mit eitriger Peritonitis und Notfalloperation",
      "D": "Hinchey IV mit fäkaler Peritonitis und Notfalloperation"
    },
    "answer": "B",
    "explanation": "Hinchey Ib beschreibt einen kleinen parakolischen Abszess, Hinchey II einen größeren Becken- oder Retroperitonealabszess. Hinchey III und IV sind Peritonitiden und erfordern eine Operation.",
    "id": 188
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine Patientin mit Divertikulitis hat plötzlich diffuse Abwehrspannung und Kotbeimengungen in der freien Bauchhöhle. Welche Therapie ist notwendig?",
    "options": {
      "A": "Orale Antibiotika über sieben Tage und Kontrolle beim Hausarzt in einer Woche",
      "B": "Notfalllaparotomie mit Resektion, gegebenenfalls Hartmann-Situation",
      "C": "Ernährungsberatung mit ballaststoffreicher Kost",
      "D": "Koloskopie zur Sanierung des Befundes"
    },
    "answer": "B",
    "explanation": "Eine freie Perforation mit fäkaler Peritonitis (Hinchey IV) erfordert die sofortige operative Sanierung, häufig mit Anlage eines Stomas nach Hartmann.",
    "id": 189
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Röntgenzeichen sprechen im Abdomenübersicht für einen mechanischen Dünndarmileus?",
    "options": {
      "A": "Verkalkte Gallenblase mit Wandverdickung",
      "B": "Ausgeprägte Stuhlfüllung im Rektum allein",
      "C": "Freie Luft unter dem Zwerchfell mit Pneumoperitoneum",
      "D": "Spiegelbildungen und erweiterte Dünndarmschlingen"
    },
    "answer": "D",
    "explanation": "Spiegelbildungen und dilatierte Schlingen mit Kalibersprung sprechen für einen mechanischen Ileus. Freie Luft deutet auf eine Perforation hin.",
    "id": 190
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welches Auskultationsbefund spricht für einen paralytischen Ileus?",
    "options": {
      "A": "Eine Totenstille über dem Abdomen",
      "B": "Ein systolisches Strömungsgeräusch über der Aorta",
      "C": "Hochgestellte, klingende Darmgeräusche mit Peristaltik",
      "D": "Ein feuchtes Rasseln über der Lunge"
    },
    "answer": "A",
    "explanation": "Beim paralytischen Ileus fehlt die Darmperistaltik. Beim mechanischen Ileus sind die Darmgeräusche anfangs hochgestellt und metallisch klingend.",
    "id": 191
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein 74-jähriger Patient mit Leberzirrhose und HBV-Infektion zeigt in der Sonografie eine Raumforderung von 3 cm. Wie wird das hepatozelluläre Karzinom in der Zirrhose gesichert?",
    "options": {
      "A": "Durch eine Gastroskopie mit Biopsie des Magens",
      "B": "Durch eine perkutane Biopsie der Raumforderung mit histologischer Sicherung vor Therapiebeginn",
      "C": "Durch die alleinige Bestimmung des AFP",
      "D": "Durch ein Multiphasen-CT oder -MRT mit arterieller Anreicherung und Auswaschung ohne Biopsie"
    },
    "answer": "D",
    "explanation": "Bei Zirrhose kann das HCC bildgebend mit typischem Kontrastmittelverhalten (arterielles Enhancement, Washout) ohne Biopsie diagnostiziert werden. AFP ist als alleiniger Marker nicht ausreichend.",
    "id": 192
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Überwachung wird bei Patienten mit Leberzirrhose zur Früherkennung eines hepatozellulären Karzinoms empfohlen?",
    "options": {
      "A": "Eine Oberbauchsonografie alle sechs Monate",
      "B": "Eine Koloskopie in zweijährigem Abstand mit Biopsien des Kolons",
      "C": "Eine Röntgenaufnahme des Thorax jährlich",
      "D": "Eine Gastroskopie in fünfjährigem Abstand als Ersatz für die Sonografie"
    },
    "answer": "A",
    "explanation": "Ein HCC-Screening mit Sonografie im Abstand von sechs Monaten ist bei Zirrhosepatienten empfohlen, AFP kann ergänzend bestimmt werden.",
    "id": 193
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine 35-jährige Frau nimmt in suizidaler Absicht 25 g Paracetamol ein und kommt nach 5 Stunden in die Notaufnahme. Welches Antidot ist angezeigt?",
    "options": {
      "A": "Aktivkohle als einzige Maßnahme",
      "B": "Flumazenil intravenös",
      "C": "Naloxon intravenös",
      "D": "N-Acetylcystein intravenös"
    },
    "answer": "D",
    "explanation": "N-Acetylcystein füllt die Glutathionspeicher auf und verhindert die Leberschädigung durch den toxischen Metaboliten NAPQI. Der Spiegel wird im Rumack-Matthew-Nomogramm ab der vierten Stunde bewertet.",
    "id": 194
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welches Zeichen kennzeichnet ein akutes Leberversagen?",
    "options": {
      "A": "Enzephalopathie und INR über 1,5 bei zuvor gesunder Leber",
      "B": "Eine isolierte Erhöhung des indirekten Bilirubins",
      "C": "Eine isolierte Erhöhung der Gamma-GT",
      "D": "Ein Aszites und Spider naevi bei langjährigem Alkoholkonsum"
    },
    "answer": "A",
    "explanation": "Das akute Leberversagen ist durch Gerinnungsstörung (INR über 1,5) und Enzephalopathie bei vorher gesunder Leber definiert. Es erfordert eine intensivmedizinische Betreuung und Transplantationsabklärung.",
    "id": 195
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Bei einem Patienten mit Alkoholhepatitis wird ein Maddrey-Index von 40 berechnet. Welche Therapie ist zu erwägen?",
    "options": {
      "A": "Hochdosierte Antibiotika als alleinige Therapie",
      "B": "Gabe von Ursodesoxycholsäure 10 mg über ein Jahr",
      "C": "Eine frühe Lebertransplantation bei schwerem Verlauf ohne Prüfung der Abstinenzdauer des Patienten",
      "D": "Prednisolon 40 mg täglich über 28 Tage bei schwerer Alkoholhepatitis, wenn keine Kontraindikation besteht"
    },
    "answer": "D",
    "explanation": "Ein Maddrey-Index von 32 oder mehr kennzeichnet schwere Alkoholhepatitis, bei der Glukokortikoide erwogen werden. Infektionen müssen vorher ausgeschlossen sein.",
    "id": 196
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Wie lautet die aktuelle Bezeichnung der Verfettungserkrankung der Leber?",
    "options": {
      "A": "Metabolisch assoziierte steatotische Lebererkrankung (MASLD)",
      "B": "Nicht-alkoholische Fettlebererkrankung (NAFLD) als gültige Leitlinienbezeichnung",
      "C": "Primär biliäre Cholangitis mit Erhöhung der alkalischen Phosphatase",
      "D": "Autoimmunhepatitis Typ 2"
    },
    "answer": "A",
    "explanation": "Die Nomenklatur wurde 2023 von NAFLD auf MASLD umgestellt. Zentrale Maßnahmen sind Gewichtsreduktion und Behandlung der metabolischen Risikofaktoren.",
    "id": 197
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat gering erhöhtes indirektes Bilirubin nach Fasten, sonst normale Leberwerte. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Primär sklerosierende Cholangitis",
      "B": "Gilbert-Meulengracht-Syndrom, eine harmlose Glukuronidierungsstörung",
      "C": "Dubin-Johnson-Syndrom mit direkter Hyperbilirubinämie und dunklem Urin",
      "D": "Akute Hepatitis B"
    },
    "answer": "B",
    "explanation": "Beim Morbus Meulengracht ist die Glukuronyltransferase vermindert, das indirekte Bilirubin steigt bei Fasten und Infekten. Eine Behandlung ist nicht erforderlich.",
    "id": 198
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zur Zöliakie-Diagnostik trifft zu?",
    "options": {
      "A": "Die Bestimmung von Transglutaminase-IgA und Gesamt-IgA erfolgt unter glutenhaltiger Ernährung",
      "B": "Der Test wird erst nach mehrmonatiger glutenfreier Diät durchgeführt, um die Antikörper zu senken",
      "C": "Die Diagnose wird allein durch eine Stuhlkultur gestellt",
      "D": "Ein Atemtest mit Harnstoff sichert die Diagnose"
    },
    "answer": "A",
    "explanation": "Unter glutenfreier Kost normalisieren sich Antikörper und Histologie, der Test wäre dann falsch negativ. Die Diagnose wird durch Serologie und Dünndarmbiopsie gesichert.",
    "id": 199
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welcher Befund bei der Duodenalbiopsie spricht für Zöliakie?",
    "options": {
      "A": "Zottenatrophie mit Kryptenhyperplasie",
      "B": "Intestinale Metaplasie mit Becherzellen im Ösophagus",
      "C": "Kryptenabszesse im Rektum",
      "D": "Granulome mit Riesenzellen im gesamten Dünndarm"
    },
    "answer": "A",
    "explanation": "Typisch für die Zöliakie sind Zottenatrophie und Kryptenhyperplasie nach Marsh. Granulome sprechen für Morbus Crohn, die intestinale Metaplasie für Barrett.",
    "id": 200
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat eine Dysphagie für feste und flüssige Speisen, Regurgitation und im Breischluck ein Vogelschnabel-Zeichen. Welche Diagnose liegt vor?",
    "options": {
      "A": "Boerhaave-Syndrom mit Perforation",
      "B": "Ösophagusvarizen mit Blutungsneigung",
      "C": "Achalasie, die manometrisch gesichert wird",
      "D": "Barrett-Ösophagus mit Schleimhautumbau"
    },
    "answer": "C",
    "explanation": "Die Achalasie entsteht durch eine fehlende Relaxation des unteren Ösophagussphinkters, die Manometrie sichert die Diagnose. Therapie sind pneumatische Dilatation, Heller-Myotomie oder POEM.",
    "id": 201
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat nach heftigem Erbrechen retrosternale Schmerzen, Hautemphysem und Fieber. Welche Diagnose ist zu vermuten?",
    "options": {
      "A": "Divertikulitis mit Perforation",
      "B": "Boerhaave-Syndrom, eine spontane Ösophagusruptur",
      "C": "Zöliakie mit Malabsorption",
      "D": "Mallory-Weiss-Syndrom mit oberflächlichem Schleimhauteinriss"
    },
    "answer": "B",
    "explanation": "Beim Boerhaave-Syndrom reißt die Ösophaguswand transmural, es kommt zur Mediastinitis. Beim Mallory-Weiss-Syndrom reißt nur die Schleimhaut ein, die Blutung steht meist spontan.",
    "id": 202
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Mann mit chronischem Reflux hat im Befund eine intestinale Metaplasie der distalen Speiseröhre. Welche Konsequenz folgt?",
    "options": {
      "A": "Endoskopische Überwachung wegen des erhöhten Risikos eines Adenokarzinoms",
      "B": "Eine Ösophagusresektion bei Nachweis der Metaplasie, um ein Karzinom zu verhindern",
      "C": "Dauerhafte Gabe von Kortikosteroiden zur Abheilung",
      "D": "Eine glutenfreie Ernährung als alleinige Therapie"
    },
    "answer": "A",
    "explanation": "Der Barrett-Ösophagus ist eine Präkanzerose mit erhöhtem Risiko für das Adenokarzinom. Er wird mit PPI behandelt und endoskopisch überwacht.",
    "id": 203
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Diagnosekriterien sind für das Reizdarmsyndrom nach Rom IV maßgeblich?",
    "options": {
      "A": "Blutiger Stuhl mit Gewichtsverlust, nächtlichem Durchfall und erhöhtem Calprotectin im Stuhl bei Fieber",
      "B": "Erhöhtes Calprotectin im Stuhl und Fieber",
      "C": "Zottenatrophie in der Biopsie des Zwölffingerdarms",
      "D": "Wiederkehrende Bauchschmerzen mit Stuhlveränderungen bei fehlenden Alarmzeichen und unauffälliger Basisdiagnostik"
    },
    "answer": "D",
    "explanation": "Das Reizdarmsyndrom ist eine Ausschlussdiagnose bei chronischen Beschwerden ohne organische Ursache. Alarmzeichen wie Blut im Stuhl, Gewichtsverlust oder nächtlicher Durchfall erfordern weitere Abklärung.",
    "id": 204
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient mit chronischem Durchfall hat ein erhöhtes fäkales Calprotectin. Was spricht das am ehesten?",
    "options": {
      "A": "Für eine Laktoseintoleranz",
      "B": "Für ein Reizdarmsyndrom mit funktionellen Beschwerden",
      "C": "Für eine entzündliche Darmerkrankung",
      "D": "Für eine Zöliakie ohne Entzündung"
    },
    "answer": "C",
    "explanation": "Calprotectin ist ein Entzündungsmarker im Stuhl und hilft, entzündliche Darmerkrankungen von funktionellen Störungen zu unterscheiden.",
    "id": 205
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welches Zeichen spricht bei einem Patienten mit rechtsseitigem Oberbauchschmerz für eine akute Cholezystitis?",
    "options": {
      "A": "Ein negativ-sonografischer Befund bei Gallenkolik",
      "B": "Ein tastbarer Druckschmerz im linken Unterbauch ohne Fieber und ohne Entzündungszeichen",
      "C": "Ein positives Murphy-Zeichen und eine verdickte Gallenblasenwand in der Sonografie",
      "D": "Ein positives Rovsing-Zeichen"
    },
    "answer": "C",
    "explanation": "Murphy-Zeichen und Wandverdickung mit Steinnachweis sind typisch. Das Rovsing-Zeichen gehört zur Appendizitis.",
    "id": 206
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine Patientin hat ein postprandiales Druckgefühl im rechten Oberbauch, das 30 Minuten anhält und spontan abklingt. Sonografisch zeigen sich Gallensteine. Wie ist der Befund einzuordnen?",
    "options": {
      "A": "Cholangitis mit Sepsis",
      "B": "Budd-Chiari-Syndrom mit Aszites",
      "C": "Symptomatische Cholezystolithiasis (Gallenkolik)",
      "D": "Akute Pankreatitis mit Nekrose und Organversagen"
    },
    "answer": "C",
    "explanation": "Kolikartige, nach Mahlzeiten auftretende Schmerzen bei Steinnachweis sprechen für Gallenkolik. Bei Symptomen besteht die Indikation zur Cholezystektomie.",
    "id": 207
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat nach einem Ikterus ein HBsAg positiv und eine HBV-DNA von 10 Millionen IE/ml. Welche Aussage zur Hepatitis D ist zutreffend?",
    "options": {
      "A": "Hepatitis D tritt nur zusammen mit einer Hepatitis-B-Infektion auf",
      "B": "Hepatitis D wird durch die Hepatitis-A-Impfung verhindert",
      "C": "Hepatitis D ist ein fäkal-oral übertragenes Virus",
      "D": "Hepatitis D vermehrt sich selbstständig in der Leberzelle ohne Hilfe eines weiteren Virus"
    },
    "answer": "A",
    "explanation": "Das Hepatitis-D-Virus ist defekt und braucht das HBsAg als Hülle. Die HBV-Impfung schützt daher auch vor HDV.",
    "id": 208
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Maßnahme gilt für ein Neugeborenes einer HBsAg-positiven Mutter?",
    "options": {
      "A": "Abwarten und Impfung im Alter von sechs Monaten zusammen mit der ersten Routineimpfung",
      "B": "Antibiotische Prophylaxe für zwei Wochen",
      "C": "Simultanimpfung mit HBV-Impfstoff und Hepatitis-B-Immunglobulin direkt nach der Geburt",
      "D": "Alleinige Gabe von Immunglobulin ohne Impfung"
    },
    "answer": "C",
    "explanation": "Die aktiv-passive Impfung senkt die vertikale Übertragung. Die Impfserie wird anschließend nach Schema fortgeführt.",
    "id": 209
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Eine Frau mit Leberzirrhose entwickelt plötzlich Aszites, Hepatomegalie und Bauchschmerzen. Die Dopplersonografie zeigt fehlenden Fluss in den Lebervenen. Welche Diagnose liegt vor?",
    "options": {
      "A": "Primär biliäre Cholangitis mit Lebervergrößerung",
      "B": "Hepatitis A",
      "C": "Budd-Chiari-Syndrom, Verschluss der Lebervenen",
      "D": "Akute Cholezystitis"
    },
    "answer": "C",
    "explanation": "Beim Budd-Chiari-Syndrom ist der Lebervenenabfluss gestört. Klassisch sind Aszites, Hepatomegalie und Schmerz. Therapie ist Antikoagulation und gegebenenfalls Intervention.",
    "id": 210
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Nach einer oberen GI-Blutung bei Ulkus wird eine Eradikation durchgeführt. Was folgt für die Rezidivprophylaxe, wenn der Patient weiterhin ASS einnehmen muss?",
    "options": {
      "A": "Eine begleitende PPI-Gabe, solange die Indikation für ASS besteht",
      "B": "Eine monatliche Gabe von Vitamin B12",
      "C": "Der Verzicht auf Begleittherapie, weil das Ulkus abgeheilt ist und die Blutung beendet war",
      "D": "Ein Wechsel von ASS auf niedrig dosiertes Heparin als Langzeitprophylaxe"
    },
    "answer": "A",
    "explanation": "Bei Patienten mit Ulkusanamnese unter ASS senkt ein PPI das Rezidivblutungsrisiko deutlich.",
    "id": 211
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welches Medikament ist zur Therapie eines Rezidivs hepatischer Enzephalopathie nach Lactulose zusätzlich zugelassen?",
    "options": {
      "A": "Haloperidol, ein Neuroleptikum",
      "B": "Rifaximin, ein kaum resorbierbares Antibiotikum",
      "C": "Metoclopramid, ein Prokinetikum zur Magenentleerung",
      "D": "Diazepam, ein Benzodiazepin"
    },
    "answer": "B",
    "explanation": "Rifaximin reduziert die ammoniakbildende Darmflora und senkt die Rezidivrate zusammen mit Lactulose.",
    "id": 212
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zur Hepatitis E in Deutschland trifft zu?",
    "options": {
      "A": "Sie verläuft in der Regel chronisch mit Zirrhose",
      "B": "Sie wird hauptsächlich über Blutprodukte und kontaminierte Spritzen übertragen und verläuft meist chronisch",
      "C": "Sie ist durch die Hepatitis-A-Impfung verhütbar",
      "D": "Sie wird häufig über nicht ausreichend erhitztes Schweinefleisch übertragen und heilt meist spontan aus"
    },
    "answer": "D",
    "explanation": "In Deutschland ist vor allem Genotyp 3 verbreitet, die Übertragung erfolgt zoonotisch. Chronische Verläufe treten vor allem bei Immunsuppression auf.",
    "id": 213
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Was gilt bei einem Patienten mit Aszites, der Spironolacton einnimmt, für die Kontrolle der Laborwerte?",
    "options": {
      "A": "Natrium, Kalium und Kreatinin sind regelmäßig zu kontrollieren",
      "B": "Lipase und Amylase werden wöchentlich kontrolliert",
      "C": "Es werden Blutbild und Leberwerte kontrolliert, Elektrolyte und Kreatinin sind nicht notwendig",
      "D": "Eine Laborkontrolle ist nicht erforderlich"
    },
    "answer": "A",
    "explanation": "Spironolacton kann zu Hyperkaliämie und Niereninsuffizienz führen, Furosemid zu Hypokaliämie und Hyponatriämie.",
    "id": 214
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient mit Colitis ulcerosa und Fieber hat plötzlich massive Blutung und Abdomenschmerz, das Abdomen ist gebläht. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Orale Eisengabe und Kontrolle in vier Wochen",
      "B": "Ambulante Therapie mit Loperamid zur Stuhlverfestigung",
      "C": "Koloskopie in der akuten Phase ohne weitere Vorbereitung oder Bildgebung",
      "D": "Stationäre Aufnahme, intravenöse Steroide, Bildgebung und Chirurgie"
    },
    "answer": "D",
    "explanation": "Schwere Schübe erfordern stationäre Behandlung. Loperamid kann ein toxisches Megakolon begünstigen.",
    "id": 215
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welcher Test ist als nicht invasive Methode zum Nachweis einer aktiven Helicobacter-Infektion vor Therapie geeignet?",
    "options": {
      "A": "Die Messung der Lipase im Serum",
      "B": "Der 13C-Harnstoff-Atemtest oder der Stuhlantigentest",
      "C": "Der Nachweis von Anti-Helicobacter-IgG im Serum zur Kontrolle",
      "D": "Die Bestimmung von Gastrin im Serum"
    },
    "answer": "B",
    "explanation": "Atemtest und Stuhlantigentest weisen eine aktive Infektion nach. Antikörper bleiben nach Ausheilung positiv und eignen sich nicht zur Kontrolle.",
    "id": 216
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient hat Teerstuhl und Hb-Abfall, die Gastroskopie ist unauffällig. Welche weitere Untersuchung kommt als Nächstes in Betracht?",
    "options": {
      "A": "Eine Lungenfunktionsprüfung mit Spirometrie",
      "B": "Eine Koloskopie, gegebenenfalls mit Kapselendoskopie",
      "C": "Eine Elektrokardiografie zur Rhythmusbeurteilung",
      "D": "Eine Leberbiopsie zur Beurteilung der Fibrose und Aktivität"
    },
    "answer": "B",
    "explanation": "Bei Melaena ohne Quelle im oberen Gastrointestinaltrakt kann die Blutung aus Dünndarm oder rechtem Kolon stammen. Koloskopie und Kapselendoskopie sind die logischen nächsten Schritte.",
    "id": 217
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Bei welchem Befund im Stuhl ist ein Test auf okkultes Blut (FIT) als Vorsorge sinnvoll?",
    "options": {
      "A": "Bei akuter Diarrhö mit Fieber zur Erregersuche",
      "B": "Bei Verdacht auf Achalasie zur Beurteilung der Motilität",
      "C": "Bei Verdacht auf eine akute Pankreatitis zur Sicherung der Diagnose",
      "D": "Bei asymptomatischen Personen als Screening zur Darmkrebsvorsorge"
    },
    "answer": "D",
    "explanation": "Der immunologische Stuhltest ist ein Screeningverfahren auf Blut im Stuhl und kein diagnostischer Test bei akuten Beschwerden.",
    "id": 218
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Welche Aussage zu Protonenpumpenhemmern bei Langzeittherapie trifft zu?",
    "options": {
      "A": "Sie sind bei Ulkusanamnese und ASS-Therapie kontraindiziert",
      "B": "Eine Überprüfung ist überflüssig, da die Substanzen ohne Nebenwirkungen sind und die Dosis steigen darf",
      "C": "Die Dosis soll bei Dauertherapie jährlich verdoppelt werden",
      "D": "Die Indikation ist regelmäßig zu prüfen, da Magnesiummangel und Frakturen möglich sind"
    },
    "answer": "D",
    "explanation": "PPI sind wirksam, aber bei Langzeitgebrauch können Hypomagnesiämie, Frakturen und Clostridioides-Infektionen auftreten. Deshalb ist die Indikation regelmäßig zu prüfen.",
    "id": 219
  },
  {
    "domain": "gastro_hepatologie",
    "question": "Ein Patient nimmt seit Jahren Metformin und klagt über Müdigkeit. Wegen einer Autoimmungastritis ist ein Vitamin-B12-Mangel möglich. Welche Therapie ist indiziert?",
    "options": {
      "A": "Eine Gabe von Eisen intravenös als Dauertherapie",
      "B": "Eine parenterale Substitution von Vitamin B12",
      "C": "Eine Gabe von Vitamin K zur Gerinnungsstabilisierung",
      "D": "Eine Gabe von Vitamin C in hoher Dosis"
    },
    "answer": "B",
    "explanation": "Bei fehlendem Intrinsic Factor ist die Resorption von Vitamin B12 gestört, deshalb ist die parenterale Substitution notwendig. Eisen oder Vitamin C beheben diesen Mangel nicht.",
    "id": 220
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein 62-jähriger Mann kommt wegen Müdigkeit. Labor: Hb 8,9 g/dl, MCV 71 fl, Ferritin 6 µg/l. Welcher nächste Schritt ist am wichtigsten?",
    "options": {
      "A": "Sofort Erythrozytenkonzentrate geben und nach drei Monaten kontrollieren",
      "B": "Vitamin B12 intramuskulär geben und den Verlauf beobachten",
      "C": "Knochenmarkpunktion zur Klärung einer aplastischen Anämie veranlassen",
      "D": "Blutungsquelle im Magen-Darm-Trakt mit Gastroskopie und Koloskopie suchen"
    },
    "answer": "D",
    "explanation": "Mikrozytäre Anämie mit sehr niedrigem Ferritin zeigt einen Eisenmangel. Beim älteren Mann ist ein Blutverlust im Magen-Darm-Trakt, etwa durch ein Kolonkarzinom, die wichtigste Ursache und muss endoskopisch abgeklärt werden. B12-Gabe und Knochenmarkpunktion passen nicht zum Befund, und eine Transfusion ist bei stabilem Patienten nicht nötig.",
    "id": 221
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Hämatokrit 0,30 l/l, Erythrozyten 4,5 Mio/µl. Wie hoch ist das MCV?",
    "options": {
      "A": "etwa 15 fl",
      "B": "etwa 135 fl",
      "C": "etwa 67 fl",
      "D": "etwa 29 fl"
    },
    "answer": "C",
    "explanation": "MCV = Hämatokrit in Prozent mal 10, geteilt durch die Erythrozytenzahl in Mio/µl. 300 geteilt durch 4,5 ergibt etwa 67 fl, also eine Mikrozytose. Daran denkt man bei Eisenmangel oder Thalassämie.",
    "id": 222
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welcher Befund passt am besten zu einem Vitamin-B12-Mangel?",
    "options": {
      "A": "Makrozytäre Anämie mit hypersegmentierten Granulozyten und erhöhter Methylmalonsäure",
      "B": "Mikrozytäre Anämie mit niedrigem Ferritin und erhöhtem Transferrin",
      "C": "Normozytäre Anämie mit niedrigen Retikulozyten, erhöhtem Haptoglobin und normalem Ferritin",
      "D": "Makrozytäre Anämie mit Auerstäbchen und Blasten im Blutausstrich"
    },
    "answer": "A",
    "explanation": "Bei B12-Mangel ist die DNA-Synthese gestört, daher entstehen große Erythrozyten und übersegmentierte Neutrophile. Die Methylmalonsäure steigt, weil ihr Abbau B12 braucht. Die anderen Befunde gehören zu Eisenmangel, Bildungsstörung und akuter Leukämie.",
    "id": 223
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient mit Vitamin-B12-Mangel klagt über Kribbeln in den Füßen und Gangunsicherheit. Welche Strukturen sind betroffen?",
    "options": {
      "A": "Vorderhörner mit Untergang der Motoneurone im Rückenmark",
      "B": "Kleinhirnwurm durch eine alkoholische Degeneration",
      "C": "Hinterstränge und Pyramidenbahn (funikuläre Myelose)",
      "D": "Basalganglien mit Verlust dopaminerger Neurone"
    },
    "answer": "C",
    "explanation": "B12-Mangel schädigt das Myelin in Hintersträngen und Pyramidenbahnen. Es entstehen Gefühlsstörungen, Ataxie und Paresen. Vorderhornuntergang, Kleinhirnwurm und Basalganglien sind bei dieser Erkrankung nicht der typische Ort.",
    "id": 224
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Befunde sind bei einer perniziösen Anämie typischerweise nachweisbar?",
    "options": {
      "A": "Antikörper gegen Gliadin mit Zottenatrophie im oberen Dünndarm",
      "B": "Antikörper gegen Mitochondrien mit Cholestase",
      "C": "Antikörper gegen Intrinsic Factor bei atrophischer Gastritis",
      "D": "Antikörper gegen Thrombozyten mit Blutungsneigung"
    },
    "answer": "C",
    "explanation": "Bei der perniziösen Anämie fehlt der Intrinsic Factor, sodass Vitamin B12 im terminalen Ileum nicht aufgenommen wird. Die atrophische Gastritis erhöht zudem das Magenkarzinomrisiko. Die anderen Antikörper gehören zu Zöliakie, primär biliärer Cholangitis und ITP.",
    "id": 225
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Therapie ist bei perniziöser Anämie mit neurologischen Ausfällen richtig?",
    "options": {
      "A": "Orale Eisengabe über sechs Monate bis zur Normalisierung des Ferritins",
      "B": "Folsäure in hoher Dosis über mehrere Wochen ohne Vitamin B12",
      "C": "Vitamin B12 parenteral, zunächst in kurzen Abständen, später als Dauertherapie",
      "D": "Kortisonstoßtherapie mit anschließender Splenektomie"
    },
    "answer": "C",
    "explanation": "Wegen der fehlenden Aufnahme im Darm muss B12 gespritzt werden. Folsäure allein kann das Blutbild bessern, während die Nervenschäden fortschreiten. Eisen und Kortison behandeln andere Ursachen.",
    "id": 226
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Laborkonstellation spricht für eine hämolytische Anämie?",
    "options": {
      "A": "Retikulozyten erniedrigt, Haptoglobin erhöht, LDH normal, direktes Bilirubin erhöht",
      "B": "Retikulozyten erhöht, LDH erhöht, Haptoglobin erniedrigt, indirektes Bilirubin erhöht",
      "C": "Retikulozyten normal, Ferritin erniedrigt, LDH normal, Haptoglobin erhöht",
      "D": "Retikulozyten erhöht, Ferritin erniedrigt, Haptoglobin erhöht, LDH normal"
    },
    "answer": "B",
    "explanation": "Bei Hämolyse zerfallen Erythrozyten vermehrt: LDH und indirektes Bilirubin steigen, Haptoglobin wird verbraucht, das Knochenmark antwortet mit mehr Retikulozyten. Die übrigen Konstellationen zeigen Cholestase oder Eisenmangel.",
    "id": 227
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Eine 45-jährige Frau hat Ikterus, Splenomegalie und Hb 7,2 g/dl. Der direkte Coombs-Test ist positiv. Welche Erstlinientherapie ist angezeigt?",
    "options": {
      "A": "Intravenöse Eisensubstitution mit Kontrolle nach vier Wochen",
      "B": "Glukokortikoide wie Prednisolon bei Wärmeautoantikörpern",
      "C": "Hochdosierte Vitamin-B12-Gabe mit anschließender Folsäure",
      "D": "Sofortige Splenektomie ohne vorherige medikamentöse Therapie"
    },
    "answer": "B",
    "explanation": "Ein positiver direkter Coombs-Test beweist eine Autoimmunhämolyse. Erste Wahl bei Wärmeautoantikörpern sind Glukokortikoide, bei Versagen folgen Rituximab oder Splenektomie. Eisen und B12 behandeln keine Hämolyse.",
    "id": 228
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zu Retikulozyten bei Anämie trifft zu?",
    "options": {
      "A": "Sie sind bei Hämolyse erniedrigt, weil das Knochenmark erschöpft ist und nicht mehr antwortet",
      "B": "Sie sind bei Blutung oder Hämolyse erhöht, bei Bildungsstörung erniedrigt",
      "C": "Sie sind bei aplastischer Anämie erhöht wegen großer Reifungsreserve",
      "D": "Sie liegen unabhängig von der Ursache im Normbereich"
    },
    "answer": "B",
    "explanation": "Retikulozyten zeigen, ob das Knochenmark antwortet. Bei Blutverlust und Hämolyse steigen sie, bei Aplasie, Eisen- oder B12-Mangel bleiben sie niedrig. Damit trennt man Verlust von Bildungsstörung.",
    "id": 229
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ferritin 420 µg/l, Transferrinsättigung 12 %, MCV 78 fl bei einem Patienten mit metastasiertem Kolonkarzinom. Welche Deutung ist am wahrscheinlichsten?",
    "options": {
      "A": "Eisenmangelanämie durch Blutverlust, die oral substituiert werden sollte",
      "B": "Thalassaemia minor mit normalem Ferritin bei Mikrozytose",
      "C": "Anämie bei chronischer Erkrankung mit gestörter Eisenverwertung",
      "D": "Hämochromatose mit Eisenüberladung und hoher Transferrinsättigung"
    },
    "answer": "C",
    "explanation": "Ferritin ist ein Akute-Phase-Protein und steigt bei Tumor und Entzündung. Bei niedriger Transferrinsättigung ist das Eisen im Speicher blockiert. Reiner Eisenmangel hätte ein niedriges Ferritin, eine Hämochromatose eine hohe Transferrinsättigung.",
    "id": 230
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welcher Befund unterscheidet eine Thalassaemia minor von einem Eisenmangel?",
    "options": {
      "A": "Erniedrigtes Ferritin bei Mikrozytose und niedriger Erythrozytenzahl",
      "B": "Erhöhte Transferrinsättigung bei Makrozytose und Hämolysezeichen",
      "C": "Normales MCV mit deutlich erhöhten Retikulozyten",
      "D": "Normales Ferritin bei Mikrozytose und oft erhöhter Erythrozytenzahl"
    },
    "answer": "D",
    "explanation": "Bei Thalassämie sind die Eisenspeicher gefüllt, das Ferritin ist normal, die Zellen sind klein und zahlreich. Beim Eisenmangel sind Ferritin und Erythrozytenzahl erniedrigt. Eisengabe nützt bei Thalassaemia minor nicht.",
    "id": 231
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Was muss unmittelbar vor der Gabe eines Erythrozytenkonzentrats am Bett erfolgen?",
    "options": {
      "A": "Mitgabe einer Glukoselösung über dieselbe Leitung wie das Konzentrat",
      "B": "AB0-Identitätstest des Empfängers und Kontrolle der Konserve",
      "C": "Auswertung der Kreuzprobe erst nach Ende der Transfusion",
      "D": "Aufwärmen der Konserve im Wasserbad auf 50 Grad"
    },
    "answer": "B",
    "explanation": "Die Verwechslung von Patient und Konserve ist die gefährlichste Transfusionsfehlerquelle. Daher werden Patienten- und Konservendaten verglichen und der Bedside-Test durchgeführt. Mit Erythrozyten wird nur isotone Kochsalzlösung über dieselbe Leitung gegeben, und Erwärmen auf 50 Grad zerstört die Zellen.",
    "id": 232
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Fünf Minuten nach Beginn einer Transfusion treten Fieber, Rückenschmerzen, Hypotonie und dunkler Urin auf. Was ist die erste Maßnahme?",
    "options": {
      "A": "Transfusion verlangsamen, Paracetamol geben und das Befinden beobachten",
      "B": "Restkonserve verwerfen und mit einem neuen Konzentrat fortfahren",
      "C": "Transfusion stoppen, Zugang behalten, Blutgruppe und Konserve prüfen",
      "D": "Breite Antibiotika geben, da eine Sepsis am wahrscheinlichsten ist"
    },
    "answer": "C",
    "explanation": "Das Bild passt zu einer akuten hämolytischen Reaktion bei AB0-Unverträglichkeit. Die Transfusion wird sofort beendet, der Zugang bleibt für Volumen und Medikamente erhalten, und die Identität wird geprüft. Die Konserve wird aufbewahrt und nicht verworfen.",
    "id": 233
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Strategie entspricht der Querschnitts-Leitlinie Hämotherapie?",
    "options": {
      "A": "Liberale Transfusion schon bei Hb unter 12 g/dl, um Symptomen vorzubeugen",
      "B": "Erst bei Hb unter 3 g/dl, unabhängig von Symptomen und Kreislaufreserve",
      "C": "Jeweils zwei Konzentrate pro Gabe, unabhängig von Ausgangswert und Befinden des Patienten",
      "D": "Restriktiv transfundieren, Entscheidung nach Symptomen und Kompensationsfähigkeit"
    },
    "answer": "D",
    "explanation": "Transfusionen bergen Risiken und werden zurückhaltend eingesetzt. Entscheidend sind Hb, Herz-Kreislauf-Reserve, Blutungsaktivität und Symptome der Minderversorgung. Meist wird zunächst ein einzelnes Konzentrat gegeben und dann neu beurteilt.",
    "id": 234
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welcher Knochenmarkbefund passt zur aplastischen Anämie?",
    "options": {
      "A": "Panzytopenie mit dichter Infiltration durch Blasten",
      "B": "Panzytopenie mit leerem, fettreichem Knochenmark ohne Blastenvermehrung",
      "C": "Isolierte Thrombozytopenie mit vermehrten Megakaryozyten",
      "D": "Isolierte Leukozytose mit Linksverschiebung und toxischen Granulationen"
    },
    "answer": "B",
    "explanation": "Bei der aplastischen Anämie ist die Blutbildung erloschen, das Mark ist hypozellulär und durch Fett ersetzt. Blasten fehlen, was sie von der akuten Leukämie trennt. Eine isolierte Thrombozytopenie mit vielen Megakaryozyten spricht für ITP.",
    "id": 235
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Leukozyten 2.400/µl. Differenzialblutbild: Segmentkernige 10 %, Stabkernige 5 %, Lymphozyten 80 %, Monozyten 5 %. Wie hoch ist die absolute Neutrophilenzahl und wie ist sie einzuordnen?",
    "options": {
      "A": "240 pro µl, schwere Neutropenie",
      "B": "1.920 pro µl, leichte Neutropenie",
      "C": "360 pro µl, schwere Neutropenie",
      "D": "2.400 pro µl, normale Neutrophilenzahl"
    },
    "answer": "C",
    "explanation": "Neutrophile sind Segmentkernige plus Stabkernige: 15 % von 2.400 sind 360 pro µl. Unter 500 pro µl spricht man von schwerer Neutropenie mit hohem Infektionsrisiko. 1.920 pro µl wären die Lymphozyten.",
    "id": 236
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Konstellation entspricht einer febrilen Neutropenie?",
    "options": {
      "A": "Neutrophile unter 500/µl und Körpertemperatur von mindestens 38,3 °C einmalig",
      "B": "Neutrophile unter 4.000/µl und Körpertemperatur über 37,5 °C einmalig",
      "C": "Leukozyten über 12.000/µl und Körpertemperatur ab 39 °C an drei Tagen",
      "D": "Neutrophile unter 1.500/µl ohne Fieber unter laufender Chemotherapie"
    },
    "answer": "A",
    "explanation": "Üblich ist eine Neutrophilenzahl unter 500/µl (oder ein erwarteter Abfall darunter) mit Fieber von mindestens 38,3 °C einmalig oder 38,0 °C über eine Stunde. Es handelt sich um einen onkologischen Notfall.",
    "id": 237
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein 56-Jähriger hat am Tag 9 einer Chemotherapie wegen Kolonkarzinoms 38,6 °C, Neutrophile 200/µl, Blutdruck 110/70 mmHg und keinen Infektfokus. Wie gehen Sie vor?",
    "options": {
      "A": "Antibiogramm abwarten und erst nach 48 Stunden mit Antibiotika beginnen",
      "B": "Orales Ciprofloxacin ambulant geben und nach drei Tagen kontrollieren",
      "C": "Fieber mit Paracetamol senken und am nächsten Morgen klinisch neu beurteilen",
      "D": "Blutkulturen abnehmen, innerhalb einer Stunde Piperacillin/Tazobactam i.v."
    },
    "answer": "D",
    "explanation": "Bei febriler Neutropenie zählt die Zeit, denn eine Sepsis kann sich in Stunden entwickeln. Nach Blutkulturen wird sofort eine pseudomonaswirksame Breitbandtherapie gegeben. Abwarten oder ambulante orale Therapie sind nicht vertretbar.",
    "id": 238
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zu G-CSF (Filgrastim) bei Chemotherapie ist richtig?",
    "options": {
      "A": "Es verkürzt die Neutropeniedauer, Gabe frühestens 24 Stunden nach der Chemotherapie",
      "B": "Es wird am selben Tag gleichzeitig mit der Chemotherapie verabreicht",
      "C": "Es ersetzt bei febriler Neutropenie die antibiotische Therapie und verhindert Infektionen",
      "D": "Es steigert die Erythrozytenzahl und ersetzt bei Anämie die Transfusion"
    },
    "answer": "A",
    "explanation": "G-CSF fördert die Granulozytenreifung. Gleichzeitige Gabe würde die sich teilenden Vorläuferzellen gerade für die Chemotherapie sensibilisieren, deshalb erfolgt es frühestens 24 Stunden danach. Antibiotika ersetzt es nicht.",
    "id": 239
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Thrombozyten 18.000/µl im EDTA-Blut bei einem beschwerdefreien Patienten ohne Blutungszeichen. Was ist der nächste Schritt?",
    "options": {
      "A": "Sofortige Thrombozytentransfusion wegen Blutungsgefahr",
      "B": "Beginn von Prednisolon unter der Verdachtsdiagnose ITP",
      "C": "Absetzen aller Medikamente und Knochenmarkpunktion am selben Tag",
      "D": "Kontrolle im Citratblut und Blutausstrich auf Thrombozytenaggregate"
    },
    "answer": "D",
    "explanation": "Ohne Blutungszeichen ist eine EDTA-bedingte Pseudothrombozytopenie möglich, bei der die Plättchen im Röhrchen verklumpen. Ein Citratröhrchen und der Ausstrich klären das. Eine Therapie wäre unnötig und möglicherweise schädlich.",
    "id": 240
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welcher Befund ist für eine akute myeloische Leukämie typisch?",
    "options": {
      "A": "Philadelphia-Chromosom mit Granulozyten in verschiedenen Reifungsstufen",
      "B": "Smudge-Zellen und eine Lymphozytose über 5.000/µl",
      "C": "Reed-Sternberg-Zellen im Lymphknotenbiopsat",
      "D": "Mindestens 20 % Blasten im Knochenmark, teils mit Auerstäbchen"
    },
    "answer": "D",
    "explanation": "Die AML ist durch eine Blastenvermehrung im Knochenmark (in der Regel mindestens 20 %) gekennzeichnet, Auerstäbchen sind spezifisch. Philadelphia-Chromosom, Smudge-Zellen und Reed-Sternberg-Zellen gehören zu CML, CLL und Hodgkin-Lymphom.",
    "id": 241
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Eine 34-Jährige hat Hämatome und Zahnfleischbluten, Fibrinogen niedrig, D-Dimere hoch. Im Ausstrich finden sich Promyelozyten mit Auerstäbchen, t(15;17) ist nachgewiesen. Was ist richtig?",
    "options": {
      "A": "Imatinib 400 mg täglich beginnen, da ein BCR-ABL-Nachweis vorliegt",
      "B": "Sofort ATRA geben und die Gerinnungsstörung mitbehandeln",
      "C": "Erst die Bestätigung der Zytogenetik abwarten, danach eine Chemotherapie beginnen",
      "D": "Rituximab mit CHOP-Schema über sechs Zyklen geben"
    },
    "answer": "B",
    "explanation": "Die akute Promyelozytenleukämie ist ein Notfall mit hohem Blutungsrisiko durch Hyperfibrinolyse und DIC. ATRA wird schon bei klinischem Verdacht begonnen, nicht erst nach der Genetik. Imatinib und R-CHOP sind für andere Erkrankungen vorgesehen.",
    "id": 242
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zur chronischen myeloischen Leukämie trifft zu?",
    "options": {
      "A": "t(9;22) mit BCR-ABL, Standard sind Tyrosinkinaseinhibitoren wie Imatinib",
      "B": "t(15;17) mit PML-RARA, Standardtherapie ist die Gabe von ATRA",
      "C": "t(14;18) mit BCL2-Überexpression, Standardtherapie ist R-CHOP als Chemoimmuntherapie",
      "D": "JAK2-V617F-Mutation, Standardtherapie ist Aderlass mit niedrig dosiertem ASS"
    },
    "answer": "A",
    "explanation": "Das Philadelphia-Chromosom t(9;22) erzeugt das Fusionsgen BCR-ABL mit konstant aktiver Tyrosinkinase. Imatinib hemmt sie und hat die Prognose grundlegend verbessert. Die anderen Zuordnungen betreffen APL, follikuläres Lymphom und Polycythaemia vera.",
    "id": 243
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein 72-Jähriger fällt mit Leukozyten 45.000/µl auf, davon 80 % reife kleine Lymphozyten, im Ausstrich Gumprecht-Kernschatten. Keine B-Symptome, Hb 13,5 g/dl, Thrombozyten normal, kaum Lymphknoten. Wie gehen Sie vor?",
    "options": {
      "A": "Sofortiger Beginn einer Chemoimmuntherapie mit Fludarabin und Rituximab",
      "B": "Allogene Stammzelltransplantation als erster Therapieschritt",
      "C": "Bestrahlung der Milz zur Vorbeugung einer Vergrößerung",
      "D": "Beobachten (Watch and wait), im frühen Stadium kein Vorteil durch Therapie"
    },
    "answer": "D",
    "explanation": "Die CLL im frühen, asymptomatischen Stadium wird nicht behandelt. Therapieindikationen sind etwa Zytopenien, B-Symptome, rasche Lymphknotenvergrößerung oder kurze Lymphozytenverdopplungszeit.",
    "id": 244
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient mit AML hat Leukozyten 220.000/µl, Dyspnoe und Verwirrtheit. Welche Komplikation steht im Vordergrund und was ist wichtig?",
    "options": {
      "A": "Leukostase mit Hypoxie und Hirnsymptomen, rasche Zytoreduktion und Hydratation",
      "B": "Hyperviskosität durch ein Paraprotein, Therapie mit Plasmapherese und Hydratation",
      "C": "Septische Embolie durch Endokarditis, Therapie mit Antibiotika",
      "D": "Kompensierte Polyglobulie, Therapie mit Aderlass"
    },
    "answer": "A",
    "explanation": "Sehr hohe Blastenzahlen verstopfen kleine Gefäße in Lunge und Gehirn. Notwendig sind schnelle Zytoreduktion, Hydratation und Tumorlyseprophylaxe. Erythrozytentransfusionen werden eher vermieden, weil sie die Viskosität erhöhen.",
    "id": 245
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Hb 19,5 g/dl, Hämatokrit 58 %, Leukozyten und Thrombozyten erhöht, Juckreiz nach warmer Dusche, Erythropoetin erniedrigt. Welche Zuordnung stimmt?",
    "options": {
      "A": "JAK2-V617F, Aderlass und niedrig dosiertes ASS",
      "B": "BCR-ABL-Fusion, Imatinib täglich in Standarddosis",
      "C": "NPM1-Mutation, intensive Induktionschemotherapie",
      "D": "FLT3-ITD-Mutation, sofortige Stammzelltransplantation"
    },
    "answer": "A",
    "explanation": "Polycythaemia vera zeigt Panmyelose, niedriges Erythropoetin und meist JAK2-V617F. Ziel ist ein Hämatokrit unter 45 % durch Aderlass, dazu ASS gegen Thrombosen. Die anderen Mutationen gehören zu CML und AML.",
    "id": 246
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum myelodysplastischen Syndrom ist richtig?",
    "options": {
      "A": "Meist Kinder mit Lymphozytose und Übergang in eine chronische lymphatische Leukämie",
      "B": "Polyglobulie mit JAK2-Mutation, Juckreiz und erhöhten Thrombozyten bei Älteren mit Hautrötung",
      "C": "Meist ältere Patienten mit Zytopenien und Dysplasie, mit Risiko des Übergangs in eine AML",
      "D": "Zytopenien ohne Veränderung des Knochenmarks und Übergang in ein Myelom"
    },
    "answer": "C",
    "explanation": "Beim MDS ist die Blutbildung ineffektiv und dysplastisch, deshalb bestehen trotz zellreichem Mark Zytopenien. Je mehr Blasten, desto größer das Risiko der AML-Entwicklung.",
    "id": 247
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein 26-Jähriger hat schmerzlose Halslymphknoten, Nachtschweiß, 12 % Gewichtsverlust in fünf Monaten und Fieber bis 38,5 °C. Histologisch finden sich Reed-Sternberg-Zellen. Welche Aussage stimmt?",
    "options": {
      "A": "Burkitt-Lymphom mit hoher Proliferation, behandelt mit sechs Zyklen R-CHOP",
      "B": "Klassisches Hodgkin-Lymphom, Chemotherapie je nach Stadium mit Strahlentherapie",
      "C": "CLL im Stadium Binet A, die zunächst beobachtet wird",
      "D": "Infektiöse Mononukleose mit Lymphknotenschwellung, symptomatisch behandelt"
    },
    "answer": "B",
    "explanation": "Reed-Sternberg-Zellen sichern das Hodgkin-Lymphom. Fieber, Nachtschweiß und Gewichtsverlust sind B-Symptome und gehören ins Stadium. Behandelt wird mit Chemotherapie, je nach Stadium kombiniert mit Bestrahlung.",
    "id": 248
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Kombination definiert die B-Symptome bei Lymphomen?",
    "options": {
      "A": "Fieber über 38 °C, Nachtschweiß und Gewichtsverlust von mehr als 10 % in sechs Monaten",
      "B": "Fieber über 37 °C, Husten und Gewichtsverlust von mehr als 5 % in einem Monat",
      "C": "Nachtschweiß, Juckreiz und Gewichtsverlust von mehr als 2 kg in zwei Wochen",
      "D": "Fieber über 39 °C, Kopfschmerz und Appetitlosigkeit über mindestens drei Tage"
    },
    "answer": "A",
    "explanation": "B-Symptome sind unerklärtes Fieber über 38 °C, Drenching Nachtschweiß und ein Gewichtsverlust über 10 % innerhalb von sechs Monaten. Sie sind prognostisch wichtig und beeinflussen die Stadieneinteilung.",
    "id": 249
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Es sind zwei Lymphknotenregionen oberhalb des Zwerchfells befallen, B-Symptome fehlen. Welches Ann-Arbor-Stadium liegt vor?",
    "options": {
      "A": "Stadium IA",
      "B": "Stadium IIIA",
      "C": "Stadium IVB",
      "D": "Stadium IIA"
    },
    "answer": "D",
    "explanation": "Stadium II bedeutet Befall von zwei oder mehr Lymphknotenregionen auf einer Zwerchfellseite, der Zusatz A bedeutet fehlende B-Symptome. Stadium III betrifft beide Seiten, Stadium IV den extranodalen Organbefall.",
    "id": 250
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum diffus großzelligen B-Zell-Lymphom stimmt?",
    "options": {
      "A": "Häufigstes aggressives Non-Hodgkin-Lymphom, Standard ist Rituximab plus CHOP",
      "B": "Indolentes Lymphom, das wie die frühe CLL zunächst beobachtet wird",
      "C": "Häufigstes Lymphom bei Kindern, Standardtherapie ist das ABVD-Schema",
      "D": "Ausgehend von T-Zellen, Standardtherapie ist der Tyrosinkinaseinhibitor Imatinib"
    },
    "answer": "A",
    "explanation": "Das DLBCL wächst rasch, ist aber mit R-CHOP in vielen Fällen heilbar. Rituximab richtet sich gegen CD20 auf B-Zellen. Beobachtung ist bei indolenten Formen möglich, nicht bei aggressiven.",
    "id": 251
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Beschreibung passt zum Burkitt-Lymphom?",
    "options": {
      "A": "Translokation t(14;18) mit BCL2-Aktivierung und niedriger Proliferationsrate bei langsamem Verlauf",
      "B": "Translokation t(11;14) mit Cyclin D1 und Befall des Magens",
      "C": "Translokation t(8;14) mit c-MYC-Aktivierung und sehr hoher Proliferationsrate",
      "D": "Translokation t(9;22) mit BCR-ABL und ausgeprägter Leukozytose"
    },
    "answer": "C",
    "explanation": "Beim Burkitt-Lymphom aktiviert t(8;14) das Gen c-MYC. Die Proliferation ist extrem hoch, die Verdopplungszeit kurz, deshalb besteht ein hohes Risiko für ein spontanes Tumorlysesyndrom.",
    "id": 252
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Zuordnung von Translokation und Erkrankung ist FALSCH?",
    "options": {
      "A": "t(15;17) kennzeichnet die akute Promyelozytenleukämie",
      "B": "t(9;22) kennzeichnet das follikuläre Lymphom",
      "C": "t(8;14) kennzeichnet das Burkitt-Lymphom",
      "D": "t(11;14) kennzeichnet das Mantelzelllymphom"
    },
    "answer": "B",
    "explanation": "Das follikuläre Lymphom trägt t(14;18) mit BCL2-Überexpression. t(9;22) ist das Philadelphia-Chromosom der CML. Die anderen Zuordnungen sind korrekt.",
    "id": 253
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Was ist vor Beginn einer Therapie mit Rituximab zu prüfen?",
    "options": {
      "A": "Hepatitis-B-Status (HBsAg und Anti-HBc) wegen Reaktivierungsgefahr",
      "B": "Eisenstatus wegen drohender Eisenüberladung durch die Therapie",
      "C": "Gerinnungsfaktoren wegen erhöhter Blutungsneigung unter Rituximab",
      "D": "Vitamin-D-Spiegel wegen eines drohenden Knochenschwunds"
    },
    "answer": "A",
    "explanation": "Anti-CD20-Antikörper können eine ruhende Hepatitis B reaktivieren und fulminante Verläufe auslösen. Bei positiven Markern ist eine antivirale Prophylaxe nötig.",
    "id": 254
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Befunde gehören zu den CRAB-Kriterien des Plasmozytoms?",
    "options": {
      "A": "Hyperkalzämie, Niereninsuffizienz, Anämie, Knochenläsionen",
      "B": "Hypokalzämie, nephrotisches Syndrom, Polyglobulie, Knochenzysten",
      "C": "Hyperkalzämie, Leberzirrhose, Thrombozytose, Knochenmetastasen",
      "D": "Hypokalzämie, Hyperurikämie, Anämie, Osteoporose"
    },
    "answer": "A",
    "explanation": "CRAB steht für Calcium erhöht, Renal (Niereninsuffizienz), Anämie und Bone (Osteolysen). Eines dieser Zeichen gilt zusammen mit der Plasmazellvermehrung als behandlungsbedürftig.",
    "id": 255
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Bei Verdacht auf ein multiples Myelom wird welche Basisdiagnostik veranlasst?",
    "options": {
      "A": "Skelettszintigrafie und CA 19-9 im Serum als Basisprogramm",
      "B": "AFP und CEA im Serum mit Sonografie des Abdomens zur Tumorsuche",
      "C": "Immunfixation in Serum und Urin, freie Leichtketten, Knochenmarkbiopsie, Low-Dose-Ganzkörper-CT",
      "D": "Blutsenkung, Röntgen-Thorax und Bestimmung des Gesamteiweißes im Serum, ergänzt um Urinteststreifen und Beckenübersicht"
    },
    "answer": "C",
    "explanation": "Gesucht werden das Paraprotein, die klonale Plasmazellvermehrung und Endorganschäden. Die Skelettszintigrafie ist unempfindlich, weil Myelomherde meist keinen Knochenumbau auslösen.",
    "id": 256
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Myelompatient hat Calcium 3,4 mmol/l, Polyurie, Verstopfung und Verwirrtheit. Was ist richtig?",
    "options": {
      "A": "Kalziumreiche Kost und hochdosiertes Vitamin D zur Gegenregulation",
      "B": "Ein Thiaziddiuretikum zur Steigerung der Kalziumausscheidung",
      "C": "Calcitriol und Flüssigkeitsbeschränkung",
      "D": "Reichlich isotone Kochsalzlösung i.v., danach ein Bisphosphonat"
    },
    "answer": "D",
    "explanation": "Die Hyperkalzämie macht eine Exsikkose, daher steht die Rehydratation am Anfang. Bisphosphonate hemmen die Osteoklasten. Thiazide und Vitamin D würden das Calcium weiter erhöhen.",
    "id": 257
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Gesamtcalcium 2,9 mmol/l bei Albumin 25 g/l (Norm 40 g/l). Wie hoch ist das albuminkorrigierte Calcium?",
    "options": {
      "A": "Etwa 2,6 mmol/l",
      "B": "Etwa 2,9 mmol/l",
      "C": "Etwa 3,2 mmol/l",
      "D": "Etwa 3,5 mmol/l"
    },
    "answer": "C",
    "explanation": "Korrigiertes Calcium = gemessenes Calcium plus 0,02 mal (40 minus Albumin in g/l). Hier 2,9 plus 0,02 mal 15 gleich 3,2 mmol/l. Das ist eine echte Hyperkalzämie, die das Gesamtcalcium wegen des Albuminmangels unterschätzt.",
    "id": 258
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage beschreibt eine MGUS?",
    "options": {
      "A": "Plasmazellen über 60 % im Knochenmark mit CRAB-Zeichen und sofortigem Therapiebedarf",
      "B": "M-Gradient über 50 g/l mit Osteolysen, die eine Therapie erfordern",
      "C": "M-Gradient unter 30 g/l, Plasmazellen unter 10 %, keine Endorganschäden, jährliche Kontrolle",
      "D": "Leichtketten im Urin mit akuter Niereninsuffizienz"
    },
    "answer": "C",
    "explanation": "Die MGUS ist eine Vorstufe ohne Organschaden, die mit etwa 1 % pro Jahr in ein Myelom übergehen kann. Sie wird kontrolliert und nicht behandelt.",
    "id": 259
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Nebenwirkung und Vorbeugung gehören zu Bisphosphonaten und Denosumab?",
    "options": {
      "A": "Kieferknochennekrose, daher zahnärztliche Sanierung vor Therapiebeginn",
      "B": "Hämorrhagische Zystitis, daher Mesna-Gabe und reichlich Flüssigkeit",
      "C": "Periphere Neuropathie, daher Gabe von Vitamin-B-Präparaten",
      "D": "Lungenfibrose, daher Gabe von Kortison"
    },
    "answer": "A",
    "explanation": "Nach Zahnextraktionen unter antiresorptiver Therapie kann der Kiefer freiliegend nekrotisch werden. Deshalb werden Zähne vorher saniert. Zystitis, Neuropathie und Fibrose sind Nebenwirkungen anderer Zytostatika.",
    "id": 260
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Eine 30-jährige Frau hat Petechien, Thrombozyten 12.000/µl, sonst normales Blutbild, kein Medikament, die Milz ist nicht vergrößert. Was ist richtig?",
    "options": {
      "A": "Glukokortikoide wie Prednisolon bei Blutungszeichen und sehr niedriger Zahl",
      "B": "Vorsorgliche Thrombozytentransfusion mit Wiederholung im Abstand von zwei Tagen bei Kontrollwerten unter 50.000/µl",
      "C": "Splenektomie als erste Maßnahme noch vor der medikamentösen Therapie",
      "D": "Heparin in niedriger Dosis zur Vorbeugung von Thrombosen bei Immobilität"
    },
    "answer": "A",
    "explanation": "Die ITP ist eine Ausschlussdiagnose mit autoimmunem Plättchenabbau. Bei Blutungen oder sehr niedrigen Werten beginnt man mit Glukokortikoiden. Transfusionen sind wegen des raschen Abbaus nur bei lebensbedrohlicher Blutung sinnvoll.",
    "id": 261
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Am Tag 7 nach Beginn von Enoxaparin nach einer Hemikolektomie fallen die Thrombozyten von 280.000 auf 90.000/µl, zusätzlich tritt eine Beinvenenthrombose auf. Wie gehen Sie vor?",
    "options": {
      "A": "Auf ein anderes niedermolekulares Heparin wechseln und abwarten",
      "B": "Heparin sofort beenden, mit Argatroban oder Danaparoid antikoagulieren",
      "C": "Thrombozyten transfundieren und das Heparin weitergeben",
      "D": "Phenprocoumon sofort beginnen und das Heparin schrittweise ausschleichen"
    },
    "answer": "B",
    "explanation": "Bei Verdacht auf HIT Typ II (Abfall um mehr als 50 % nach 5 bis 14 Tagen, Thrombose) wird jedes Heparin gestoppt und ein nicht kreuzreagierender Gerinnungshemmer gegeben. Phenprocoumon darf in der Akutphase nicht gegeben werden, weil es eine Mikrothrombose verstärken kann.",
    "id": 262
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Fieber, neurologische Ausfälle, Thrombozytopenie, Schistozyten, Kreatinin erhöht, Coombs-Test negativ, ADAMTS13-Aktivität unter 10 %. Was ist die Therapie?",
    "options": {
      "A": "Thrombozytenkonzentrate zur Anhebung auf Werte über 50.000/µl",
      "B": "Heparin in therapeutischer Dosis als alleiniger Behandlung",
      "C": "Plasmaaustausch mit Glukokortikoiden, eventuell mit Caplacizumab",
      "D": "Cephalosporin über sieben Tage ohne weitere Maßnahmen"
    },
    "answer": "C",
    "explanation": "Die thrombotisch-thrombozytopenische Purpura beruht auf einem ADAMTS13-Mangel mit Thrombozytenverbrauch in Mikrothromben. Plasmaaustausch ersetzt das Enzym und entfernt Antikörper. Thrombozytengabe kann die Thrombenbildung anheizen.",
    "id": 263
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Konstellation passt zur Verbrauchskoagulopathie (DIC)?",
    "options": {
      "A": "Thrombozyten und Fibrinogen niedrig, D-Dimere hoch, Quick erniedrigt",
      "B": "Thrombozyten niedrig, Fibrinogen hoch, D-Dimere normal, aPTT verkürzt",
      "C": "Thrombozyten hoch, D-Dimere hoch, Fibrinogen normal, Quick normal",
      "D": "Thrombozyten normal, Fibrinogen niedrig, D-Dimere normal, Quick erhöht"
    },
    "answer": "A",
    "explanation": "Bei der DIC werden Plättchen und Gerinnungsfaktoren verbraucht und die Fibrinolyse läuft verstärkt: Thrombozyten, Fibrinogen und Quick fallen, D-Dimere steigen. Entscheidend ist die Behandlung der Grunderkrankung, etwa der Sepsis.",
    "id": 264
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum hämolytisch-urämischen Syndrom nach EHEC-Infektion ist richtig?",
    "options": {
      "A": "Frühe Antibiotikagabe verhindert das HUS zuverlässig und senkt das Nierenrisiko",
      "B": "Shigatoxin schädigt das Endothel, Antibiotika und Antidiarrhoika sind zu meiden",
      "C": "Thrombozytentransfusionen sind Standard bei niedrigen Werten",
      "D": "Hochdosiertes Heparin schützt die Niere"
    },
    "answer": "B",
    "explanation": "Das Shigatoxin führt zu Hämolyse, Thrombozytopenie und Nierenversagen. Antibiotika können die Toxinfreisetzung fördern, Motilitätshemmer die Verweildauer erhöhen. Therapiert werden Flüssigkeit, Dialyse bei Bedarf und Transfusion nur bei klarer Indikation.",
    "id": 265
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Mann hat Gelenkblutungen, die aPTT ist verlängert, Quick und Thrombozyten sind normal. Welche Aussage trifft zu?",
    "options": {
      "A": "Hämophilie B mit autosomal dominanter Vererbung, Therapie mit PPSB",
      "B": "Hämophilie A mit Faktor-VIII-Mangel, X-chromosomal rezessiv, Faktor-VIII-Ersatz",
      "C": "Faktor-VII-Mangel mit Blutungen, Therapie mit Vitamin K",
      "D": "Faktor-XIII-Mangel, autosomal rezessiv vererbt, Therapie mit Frischplasma"
    },
    "answer": "B",
    "explanation": "Isolierte aPTT-Verlängerung mit normalem Quick weist auf einen Mangel im intrinsischen System. Hämophilie A ist X-chromosomal rezessiv vererbt und betrifft fast nur Männer. Therapiert wird mit dem fehlenden Faktor.",
    "id": 266
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum von-Willebrand-Syndrom trifft zu?",
    "options": {
      "A": "Seltene X-chromosomale Erkrankung mit Gelenkblutungen und normaler Blutungszeit bei Männern, Therapie mit Faktor VIII",
      "B": "Erworbene Thrombozytopenie mit Antikörpern gegen Thrombozyten, die mit Glukokortikoiden behandelt wird",
      "C": "Vitamin-K-Mangel mit verlängertem Quick und Gelenkblutungen, Therapie mit Frischplasma",
      "D": "Häufigste angeborene Blutungsneigung mit Schleimhautblutungen, Desmopressin bei leichter Form"
    },
    "answer": "D",
    "explanation": "Der von-Willebrand-Faktor vermittelt die Plättchenadhäsion und schützt Faktor VIII. Typisch sind Nasenbluten, Zahnfleisch- und Regelblutungen. Desmopressin setzt gespeicherten Faktor frei.",
    "id": 267
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient unter Phenprocoumon hat INR 9 und eine aktive Magenblutung. Welche Maßnahme ist am besten?",
    "options": {
      "A": "Protamin intravenös in der Höhe der verabreichten Phenprocoumon-Dosis",
      "B": "Idarucizumab 5 g intravenös als Kurzinfusion",
      "C": "Desmopressin als Nasenspray in hoher Dosis",
      "D": "Vitamin K intravenös zusammen mit Prothrombinkomplexkonzentrat (PPSB)"
    },
    "answer": "D",
    "explanation": "Bei lebensbedrohlicher Blutung unter Vitamin-K-Antagonisten braucht man sofort die Faktoren II, VII, IX und X (PPSB). Vitamin K bewirkt die dauerhafte Wiederherstellung. Protamin gehört zu Heparin, Idarucizumab zu Dabigatran.",
    "id": 268
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient unter Dabigatran benötigt eine Notfalloperation bei perforierter Appendizitis. Welches Antidot ist vorhanden?",
    "options": {
      "A": "Protamin, das Dabigatran im Blut bindet und neutralisiert",
      "B": "Idarucizumab, ein spezifisches Antikörperfragment, das Dabigatran bindet und neutralisiert",
      "C": "Vitamin K, das die Faktoren in der Leber neu bildet und die Gerinnung normalisiert",
      "D": "Tranexamsäure als spezifischer Gegenspieler der Wirkung im Blut"
    },
    "answer": "B",
    "explanation": "Idarucizumab bindet Dabigatran und hebt dessen Wirkung innerhalb von Minuten auf. Vitamin K und Protamin haben keine Wirkung auf direkte Thrombinhemmer.",
    "id": 269
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Unfraktioniertes Heparin wird wie kontrolliert und gegebenenfalls antagonisiert?",
    "options": {
      "A": "Mit der INR, bei Überdosierung wirkt Vitamin K",
      "B": "Mit dem Quick-Wert, bei Überdosierung wirkt Idarucizumab",
      "C": "Mit der aPTT, bei Überdosierung wirkt Protamin",
      "D": "Mit dem Fibrinogen, bei Überdosierung wirkt Tranexamsäure"
    },
    "answer": "C",
    "explanation": "Unfraktioniertes Heparin verlängert die aPTT. Protamin bindet Heparin und hebt die Wirkung auf. INR und Vitamin K gehören zu Phenprocoumon.",
    "id": 270
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Eine Frau hat wiederholte Thrombosen, die aPTT ist verlängert und korrigiert im Mischversuch nicht. Welche Erklärung trifft zu?",
    "options": {
      "A": "Hämophilie A mit Blutungsrisiko, Faktorersatz ist nötig",
      "B": "Von-Willebrand-Syndrom, Desmopressin ist indiziert, das häufigste angeborene Leiden",
      "C": "Vitamin-K-Mangel, Vitamin K ist zu geben, mit Kontrolle des Quick-Wertes am Folgetag",
      "D": "Lupusantikoagulans bei Antiphospholipid-Syndrom, Thromboserisiko trotz verlängerter aPTT"
    },
    "answer": "D",
    "explanation": "Hemmkörper gegen Phospholipide verlängern den Test in vitro, im Körper fördern sie aber Thrombosen. Man antikoaguliert. Bei einem Faktormangel würde der Mischversuch die aPTT korrigieren.",
    "id": 271
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Laborkonstellation ist für ein Tumorlysesyndrom typisch?",
    "options": {
      "A": "Hyperkaliämie, Hyperphosphatämie, Hyperurikämie und Hypokalzämie",
      "B": "Hypokaliämie, Hypophosphatämie, Hypourikämie und Hyperkalzämie",
      "C": "Hyperkaliämie, Hypophosphatämie, Hyperurikämie und Hyperkalzämie",
      "D": "Hyponatriämie, Hyperphosphatämie, Hypourikämie und Hypokalzämie"
    },
    "answer": "A",
    "explanation": "Beim Zellzerfall gelangen Kalium, Phosphat und Nukleinsäuren ins Blut. Phosphat bindet Calcium und senkt es, Harnsäure steigt. Gefahr sind Herzrhythmusstörungen und akutes Nierenversagen.",
    "id": 272
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Bei einem Burkitt-Lymphom mit hoher Tumorlast soll vor der Chemotherapie das Tumorlysesyndrom verhindert werden. Was ist richtig?",
    "options": {
      "A": "Flüssigkeitsrestriktion und Kaliumgabe zum Ausgleich des Verlustes mit Kontrolle der Kaliumwerte am Folgetag",
      "B": "Reichlich Hydratation, Rasburicase bei hohem Risiko, Allopurinol bei niedrigem Risiko",
      "C": "Phosphatreiche Kost und Calcium i.v. zur Vorbeugung",
      "D": "Abwarten und Laborwerte erst nach der ersten Gabe prüfen"
    },
    "answer": "B",
    "explanation": "Hydratation fördert die Ausscheidung. Rasburicase baut Harnsäure schnell ab, Allopurinol hemmt nur die Neubildung. Kalium und Calcium werden nicht prophylaktisch zugeführt.",
    "id": 273
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Vor der Gabe von Rasburicase muss ausgeschlossen werden:",
    "options": {
      "A": "eine Penicillinallergie wegen einer Kreuzreaktion",
      "B": "ein G6PD-Mangel wegen Hämolyse und Methämoglobinbildung",
      "C": "eine Hämophilie wegen eines Blutungsrisikos",
      "D": "eine Hypothyreose wegen nötiger Dosisanpassung"
    },
    "answer": "B",
    "explanation": "Beim Abbau der Harnsäure entsteht Wasserstoffperoxid, das bei G6PD-Mangel Erythrozyten zerstört. Die anderen Faktoren spielen für Rasburicase keine Rolle.",
    "id": 274
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Nebenwirkung gehört zu Cisplatin?",
    "options": {
      "A": "Nephrotoxizität, Ototoxizität und Polyneuropathie, Vorbeugung durch Hydratation",
      "B": "Kumulative Kardiotoxizität, Vorbeugung durch Dexrazoxan",
      "C": "Hämorrhagische Zystitis, Vorbeugung durch Mesna und Hydratation",
      "D": "Lungenfibrose, Vorbeugung durch Dosisgrenze und Lungenfunktionstests vor dem nächsten Zyklus"
    },
    "answer": "A",
    "explanation": "Cisplatin wird renal ausgeschieden und schädigt Tubuli, Innenohr und Nerven. Hydratation und Kontrolle des Kreatinins sind Standard. Kardiotoxizität, Zystitis und Lungenfibrose gehören zu Anthrazyklinen, Cyclophosphamid und Bleomycin.",
    "id": 275
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Zuordnung von Zytostatikum und Nebenwirkung ist FALSCH?",
    "options": {
      "A": "Bleomycin: Lungenfibrose als dosisabhängige Nebenwirkung",
      "B": "Doxorubicin: kumulative Kardiomyopathie mit Dosisgrenze",
      "C": "Vincristin: hämorrhagische Zystitis mit Mesna-Vorbeugung",
      "D": "Oxaliplatin: kälteausgelöste Missempfindungen an Händen und Mund"
    },
    "answer": "C",
    "explanation": "Die hämorrhagische Zystitis gehört zu Cyclophosphamid und Ifosfamid (Acrolein), Mesna schützt. Vincristin macht eine Polyneuropathie. Die anderen Zuordnungen stimmen.",
    "id": 276
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Warum wird bei Ifosfamid oder hochdosiertem Cyclophosphamid Mesna gegeben?",
    "options": {
      "A": "Es senkt die Harnsäure und verhindert ein Tumorlysesyndrom unter der Therapie",
      "B": "Es hemmt die Übelkeit über die Blockade von Serotoninrezeptoren",
      "C": "Es bindet das toxische Acrolein im Urin, verhindert hämorrhagische Zystitis",
      "D": "Es schützt den Herzmuskel vor der Wirkung von Anthrazyklinen"
    },
    "answer": "C",
    "explanation": "Acrolein schädigt das Urothel. Mesna wird in den Nieren aktiv und neutralisiert es. Ausreichende Trinkmenge unterstützt den Schutz.",
    "id": 277
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welches Gegenmittel und welche Begleitmaßnahme gehören zu hochdosiertem Methotrexat?",
    "options": {
      "A": "Vitamin K und Hydratation mit Glukoselösung zur Verdünnung",
      "B": "Mesna und forcierte Diurese mit Furosemid",
      "C": "Folinsäure (Leucovorin) und alkalische Hydratation",
      "D": "Acetylcystein und Flüssigkeitsbeschränkung"
    },
    "answer": "C",
    "explanation": "Methotrexat hemmt die Dihydrofolatreduktase. Folinsäure umgeht den Block in gesunden Zellen, alkalischer Urin und Hydratation fördern die Ausscheidung.",
    "id": 278
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Nach dem ersten Zyklus Capecitabin treten schwere Mukositis, Diarrhö und Neutropenie auf. Welche Ursache ist zu erwägen?",
    "options": {
      "A": "Mangel an Glukose-6-Phosphat-Dehydrogenase mit Hämolyse",
      "B": "Mangel an Thiopurin-Methyltransferase mit gestörtem Abbau",
      "C": "Mangel an Pseudocholinesterase mit verlängerter Wirkung",
      "D": "Mangel an Dihydropyrimidindehydrogenase (DPD) mit verzögertem Abbau"
    },
    "answer": "D",
    "explanation": "DPD baut Fluoropyrimidine ab. Bei Mangel kommt es zu lebensbedrohlicher Toxizität. Deshalb wird die DPYD-Genotypisierung vor Therapie empfohlen.",
    "id": 279
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient unter Vincristin klagt über Taubheit der Finger und seit Tagen über fehlenden Stuhlgang. Was steckt dahinter?",
    "options": {
      "A": "Tumorlyse mit Hyperkalzämie, Therapie mit Calcitonin",
      "B": "Strahlenenteritis, Therapie mit Loperamid und Flüssigkeit",
      "C": "Hypothyreose mit Darmträgheit, Therapie mit Thyroxin",
      "D": "Neurotoxizität mit autonomer Beteiligung, vorbeugend Abführmittel"
    },
    "answer": "D",
    "explanation": "Vincristin schädigt sensible und autonome Nerven bis zum paralytischen Ileus. Obstipationsprophylaxe gehört zur Therapie. Loperamid würde das Problem verschärfen.",
    "id": 280
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Antiemese-Prophylaxe ist bei hochemetogener Chemotherapie mit Cisplatin vorgesehen?",
    "options": {
      "A": "Metoclopramid bei Bedarf als Einzelsubstanz",
      "B": "5-HT3-Antagonist, NK1-Antagonist (Aprepitant) und Dexamethason",
      "C": "Butylscopolamin und Loperamid zur Vorbeugung",
      "D": "Lorazepam vor der Gabe zur Dämpfung der Übelkeit und der Angst"
    },
    "answer": "B",
    "explanation": "Die Kombination wirkt auf mehrere Rezeptorwege und beugt akuter und verzögerter Übelkeit vor. Metoclopramid oder Lorazepam genügen bei Cisplatin nicht.",
    "id": 281
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Sechs Wochen nach Beginn von Nivolumab treten acht wässrige Stühle am Tag und Bauchschmerzen auf. Was ist richtig?",
    "options": {
      "A": "Immunvermittelte Kolitis, Infektion ausschließen, Glukokortikoide, Therapiepause",
      "B": "Laktoseintoleranz annehmen und eine laktosefreie Diät empfehlen und den Verlauf abwarten",
      "C": "Tumorlyse annehmen und Rasburicase geben",
      "D": "Loperamid verordnen und den Verlauf abwarten"
    },
    "answer": "A",
    "explanation": "Checkpoint-Inhibitoren können Autoimmunreaktionen an Darm, Lunge, Leber und Haut auslösen. Bei Kolitis werden Infektionen wie Clostridioides ausgeschlossen und Glukokortikoide gegeben.",
    "id": 282
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum Tumormarker CEA ist richtig?",
    "options": {
      "A": "Er eignet sich zum Screening gesunder Personen auf ein Kolonkarzinom",
      "B": "Er eignet sich zur Verlaufskontrolle nach Kolonkarzinomresektion, nicht zum Screening",
      "C": "Er ist spezifisch für das hepatozelluläre Karzinom und dient der Verlaufskontrolle bei Zirrhose",
      "D": "Er ist bei Rauchern und Entzündungen nicht erhöht und daher besonders spezifisch"
    },
    "answer": "B",
    "explanation": "CEA ist nicht tumorspezifisch und auch bei Rauchern, Entzündungen und Leberkrankheiten erhöht. Ein Anstieg nach Operation kann ein Rezidiv anzeigen.",
    "id": 283
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Was gilt für CA 19-9?",
    "options": {
      "A": "Es ist ein spezifischer Marker für das Magenkarzinom und wird von Cholestase nicht beeinflusst",
      "B": "Es dient zur Erkennung des HCC bei Zirrhose und zur Kontrolle der Therapie",
      "C": "Es kann bei Cholestase auch ohne Tumor erhöht sein und eignet sich nicht zum Screening",
      "D": "Es ist bei Lewis-negativen Patienten besonders hoch und deshalb besonders aussagekräftig"
    },
    "answer": "C",
    "explanation": "CA 19-9 wird vor allem beim Pankreas- und Gallenwegskarzinom zur Verlaufskontrolle eingesetzt. Etwa 5 bis 10 % der Menschen sind Lewis-negativ und bilden es nicht.",
    "id": 284
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient mit Leberzirrhose hat AFP 1.200 ng/ml und eine neue Raumforderung der Leber. Woran ist zu denken?",
    "options": {
      "A": "Leberhämangiom, das nach einem Jahr kontrolliert wird, da es meist gutartig bleibt",
      "B": "Hepatozelluläres Karzinom, weitere Abklärung mit kontrastverstärkter CT oder MRT der Leber",
      "C": "Fokale noduläre Hyperplasie ohne Kontrollbedarf, da gutartig und ohne Wachstum",
      "D": "Leberabszess, der mit Antibiotika und Drainage behandelt wird, Kontrolle des Fiebers nach drei Tagen"
    },
    "answer": "B",
    "explanation": "Ein stark erhöhtes AFP bei Zirrhose spricht für ein HCC. Typisch sind arterielle Anreicherung und frühes Auswaschen in CT oder MRT, dann ist oft keine Biopsie nötig.",
    "id": 285
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum immunologischen Stuhltest (FIT) ist richtig?",
    "options": {
      "A": "Er weist Eisen im Stuhl nach, ein positiver Befund erfordert Eisengabe",
      "B": "Er ersetzt die Koloskopie bei zweimaligem negativem Ergebnis",
      "C": "Er ist bei Patienten mit Hämorrhoiden zuverlässig und nach fleischfreier Diät aussagekräftig",
      "D": "Er weist verstecktes menschliches Hämoglobin nach, positiver Befund erfordert Koloskopie"
    },
    "answer": "D",
    "explanation": "Der FIT erkennt menschliches Globin spezifisch und braucht keine Diät. Ein positiver Test macht eine Koloskopie zur Klärung der Blutungsquelle nötig.",
    "id": 286
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Kolonkarzinom UICC-Stadium III wurde R0 reseziert. Wie geht es weiter?",
    "options": {
      "A": "Beobachtung mit halbjährlichen CEA-Kontrollen und Koloskopie",
      "B": "Adjuvante Strahlentherapie des Kolons nach Resektion",
      "C": "Adjuvante Chemotherapie mit Oxaliplatin-Kombination über drei bis sechs Monate",
      "D": "Nachträgliche neoadjuvante Radiochemotherapie vor einer Zweitoperation"
    },
    "answer": "C",
    "explanation": "Stadium III bedeutet Lymphknotenbefall. Hier senkt eine adjuvante Chemotherapie mit 5-FU oder Capecitabin plus Oxaliplatin das Rezidivrisiko. Bestrahlung hat beim Kolon keinen Platz.",
    "id": 287
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Rektumkarzinom 5 cm ab ano ist als cT3 cN+ eingestuft. Was ist richtig?",
    "options": {
      "A": "Primäre Resektion und bei Rezidiv Strahlentherapie des Beckens, Chemotherapie bei späteren Metastasen",
      "B": "Adjuvante Bestrahlung nach Operation ohne Vorbehandlung",
      "C": "Neoadjuvante Radiochemotherapie oder Kurzzeitbestrahlung, danach totale mesorektale Exzision",
      "D": "Palliative Chemotherapie ohne Operation und ohne Bestrahlung"
    },
    "answer": "C",
    "explanation": "Beim lokal fortgeschrittenen Rektumkarzinom im unteren und mittleren Drittel senkt eine Vorbehandlung die Lokalrezidivrate. Danach wird mesorektal reseziert.",
    "id": 288
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum Lynch-Syndrom stimmt?",
    "options": {
      "A": "Defekt der DNA-Mismatch-Reparatur mit Mikrosatelliteninstabilität, Kolon- und Endometriumkarzinom",
      "B": "APC-Mutation mit hundertfachen Adenomen schon im Jugendalter, Kolektomie später, Risiko für Dünndarmkarzinom",
      "C": "STK11-Mutation mit Pigmentflecken der Lippen und Polypen im Dünndarm",
      "D": "KRAS-Keimbahnmutation mit Polyposis im Magen und Zwölffingerdarm"
    },
    "answer": "A",
    "explanation": "Das Lynch-Syndrom (HNPCC) wird autosomal dominant vererbt und führt zu früh auftretenden Karzinomen ohne massive Polyposis. Die Amsterdam-Kriterien und die MSI-Testung unterstützen die Diagnose.",
    "id": 289
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Welche Aussage zum Magenkarzinom stimmt?",
    "options": {
      "A": "Helicobacter pylori ist Risikofaktor, der diffuse Typ nach Lauren enthält Siegelringzellen",
      "B": "Der intestinale Typ nach Lauren ist der typische Siegelringzelltyp",
      "C": "Helicobacter pylori schützt vor dem Magenkarzinom und senkt das Risiko, Eradikation wird vermieden",
      "D": "Der Virchow-Lymphknoten liegt axillär auf der rechten Seite"
    },
    "answer": "A",
    "explanation": "Chronische Gastritis durch H. pylori führt über Atrophie zum intestinalen Karzinom. Der diffuse Typ wächst infiltrierend. Der Virchow-Lymphknoten liegt supraklavikulär links.",
    "id": 290
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein 62-Jähriger hat schmerzlosen Ikterus, eine tastbare prallelastische Gallenblase und Gewichtsverlust. Woran denken Sie?",
    "options": {
      "A": "Choledocholithiasis mit Kolik, ERCP ohne vorherige Bildgebung",
      "B": "Pankreaskopfkarzinom, Abklärung mit kontrastverstärkter CT oder Endosonografie",
      "C": "Akute Cholezystitis, Antibiotika und Cholezystektomie in den nächsten Tagen",
      "D": "Hepatitis A, Serologie und Abwarten des Verlaufs"
    },
    "answer": "B",
    "explanation": "Beim Courvoisier-Zeichen verlegt ein Tumor den Gallengang und die Gallenblase ist erweitert und nicht schmerzhaft. Bei Steinen ist sie meist geschrumpft und die Kolik schmerzhaft.",
    "id": 291
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Was gilt für ein resektables Pankreaskopfkarzinom?",
    "options": {
      "A": "Partielle Duodenopankreatektomie mit anschließender adjuvanter Chemotherapie",
      "B": "Primäre Bestrahlung ohne Operation",
      "C": "Chemotherapie ohne Operation, weil eine Resektion keinen Nutzen hat",
      "D": "Beobachtung mit regelmäßiger Kontrolle des CA 19-9 im Serum"
    },
    "answer": "A",
    "explanation": "Nur die Resektion bietet eine Heilungschance. Die adjuvante Chemotherapie senkt das Rezidivrisiko.",
    "id": 292
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein 65-jähriger Raucher hat eine zentrale Lungenraumforderung, Natrium 118 mmol/l, hohe Urinosmolalität und ist euvolämisch. Welche Paraneoplasie liegt vor?",
    "options": {
      "A": "Hyperkalzämie durch PTHrP bei Plattenepithelkarzinom",
      "B": "Cushing-Syndrom durch ein Nebennierenadenom",
      "C": "Addison-Krise durch Nebennierenmetastasen",
      "D": "SIADH bei kleinzelligem Bronchialkarzinom"
    },
    "answer": "D",
    "explanation": "Kleinzellige Karzinome bilden ADH. Es folgt eine Hyponatriämie bei erhaltener Euvolämie. Plattenepithelkarzinome bilden eher PTHrP.",
    "id": 293
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Schulterschmerz, Ptosis, Miosis und Schwäche der Handmuskeln bei einem Raucher. Welche Ursache ist am wahrscheinlichsten?",
    "options": {
      "A": "Bandscheibenvorfall mit Wurzelkompression C6",
      "B": "Hirnstamminfarkt mit Wallenberg-Syndrom und Schluckstörung",
      "C": "Sulcus-ulnaris-Syndrom mit Ulnarisneuropathie am Ellenbogen, Therapie mit Schienung",
      "D": "Pancoast-Tumor der Lungenspitze mit Infiltration von Grenzstrang und Plexus"
    },
    "answer": "D",
    "explanation": "Ein Tumor der Lungenspitze verursacht Schmerzen, eine Horner-Trias und Ausfälle der Hand. Eine Bandscheibe löst kein Horner-Syndrom aus.",
    "id": 294
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Wie wird eine wandernde oberflächliche Thrombophlebitis als Zeichen einer Tumorkoagulopathie bezeichnet?",
    "options": {
      "A": "Trousseau-Syndrom",
      "B": "Courvoisier-Zeichen",
      "C": "Virchow-Trias",
      "D": "Chvostek-Zeichen"
    },
    "answer": "A",
    "explanation": "Das Trousseau-Syndrom ist typisch für Pankreas- und andere muzinöse Karzinome. Die Virchow-Trias beschreibt Thromboseursachen, Courvoisier die tastbare Gallenblase.",
    "id": 295
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Was bedeutet die Residualtumorklassifikation R0?",
    "options": {
      "A": "Mikroskopischer Tumorrest am Schnittrand",
      "B": "Kein Residualtumor, die Schnittränder sind tumorfrei",
      "C": "Makroskopischer Tumorrest nach der Resektion",
      "D": "Keine Lymphknotenmetastasen im Resektat nachweisbar"
    },
    "answer": "B",
    "explanation": "R0 bedeutet vollständige Entfernung im Gesunden. R1 ist ein mikroskopischer, R2 ein makroskopischer Rest. Das N-Stadium betrifft die Lymphknoten.",
    "id": 296
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient ist ambulant und selbstständig, hält sich aber tagsüber mehr als die Hälfte der Wachzeit außerhalb des Bettes auf und kann nicht arbeiten. Welcher ECOG-Status liegt vor?",
    "options": {
      "A": "ECOG 0",
      "B": "ECOG 1",
      "C": "ECOG 3",
      "D": "ECOG 2"
    },
    "answer": "D",
    "explanation": "ECOG 2 beschreibt Selbstversorgung bei Arbeitsunfähigkeit, die Hälfte der Wachzeit oder mehr außerhalb des Bettes. Bei ECOG 3 ist man mehr als die Hälfte der Zeit bettlägerig und eingeschränkt in der Selbstversorgung.",
    "id": 297
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Wo wird beim Erwachsenen üblicherweise eine Knochenmarkpunktion durchgeführt?",
    "options": {
      "A": "Am Wirbelkörper L4 unter CT-Steuerung in Lokalanästhesie mit anschließender Zytologie",
      "B": "Am proximalen Femurschaft in Narkose mit Knochenbohrung",
      "C": "Am Schädeldach in Lokalanästhesie mit Punktionsnadel",
      "D": "Am hinteren Beckenkamm in Lokalanästhesie, Aspirat und Stanzbiopsie"
    },
    "answer": "D",
    "explanation": "Der hintere Beckenkamm ist sicher zugänglich und hat viel blutbildendes Mark. Aspirat dient der Zytologie, die Stanze der Histologie.",
    "id": 298
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Ein Patient mit bekanntem Bronchialkarzinom hat neue Rückenschmerzen, Beinschwäche und Blasenentleerungsstörung. Was ist angezeigt?",
    "options": {
      "A": "Physiotherapie und Schmerzmittel mit Kontrolle in zwei Wochen",
      "B": "Lumbalpunktion zur Liquordiagnostik in der Notaufnahme, danach Entscheidung über Bildgebung am Folgetag",
      "C": "Röntgen der Lendenwirbelsäule und Entlassung mit Ibuprofen",
      "D": "Dringende MRT der gesamten Wirbelsäule, Dexamethason, Strahlentherapie oder Operation"
    },
    "answer": "D",
    "explanation": "Eine metastatische Rückenmarkkompression ist ein onkologischer Notfall. Rasche Entlastung kann die Gehfähigkeit retten. Ein Verzögern führt zu bleibender Querschnittlähmung.",
    "id": 299
  },
  {
    "domain": "haematologie_onkologie",
    "question": "Gesichtsschwellung, gestaute Halsvenen und Atemnot bei einem Patienten mit Mediastinaltumor. Was trifft zu?",
    "options": {
      "A": "Lungenarterienembolie, sofortige Lysetherapie",
      "B": "Obere Einflussstauung durch die Raumforderung, Oberkörperhochlagerung, rasche Bildgebung",
      "C": "Herzbeuteltamponade, sofortige Perikardpunktion",
      "D": "Anaphylaxie, Adrenalin intramuskulär und Volumengabe, danach Antihistaminikum und Kortison"
    },
    "answer": "B",
    "explanation": "Die obere Hohlvene wird durch den Tumor komprimiert. Man lagert hoch, sichert die Diagnose zügig und behandelt den Tumor, etwa mit Bestrahlung oder Chemotherapie.",
    "id": 300
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein 68-jähriger Patient mit Pneumonie hat eine Atemfrequenz von 26/min, einen systolischen Blutdruck von 92 mmHg und ist zeitlich desorientiert. Welcher qSOFA-Wert liegt vor?",
    "options": {
      "A": "3 Punkte, da alle drei Kriterien erfüllt sind",
      "B": "2 Punkte, da Blutdruck und Atemfrequenz zählen",
      "C": "1 Punkt, da die Vigilanz allein bewertet wird",
      "D": "0 Punkte, da der Blutdruck über 90 mmHg liegt"
    },
    "answer": "A",
    "explanation": "Der qSOFA zählt Atemfrequenz ab 22/min, systolischen Blutdruck bis 100 mmHg und veränderte Bewusstseinslage. Hier sind alle drei erfüllt. Ab 2 Punkten ist eine Sepsis wahrscheinlich und eine rasche Diagnostik nötig.",
    "id": 301
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Wie ist eine Sepsis nach der Sepsis-3-Definition beschrieben?",
    "options": {
      "A": "Lebensbedrohliche Organdysfunktion durch fehlregulierte Wirtsantwort auf eine Infektion",
      "B": "Nachweis von Bakterien in der Blutkultur zusammen mit mindestens zwei erfüllten SIRS-Kriterien",
      "C": "Fieber über 38 Grad mit Leukozytose und erhöhtem CRP bei bekanntem Infektfokus",
      "D": "Infektion mit hypotensiver Kreislaufreaktion trotz ausreichender Flüssigkeitszufuhr"
    },
    "answer": "A",
    "explanation": "Sepsis-3 definiert die Sepsis über die Organdysfunktion (SOFA-Anstieg um mindestens 2 Punkte). SIRS-Kriterien und positive Blutkulturen sind nicht mehr Teil der Definition. Die Hypotonie trotz Volumen kennzeichnet den septischen Schock.",
    "id": 302
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient im septischen Schock benötigt nach 30 ml/kg Kristalloid weiter Vasopressoren, um einen mittleren arteriellen Druck von 65 mmHg zu halten. Welches Katecholamin gilt als Mittel der ersten Wahl?",
    "options": {
      "A": "Dobutamin zur Steigerung des Herzzeitvolumens",
      "B": "Dopamin in niedriger Nierendosis",
      "C": "Noradrenalin als Vasopressor der ersten Wahl",
      "D": "Adrenalin als Dauerinfusion von Beginn an"
    },
    "answer": "C",
    "explanation": "Noradrenalin ist der Vasopressor der ersten Wahl im septischen Schock. Dobutamin ist ein Inotropikum für eine zusätzliche Pumpschwäche. Dopamin hat mehr Rhythmusstörungen und keinen Vorteil, Adrenalin ist ein Zusatz bei weiter bestehender Hypotonie.",
    "id": 303
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Maßnahme sollte bei Verdacht auf Sepsis vor der ersten Antibiotikagabe erfolgen, sofern sie die Therapie nicht verzögert?",
    "options": {
      "A": "Einmalige Abnahme eines Urinstatus zum Ausschluss eines Harnwegsinfekts",
      "B": "Abnahme von zwei Blutkulturpaaren aus getrennten Punktionsstellen",
      "C": "Bestimmung des Procalcitonins als Voraussetzung für den Therapiebeginn",
      "D": "Durchführung einer Lumbalpunktion zur Ausbreitungsdiagnostik"
    },
    "answer": "B",
    "explanation": "Blutkulturen sollen vor der Antibiotikagabe abgenommen werden, in der Regel aerob und anaerob aus zwei Punktionsstellen. Procalcitonin dient der Verlaufsbeurteilung und darf den Beginn nicht verzögern. Eine Lumbalpunktion ist ohne Meningitisverdacht nicht angezeigt.",
    "id": 304
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Innerhalb welcher Zeit soll bei septischem Schock die kalkulierte Breitspektrum-Antibiotikatherapie begonnen werden?",
    "options": {
      "A": "Nach Vorliegen des Antibiogramms am Folgetag der Aufnahme",
      "B": "Erst nach Wachstum in der Blutkultur, frühestens nach zwölf Stunden",
      "C": "Innerhalb der ersten Stunde nach Erkennen des Schocks",
      "D": "Nach 6 Stunden, wenn die Volumengabe versagt hat"
    },
    "answer": "C",
    "explanation": "Im septischen Schock verschlechtert jede Stunde Verzögerung die Überlebenschance, daher gilt eine Gabe innerhalb einer Stunde. Auf das Antibiogramm wird nicht gewartet, es dient später der Deeskalation.",
    "id": 305
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit Sepsis hat einen infizierten Psoasabszess. Welche Maßnahme ist neben Antibiotika entscheidend?",
    "options": {
      "A": "Fokussanierung durch Drainage oder Operation so früh wie möglich",
      "B": "Verlängerung der Antibiotikatherapie auf drei Wochen ohne Eingriff",
      "C": "Abwarten der Fieberkurve unter hochdosiertem Breitspektrumantibiotikum",
      "D": "Gabe von Immunglobulinen zur Stabilisierung der Abwehr"
    },
    "answer": "A",
    "explanation": "Ohne Sanierung des Fokus bleibt die Sepsis unter Antibiotika oft bestehen, da Abszesse schlecht penetriert werden. Die Quellenkontrolle gehört zu den wichtigsten Maßnahmen. Immunglobuline haben keinen gesicherten Nutzen.",
    "id": 306
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit Sepsis hat einen Laktatwert von 5,2 mmol/l und eine Hypotonie. Welche Aussage zur initialen Flüssigkeitstherapie trifft zu?",
    "options": {
      "A": "Es werden zunächst 500 ml Hydroxyethylstärke als Standard gegeben",
      "B": "Es wird reine Glukose 5 Prozent zur Kreislaufstabilisierung verwendet",
      "C": "Es werden rasch etwa 30 ml/kg balancierte Kristalloide infundiert",
      "D": "Die Flüssigkeit wird bis zum Vorliegen der Blutkulturen zurückgehalten"
    },
    "answer": "C",
    "explanation": "Bei Hypotonie oder Laktat von mindestens 4 mmol/l werden initial etwa 30 ml/kg kristalloide Lösung gegeben, bevorzugt balancierte Lösungen. Hydroxyethylstärke erhöht das Nierenversagensrisiko, Glukose 5 Prozent verteilt sich überwiegend intrazellulär.",
    "id": 307
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Wofür wird Procalcitonin in der Sepsisversorgung vor allem genutzt?",
    "options": {
      "A": "Zur Unterstützung der Entscheidung über das Ende der Antibiotikatherapie",
      "B": "Zur sicheren Unterscheidung zwischen Pilz- und Bakterieninfektion bei Aufnahme",
      "C": "Als Beweis für das Vorliegen einer Sepsis schon bei der Aufnahme",
      "D": "Zur Berechnung der Dosis von Aminoglykosiden bei Niereninsuffizienz"
    },
    "answer": "A",
    "explanation": "Der Abfall von Procalcitonin kann helfen, die Antibiotikadauer zu verkürzen. Als Einzelwert beweist es keine Sepsis, da auch Trauma und große Operationen es erhöhen. Mit Pilzinfektionen oder der Dosierung hat es nichts zu tun.",
    "id": 308
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Eine Patientin mit Urosepsis hat ein Nierenstau-Zeichen im Ultraschall bei Harnleiterstein und Fieber von 39,5 Grad. Welche Maßnahme hat Vorrang?",
    "options": {
      "A": "Orale Antibiose und Wiedervorstellung am nächsten Tag",
      "B": "Steinzertrümmerung per Stoßwelle am selben Abend ohne vorherige Ableitung",
      "C": "Notfallmäßige Harnableitung per Doppel-J-Katheter oder Nephrostomie",
      "D": "Gabe von Spasmolytika und reichlich Trinken zur Spontanpassage"
    },
    "answer": "C",
    "explanation": "Der infizierte, gestaute Harntrakt ist ein urologischer Notfall, da ein Abszess ohne Abfluss nicht ausheilt. Die Ableitung wird mit Antibiotika kombiniert, die Steinsanierung erfolgt später. Die Stoßwelle bei Fieber ist kontraindiziert.",
    "id": 309
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein 72-jähriger Patient ist verwirrt, Atemfrequenz 32/min, Blutdruck 105/70 mmHg, Harnstoff 9 mmol/l. Wie hoch ist sein CURB-65-Wert?",
    "options": {
      "A": "4 Punkte durch Verwirrtheit, Harnstoff, Atemfrequenz und Alter",
      "B": "3 Punkte, da der Blutdruck normal ist und das Alter nicht zählt",
      "C": "2 Punkte, da bei dieser Konstellation Alter und Atemfrequenz zählen",
      "D": "5 Punkte, da der Blutdruck knapp im Normbereich liegt und trotzdem zählt"
    },
    "answer": "A",
    "explanation": "CURB-65 vergibt je einen Punkt für Confusion, Harnstoff über 7 mmol/l, Atemfrequenz ab 30/min, niedrigen Blutdruck (systolisch unter 90 oder diastolisch bis 60) und Alter ab 65. Hier fehlt nur das Blutdruckkriterium, also 4 Punkte.",
    "id": 310
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein junger, sonst gesunder Patient hat eine leichte ambulant erworbene Pneumonie (CURB-65 gleich 0). Welche Antibiose ist laut deutscher Leitlinie vorrangig?",
    "options": {
      "A": "Ciprofloxacin als Monotherapie über 10 Tage",
      "B": "Clindamycin intravenös über 3 Tage mit anschließender oraler Umstellung",
      "C": "Gentamicin in Kombination mit Metronidazol",
      "D": "Ein Aminopenicillin wie Amoxicillin über 5 Tage"
    },
    "answer": "D",
    "explanation": "Bei leichter ambulanter Pneumonie ist Amoxicillin die Standardtherapie, da Pneumokokken der häufigste Erreger sind. Ciprofloxacin deckt Pneumokokken unzureichend ab. Aminoglykoside erreichen in der Lunge geringe Spiegel und wirken nicht auf Anaerobier.",
    "id": 311
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient hat Pneumonie, Durchfall, Verwirrtheit und eine Hyponatriämie von 127 mmol/l nach Rückkehr von einer Kreuzfahrt. An welchen Erreger ist zu denken und welcher Test ist hilfreich?",
    "options": {
      "A": "Mycoplasma pneumoniae, nachweisbar durch die Blutkultur",
      "B": "Streptococcus pneumoniae, nachweisbar durch Sputumzytologie",
      "C": "Pneumocystis jirovecii, nachweisbar durch Tuberkulintest",
      "D": "Legionella pneumophila, nachweisbar durch den Antigentest im Urin"
    },
    "answer": "D",
    "explanation": "Legionellen treten bei Wasserexposition auf und gehen mit Hyponatriämie, Durchfall und zerebralen Symptomen einher. Der Urin-Antigentest erfasst Serogruppe 1. Therapie sind Fluorchinolone oder Makrolide, Betalaktame wirken intrazellulär nicht.",
    "id": 312
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Warum sind Betalaktamantibiotika bei einer Mykoplasmenpneumonie unwirksam?",
    "options": {
      "A": "Mykoplasmen besitzen keine Zellwand, die angegriffen werden könnte",
      "B": "Mykoplasmen bilden Betalaktamasen mit breitem Spektrum",
      "C": "Betalaktame erreichen die Alveolen in zu geringer Konzentration",
      "D": "Mykoplasmen vermehren sich in Erythrozyten und sind dort geschützt"
    },
    "answer": "A",
    "explanation": "Betalaktame hemmen die Zellwandsynthese. Mykoplasmen haben keine Zellwand und sind deshalb primär resistent. Therapie sind Makrolide oder Doxycyclin. Die Mykoplasmen vermehren sich extrazellulär an Epithelien, nicht in Erythrozyten.",
    "id": 313
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient erkrankt am vierten Tag eines Krankenhausaufenthalts an einer Pneumonie. Wie wird sie eingeordnet und welcher Erreger spielt eine besondere Rolle?",
    "options": {
      "A": "Ambulant erworbene Pneumonie, bei der Legionellen im Vordergrund der Erregerliste stehen",
      "B": "Aspirationspneumonie, bei der Candida albicans der häufigste Erreger der Erkrankung ist",
      "C": "Nosokomiale Pneumonie, bei der Pseudomonas aeruginosa und S. aureus zu bedenken sind",
      "D": "Atypische Pneumonie, bei der Viren als Erreger auszuschließen sind"
    },
    "answer": "C",
    "explanation": "Eine Pneumonie, die mehr als 48 Stunden nach Aufnahme beginnt, gilt als nosokomial. Das Erregerspektrum umfasst gramnegative Keime wie Pseudomonas sowie Staphylococcus aureus. Die Wahl der Antibiose richtet sich nach dem lokalen Resistenzprofil.",
    "id": 314
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein bettlägeriger Patient mit Schluckstörung entwickelt eine Aspirationspneumonie im rechten Unterlappen. Welche Antibiose ist passend?",
    "options": {
      "A": "Ciprofloxacin als Monotherapie ohne Anaerobierabdeckung",
      "B": "Ampicillin mit Sulbactam, das auch Anaerobier abdeckt",
      "C": "Gentamicin mit Fosfomycin über 5 Tage",
      "D": "Doxycyclin als Einmalgabe vor dem Frühstück"
    },
    "answer": "B",
    "explanation": "Bei Aspiration sind Mundflora und Anaerobier beteiligt. Ampicillin/Sulbactam oder Amoxicillin/Clavulansäure decken dieses Spektrum ab. Ciprofloxacin und Aminoglykoside wirken schlecht auf Anaerobier.",
    "id": 315
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Wann kann eine ambulant erworbene Pneumonie nach den aktuellen Empfehlungen in der Regel beendet werden?",
    "options": {
      "A": "Erst nach Normalisierung des Röntgenbefundes, frühestens nach 14 Tagen",
      "B": "Sobald das CRP erstmals unter 100 mg/l liegt",
      "C": "Sobald die Leukozytenzahl erstmals im Normbereich liegt",
      "D": "Nach mindestens 5 Tagen und klinischer Stabilität über 48 bis 72 Stunden"
    },
    "answer": "D",
    "explanation": "Meist genügen 5 bis 7 Tage, wenn der Patient mindestens zwei Tage fieberfrei und stabil ist. Das Röntgenbild normalisiert sich oft erst nach Wochen und ist kein Kriterium für das Therapieende.",
    "id": 316
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit mittelschwerer Pneumonie hat einen positiven Pneumokokken-Antigentest im Urin und ein Antibiogramm ohne Penicillinresistenz. Wie wird deeskaliert?",
    "options": {
      "A": "Fortführung des Breitspektrumcarbapenems bis zum Therapieende",
      "B": "Umstellung auf Benzylpenicillin oder Aminopenicillin mit schmalem Spektrum",
      "C": "Umstellung auf ein Fluorchinolon mit Pseudomonaswirkung",
      "D": "Zusatz eines Aminoglykosids zur Resistenzvermeidung"
    },
    "answer": "B",
    "explanation": "Bei gesichertem Erreger wird das Spektrum so eng wie möglich gewählt. Das schont die Darmflora, senkt das Risiko für Clostridioides difficile und bremst Resistenzentwicklung. Ein Zusatz eines Aminoglykosids bringt hier keinen Vorteil.",
    "id": 317
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Eine Patientin hat nach grippalem Infekt eine Pneumonie mit nekrotisierenden Infiltraten und Hämoptysen. Welcher Erreger ist wahrscheinlich und was beeinflusst die Therapie?",
    "options": {
      "A": "Haemophilus influenzae, behandelt mit Fluorchinolon in Monotherapie über 10 Tage",
      "B": "Staphylococcus aureus, möglicherweise mit Panton-Valentine-Leukozidin, mit Toxinhemmung",
      "C": "Mycobacterium avium, behandelt mit Makrolid in Monotherapie über mehrere Monate",
      "D": "Pneumocystis jirovecii, behandelt mit Penicillin in hoher Dosierung über 14 Tage"
    },
    "answer": "B",
    "explanation": "Eine nekrotisierende Pneumonie nach Influenza spricht für Staphylococcus aureus. Bei toxinbildenden Stämmen werden Antibiotika mit Toxinhemmung wie Clindamycin oder Linezolid ergänzt. Mykobakterien und Pneumocystis passen nicht zum Verlauf.",
    "id": 318
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Eine 28-jährige Frau hat Dysurie und Pollakisurie ohne Fieber, Flankenschmerz oder Schwangerschaft. Welche Therapie ist ein Mittel der ersten Wahl?",
    "options": {
      "A": "Fosfomycin-Trometamol 3 g als Einmaldosis",
      "B": "Ciprofloxacin 500 mg zweimal täglich über 10 Tage",
      "C": "Ceftriaxon 2 g intravenös über 3 Tage",
      "D": "Doxycyclin 100 mg über 14 Tage"
    },
    "answer": "A",
    "explanation": "Bei unkomplizierter Zystitis sind Fosfomycin, Nitrofurantoin, Nitroxolin und Pivmecillinam Mittel der ersten Wahl. Fluorchinolone sollen wegen der Nebenwirkungen und der Resistenzen zurückhaltend eingesetzt werden. Ceftriaxon und Doxycyclin sind hier nicht üblich.",
    "id": 319
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Bei welcher Patientin ist Nitrofurantoin kontraindiziert?",
    "options": {
      "A": "Bei einer Frau mit Laktoseintoleranz",
      "B": "Bei einer Frau mit gut eingestelltem Asthma",
      "C": "Bei einer Frau mit deutlich eingeschränkter Nierenfunktion",
      "D": "Bei einer Frau mit Migräne und regelmäßiger Triptaneinnahme"
    },
    "answer": "C",
    "explanation": "Nitrofurantoin erreicht bei eingeschränkter Nierenfunktion keine ausreichenden Harnspiegel und häuft sich im Körper an, das Risiko für Neuropathie und Lungenreaktionen steigt. Auch ein Glukose-6-Phosphat-Dehydrogenase-Mangel ist ein Grund zur Vorsicht.",
    "id": 320
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Eine 35-jährige Frau hat Fieber 39 Grad, Schüttelfrost, Flankenschmerz und Klopfschmerz im Nierenlager. Welche Diagnose und welches Vorgehen passen?",
    "options": {
      "A": "Unkomplizierte Zystitis, Einmaldosis Fosfomycin und ambulante Kontrolle",
      "B": "Akute Pyelonephritis mit Urinkultur und Antibiose, bei Bedarf stationär",
      "C": "Nephrolithiasis mit alleiniger Schmerztherapie",
      "D": "Urethritis mit Doxycyclin über 7 Tage"
    },
    "answer": "B",
    "explanation": "Fieber, Flankenschmerz und Klopfschmerz im Nierenlager sprechen für eine Pyelonephritis. Eine Urinkultur und ein Ultraschall zum Ausschluss eines Aufstaus gehören dazu. Eine Einmaldosis Fosfomycin reicht bei oberem Harnwegsinfekt nicht aus.",
    "id": 321
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Bei einer 70-jährigen Patientin findet sich zufällig eine asymptomatische Bakteriurie mit 10^5 E. coli pro ml. Wie wird verfahren?",
    "options": {
      "A": "Keine Antibiotikatherapie, da sie ohne Beschwerden bleibt",
      "B": "Orale Therapie mit Ciprofloxacin über 7 Tage",
      "C": "Intravenöse Therapie mit Ceftriaxon über 3 Tage",
      "D": "Prophylaktische Dauergabe von Nitrofurantoin"
    },
    "answer": "A",
    "explanation": "Die asymptomatische Bakteriurie wird bei nicht schwangeren Erwachsenen nicht behandelt, da Therapie nur Resistenzen fördert. Ausnahmen sind Schwangerschaft und bevorstehende urologische Eingriffe mit Schleimhautverletzung.",
    "id": 322
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Aussage zum Urinschnelltest trifft zu?",
    "options": {
      "A": "Ein positiver Nitrit-Test beweist die Resistenz des Erregers gegen Betalaktame im Urin",
      "B": "Leukozytenesterase ist bei Männern aussagekräftiger als bei Frauen und beweist die Infektion",
      "C": "Ein negativer Nitrit-Test schließt eine Pyelonephritis bei klinischem Verdacht aus",
      "D": "Der Nitrit-Test fällt bei Enterokokken oft negativ aus, weil sie Nitrat nicht reduzieren"
    },
    "answer": "D",
    "explanation": "Nitrit entsteht durch Nitratreduktion der Enterobakterien. Enterokokken, Staphylokokken und Pseudomonas bilden meist kein Nitrit, daher kann der Test falsch negativ sein. Bei klinischem Verdacht ersetzt er die Urinkultur nicht.",
    "id": 323
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Voraussetzung ist für eine verwertbare Urinkultur bei einer Patientin ohne Katheter wichtig?",
    "options": {
      "A": "Erster Strahl nach langem Wasserlassen aus dem Auffangbeutel",
      "B": "Mittelstrahlurin nach Spreizen der Labien und Reinigung des Meatus",
      "C": "Urin aus dem Sammelbeutel des Vortags bei Raumtemperatur",
      "D": "Nüchternurin nach gleichzeitiger Antibiotikagabe"
    },
    "answer": "B",
    "explanation": "Der Mittelstrahlurin reduziert die Kontamination durch Hautflora. Urin, der lange bei Raumtemperatur steht, lässt Keime weiter wachsen. Eine Antibiotikagabe vor der Probe kann das Ergebnis falsch negativ machen.",
    "id": 324
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit Dauerkatheter hat Fieber ohne anderen Fokus. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Urin aus dem Beutel kultivieren und den Katheter belassen",
      "B": "Spülung der Blase mit antiseptischer Lösung als Dauermaßnahme",
      "C": "Katheter wechseln und Urinkultur aus dem neuen Katheter entnehmen",
      "D": "Antibiose ohne Probe und ohne Katheterwechsel"
    },
    "answer": "C",
    "explanation": "Bei katheterassoziierter Infektion ist der Biofilm im Katheter Erregerreservoir. Der Wechsel und eine Probe aus dem neuen Katheter liefern ein aussagekräftiges Ergebnis. Beutelurin spiegelt die Besiedlung wider, nicht den Infekt.",
    "id": 325
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Befunde zählen laut modifizierten Duke-Kriterien zu den Hauptkriterien der infektiösen Endokarditis?",
    "options": {
      "A": "Fieber über 38 Grad, Splenomegalie und eine zusätzliche Mikrohämaturie im Urinstatus",
      "B": "Roth-Flecken der Netzhaut, erhöhte Blutsenkung und ein vaskuläres Phänomen wie Janeway-Läsionen",
      "C": "Positive Blutkulturen mit typischem Erreger und bildgebender Nachweis der Klappenbeteiligung",
      "D": "Vorerkrankung mit Klappenfehler, Anämie und ein zusätzlicher immunologischer Befund"
    },
    "answer": "C",
    "explanation": "Hauptkriterien sind der mikrobiologische Nachweis (mehrere positive Blutkulturen mit typischem Erreger) und der bildgebende Nachweis, etwa Vegetationen im Echo. Fieber, vaskuläre Phänomene, immunologische Phänomene wie Roth-Flecken und Osler-Knötchen sowie eine Prädisposition gehören zu den Nebenkriterien.",
    "id": 326
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Wie viele Blutkulturpaare werden bei Verdacht auf Endokarditis vor Antibiotikagabe empfohlen?",
    "options": {
      "A": "Mindestens drei Sets aus getrennten Venenpunktionen",
      "B": "Ein einzelnes Set aus dem liegenden Venenkatheter",
      "C": "Zwei Sets aus derselben Punktionsstelle",
      "D": "Ein Set pro Tag über eine Woche"
    },
    "answer": "A",
    "explanation": "Da die Bakteriämie bei Endokarditis kontinuierlich ist, werden mindestens drei Sets aus unterschiedlichen Punktionsstellen abgenommen. Das erhöht die Sensitivität und erleichtert die Beurteilung von Hautkeimen als Kontaminanten.",
    "id": 327
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit intravenösem Drogenkonsum hat Fieber, ein neues Systolikum und Lungeninfiltrate. Welches Bild passt am ehesten?",
    "options": {
      "A": "Rechtsherzendokarditis mit Staphylococcus aureus und septischen Lungenembolien",
      "B": "Linksherzendokarditis mit Viridans-Streptokokken und Embolien in Gehirn und Milz",
      "C": "Akute Perikarditis durch Coxsackie-Viren mit Perikarderguss und Reibegeräusch",
      "D": "Myokarditis durch Borrelien mit AV-Block nach Zeckenstich"
    },
    "answer": "A",
    "explanation": "Intravenöser Konsum begünstigt Rechtsherzendokarditis der Trikuspidalklappe, meist durch S. aureus. Septische Embolien gelangen in die Lunge. Viridans-Streptokokken verursachen eher subakute Linksherzendokarditiden bei vorgeschädigter Klappe.",
    "id": 328
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Hautzeichen einer Endokarditis sind schmerzhaft?",
    "options": {
      "A": "Janeway-Läsionen an den Handflächen",
      "B": "Osler-Knötchen an den Fingerkuppen",
      "C": "Roth-Flecken der Retina",
      "D": "Splinter-Blutungen unter dem Nagel"
    },
    "answer": "B",
    "explanation": "Osler-Knötchen sind schmerzhafte, immunkomplexbedingte Knötchen an Finger- und Zehenkuppen. Janeway-Läsionen sind schmerzlose septische Mikroembolien. Roth-Flecken liegen in der Netzhaut, Splinter-Blutungen sind unspezifisch.",
    "id": 329
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Warum wird bei Verdacht auf Endokarditis nach unauffälligem Echo über die Brustwand oft ein transösophageales Echo veranlasst?",
    "options": {
      "A": "Es ist deutlich günstiger und macht eine Nüchternheit des Patienten überflüssig",
      "B": "Es ersetzt die Blutkulturdiagnostik, da es den Erreger direkt anzeigt",
      "C": "Es misst den Druck im linken Vorhof genauer als die Brustwandsonografie",
      "D": "Es zeigt kleine Vegetationen, Abszesse und Prothesenbeteiligung sensitiver"
    },
    "answer": "D",
    "explanation": "Das transösophageale Echo liegt dem Herzen näher und erkennt kleine Vegetationen und Komplikationen deutlich besser. Es ersetzt die Blutkulturen nicht, da es keine Erregerdiagnose liefert.",
    "id": 330
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Patienten erhalten vor zahnärztlichen Eingriffen mit Manipulation der Gingiva eine Endokarditisprophylaxe?",
    "options": {
      "A": "Patienten mit mildem Mitralklappenprolaps ohne Klappeninsuffizienz im Echo",
      "B": "Patienten über 65 Jahre mit herausnehmbarem Zahnersatz und Parodontitis",
      "C": "Patienten mit Klappenprothese oder früher durchgemachter Endokarditis",
      "D": "Patienten mit funktionellem Herzgeräusch im Kindesalter und gesundem Herzen"
    },
    "answer": "C",
    "explanation": "Die Prophylaxe ist auf Hochrisikopatienten beschränkt, etwa mit Klappenprothese, früherer Endokarditis oder bestimmten komplexen angeborenen Vitien. Üblich ist Amoxicillin 2 g oral etwa 30 bis 60 Minuten vor dem Eingriff.",
    "id": 331
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welches Antibiotikum ist bei einer Endokarditis durch methicillinsensiblen Staphylococcus aureus Mittel der Wahl?",
    "options": {
      "A": "Vancomycin als Standardtherapie bei Staphylokokkeninfektionen",
      "B": "Ceftriaxon in Monotherapie über 2 Wochen",
      "C": "Doxycyclin oral über 6 Wochen",
      "D": "Flucloxacillin in hoher Dosierung intravenös"
    },
    "answer": "D",
    "explanation": "Bei MSSA ist ein penicillinasefestes Penicillin wie Flucloxacillin wirksamer als Vancomycin. Vancomycin ist MRSA vorbehalten und bei MSSA unterlegen. Oralen Tetrazyklinen fehlt die bakterizide Wirkung für Endokarditis.",
    "id": 332
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Eine 22-jährige Studentin hat Fieber, Kopfschmerz, Nackensteife und petechiale Hautblutungen. Welche Maßnahme steht an erster Stelle?",
    "options": {
      "A": "Zuerst Lumbalpunktion, danach Planung der Antibiotikatherapie anhand des Liquorbefunds am Folgetag",
      "B": "Beobachtung über 24 Stunden mit Paracetamol und engmaschiger Temperaturkontrolle",
      "C": "Zunächst Computertomografie des Schädels und Antibiotikagabe erst nach dem Befund",
      "D": "Sofortige Ceftriaxongabe nach Blutkulturentnahme, ohne auf die Lumbalpunktion zu warten"
    },
    "answer": "D",
    "explanation": "Verdacht auf Meningokokkenmeningitis oder -sepsis ist ein Notfall. Nach Blutkulturen wird sofort Ceftriaxon gegeben, die Lumbalpunktion darf die Therapie nicht verzögern. Dexamethason wird in der Regel vor oder mit der ersten Dosis ergänzt.",
    "id": 333
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Liquorkonstellation spricht für eine bakterielle Meningitis?",
    "options": {
      "A": "Granulozytäre Pleozytose, hohes Eiweiß, niedrige Liquorglukose, erhöhtes Laktat",
      "B": "Lymphozytäre Pleozytose, normale Glukose, leicht erhöhtes Eiweiß und normales Laktat",
      "C": "Normale Zellzahl, hohe Glukose, normales Laktat bei erhöhtem Eiweiß",
      "D": "Eosinophile Pleozytose, normales Eiweiß, normale Glukose, erhöhtes Laktat"
    },
    "answer": "A",
    "explanation": "Bakterielle Meningitis geht mit Granulozyten in Tausenderhöhe, Eiweißerhöhung, Glukoseminderung (Liquor/Serum-Quotient unter 0,4) und Laktat über 3,5 mmol/l einher. Normale Glukose und Lymphozyten sprechen für viral.",
    "id": 334
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein 74-jähriger Patient mit Diabetes erkrankt an einer bakteriellen Meningitis. Welcher Zusatz zur kalkulierten Therapie ist wichtig?",
    "options": {
      "A": "Ampicillin zur Abdeckung von Listerien",
      "B": "Metronidazol zur Abdeckung von Anaerobiern",
      "C": "Ciprofloxacin zur Abdeckung von Pseudomonas",
      "D": "Gentamicin zur Verstärkung der Pneumokokkenwirkung"
    },
    "answer": "A",
    "explanation": "Bei älteren oder immunsupprimierten Patienten kommen Listerien hinzu. Cephalosporine wirken auf Listerien nicht, daher wird Ampicillin ergänzt. Die Standardkombination ist Ceftriaxon plus Ampicillin, ergänzt durch Dexamethason.",
    "id": 335
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche zusätzliche Substanz wird bei bakterieller Meningitis eines Erwachsenen vor oder mit der ersten Antibiotikagabe empfohlen?",
    "options": {
      "A": "Prednisolon 1 g als Einmalgabe nach der Lumbalpunktion zur Hirndrucksenkung",
      "B": "Dexamethason 10 mg intravenös alle 6 Stunden über 4 Tage",
      "C": "Mannitol als Dauerinfusion zur Senkung des Hirndrucks bei Aufnahme",
      "D": "Phenytoin als Anfallsprophylaxe bei Aufnahme über mehrere Tage"
    },
    "answer": "B",
    "explanation": "Dexamethason senkt Mortalität und Hörschäden bei Pneumokokkenmeningitis. Es wird vor oder mit der ersten Antibiotikagabe gegeben. Prednisolon in dieser Form und Mannitol sind nicht Standard, Phenytoin nur bei Krampfanfällen.",
    "id": 336
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Bei welcher Konstellation wird vor der Lumbalpunktion eine Bildgebung des Schädels empfohlen?",
    "options": {
      "A": "Bei hohem Fieber über 38,5 Grad ohne weitere neurologische Symptome oder Zeichen",
      "B": "Bei Nackensteife mit Kopfschmerz, auch ohne neurologischen Befund oder Bewusstseinsstörung",
      "C": "Bei Bewusstseinsminderung, Krampfanfall, fokalem Defizit oder Stauungspapille",
      "D": "Bei Kopfschmerzen seit mehr als einem Tag und gleichzeitigem Erbrechen"
    },
    "answer": "C",
    "explanation": "Fokale Ausfälle, Stauungspapille, Bewusstseinsstörung oder Krampfanfall weisen auf eine Raumforderung oder einen erhöhten Hirndruck hin und erfordern vor der Punktion ein Schädel-CT. Die Antibiotikagabe darf dadurch nicht verzögert werden.",
    "id": 337
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Chemoprophylaxe erhalten enge Kontaktpersonen eines Patienten mit invasiver Meningokokkenerkrankung?",
    "options": {
      "A": "Amoxicillin für zwei Wochen",
      "B": "Rifampicin oder Ciprofloxacin als Einmal- oder Kurzprophylaxe",
      "C": "Doxycyclin über 3 Tage",
      "D": "Impfung mit Gelbfieber-Impfstoff nach dem Kontakt zur Vorbeugung"
    },
    "answer": "B",
    "explanation": "Enge Kontaktpersonen erhalten möglichst innerhalb von 24 Stunden Rifampicin oder eine Einmaldosis Ciprofloxacin. Zusätzlich wird eine Impfung gegen den nachgewiesenen Serotyp erwogen. Amoxicillin eradiziert den Rachenträgerstatus nicht zuverlässig.",
    "id": 338
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein 55-jähriger Patient hat Fieber, Wesensveränderung und einen fokalen Krampfanfall. In der MRT zeigen sich Veränderungen im Temporallappen. Welche Therapie wird sofort begonnen?",
    "options": {
      "A": "Valganciclovir oral über 3 Wochen bei Verdacht auf eine Zytomegalie-Enzephalitis",
      "B": "Oseltamivir oral über 5 Tage zur Behandlung einer viralen Enzephalitis",
      "C": "Ceftriaxon als Monotherapie über 10 Tage unter Verzicht auf antivirale Substanzen",
      "D": "Aciclovir 10 mg/kg intravenös alle 8 Stunden bei Verdacht auf Herpes-Enzephalitis"
    },
    "answer": "D",
    "explanation": "Temporallappenbeteiligung mit Fieber und Krampfanfall spricht für eine Herpes-simplex-Enzephalitis. Aciclovir wird sofort begonnen, ohne auf die PCR zu warten, und mit ausreichender Hydratation zur Vermeidung eines Nierenschadens gegeben.",
    "id": 339
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Standardtherapie gilt für eine unkomplizierte Lungentuberkulose mit sensiblem Erreger?",
    "options": {
      "A": "Zwölf Monate Rifampicin als Monotherapie mit monatlicher Kontrolle der Leberwerte",
      "B": "Sechs Wochen Isoniazid mit Pyrazinamid, danach Beobachtung ohne weitere Medikation",
      "C": "Zwei Monate Vierfachtherapie, danach vier Monate Isoniazid und Rifampicin",
      "D": "Drei Monate Streptomycin mit Ciprofloxacin, danach sechs Monate Ethambutol allein"
    },
    "answer": "C",
    "explanation": "Die Standardtherapie besteht aus einer zweimonatigen Intensivphase mit vier Substanzen und einer viermonatigen Stabilisierungsphase mit zwei Substanzen. Monotherapie führt zu Resistenzentwicklung.",
    "id": 340
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit Tuberkulose unter Isoniazid entwickelt Kribbeln in den Füßen. Welche Maßnahme beugt dieser Nebenwirkung vor?",
    "options": {
      "A": "Gabe von Vitamin K und Vitamin D",
      "B": "Gabe von Folsäure",
      "C": "Gabe von Vitamin C",
      "D": "Gabe von Pyridoxin (Vitamin B6)"
    },
    "answer": "D",
    "explanation": "Isoniazid stört den Vitamin-B6-Stoffwechsel und kann eine periphere Neuropathie auslösen. Pyridoxin beugt dem vor, besonders bei Alkoholkonsum, Diabetes, Mangelernährung und Schwangerschaft.",
    "id": 341
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient unter Tuberkulosetherapie berichtet über Sehverschlechterung und gestörtes Rot-Grün-Sehen. Welches Medikament ist verantwortlich?",
    "options": {
      "A": "Rifampicin durch Orangefärbung des Auges",
      "B": "Pyrazinamid durch Hyperurikämie",
      "C": "Ethambutol durch Neuritis des Sehnervs",
      "D": "Isoniazid durch Hepatotoxizität"
    },
    "answer": "C",
    "explanation": "Ethambutol kann eine retrobulbäre Optikusneuritis verursachen, zuerst mit gestörtem Farbensehen. Es wird dann abgesetzt, und vor und während der Therapie wird das Sehen kontrolliert. Die anderen Substanzen verursachen andere Nebenwirkungen.",
    "id": 342
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Aussage zur Diagnostik der Lungentuberkulose trifft zu?",
    "options": {
      "A": "Der Interferon-Gamma-Test unterscheidet zwischen latenter und aktiver Tuberkulose",
      "B": "Der Nachweis säurefester Stäbchen im Sputum wird durch Kultur und PCR ergänzt",
      "C": "Die Tuberkulinprobe fällt nach einer BCG-Impfung regelmäßig negativ aus",
      "D": "Ein unauffälliges Röntgenbild schließt eine extrapulmonale Erkrankung aus"
    },
    "answer": "B",
    "explanation": "Sputum wird auf säurefeste Stäbchen untersucht und kulturell sowie per PCR bestätigt, inklusive Resistenztestung. IGRA und Tuberkulintest erkennen nur die Infektion, nicht die Aktivität. Frühe oder extrapulmonale Formen können ein unauffälliges Röntgenbild haben.",
    "id": 343
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Wie ist eine multiresistente Tuberkulose (MDR-TB) definiert?",
    "options": {
      "A": "Resistenz gegen Ethambutol allein",
      "B": "Resistenz mindestens gegen Isoniazid und Rifampicin",
      "C": "Resistenz gegen Pyrazinamid und Streptomycin",
      "D": "Resistenz gegen die Reservemedikamente der zweiten Wahl"
    },
    "answer": "B",
    "explanation": "MDR-TB ist definiert als gleichzeitige Resistenz gegen die beiden wichtigsten Substanzen Isoniazid und Rifampicin. Die Therapie erfolgt mit Reservemedikamenten über längere Zeit und durch erfahrene Zentren.",
    "id": 344
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Schutzmaßnahme trägt das Personal beim Betreten des Zimmers eines Patienten mit offener Lungentuberkulose?",
    "options": {
      "A": "Eine FFP2-Maske zum Schutz vor Aerosolen",
      "B": "Einen einfachen Mund-Nasen-Schutz",
      "C": "Handschuhe und Kittel ohne Atemschutz",
      "D": "Eine Schutzbrille ohne Atemschutz"
    },
    "answer": "A",
    "explanation": "Die Tuberkulose wird aerogen über kleine Tröpfchenkerne übertragen. Für das Personal ist deshalb mindestens eine FFP2-Maske nötig, der Patient wird isoliert und trägt beim Transport einen Mund-Nasen-Schutz.",
    "id": 345
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit 30 Jahren aus einem Hochinzidenzland hat Husten seit 4 Wochen, Nachtschweiß und eine Kaverne im rechten Oberlappen. Welche Meldung ist erforderlich?",
    "options": {
      "A": "Anonyme Meldung durch das Labor an das Robert Koch-Institut ohne Beteiligung des Arztes",
      "B": "Meldung erst nach Abschluss der Therapie an das Gesundheitsamt",
      "C": "Verzicht auf eine Meldung, solange der Patient in ärztlicher Behandlung bleibt",
      "D": "Namentliche Meldung der Erkrankung durch den Arzt an das Gesundheitsamt"
    },
    "answer": "D",
    "explanation": "Die Erkrankung an Tuberkulose ist nach dem Infektionsschutzgesetz namentlich durch den feststellenden Arzt an das Gesundheitsamt zu melden, auch bei Therapieabbruch. Das Gesundheitsamt leitet Umgebungsuntersuchungen ein.",
    "id": 346
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welcher Test wird als Suchtest bei Verdacht auf HIV-Infektion eingesetzt?",
    "options": {
      "A": "Reiner Antikörpertest ohne Antigenanteil mit Bestätigung nach mehreren Wochen Wartezeit",
      "B": "Western Blot als erster Suchtest bei Verdacht auf HIV-Infektion",
      "C": "Kombinationstest der vierten Generation mit Antikörper- und p24-Antigennachweis",
      "D": "Bestimmung der CD4-Zellzahl im Blut zur Abklärung eines Verdachts"
    },
    "answer": "C",
    "explanation": "Der Kombinationstest erkennt Antikörper und das p24-Antigen und verkürzt das diagnostische Fenster. Ein reaktives Ergebnis wird mit einem Bestätigungstest abgesichert. Die CD4-Zahl dient der Verlaufsbeurteilung, nicht der Diagnose.",
    "id": 347
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ab welcher CD4-Zellzahl wird eine Pneumocystis-Prophylaxe empfohlen?",
    "options": {
      "A": "Unterhalb von 500 Zellen pro Mikroliter mit Pentamidin",
      "B": "Unterhalb von 50 Zellen pro Mikroliter mit Aciclovir",
      "C": "Unterhalb von 800 Zellen pro Mikroliter mit Fluconazol",
      "D": "Unterhalb von 200 Zellen pro Mikroliter mit Cotrimoxazol"
    },
    "answer": "D",
    "explanation": "Die Pneumocystis-Pneumonie tritt vor allem bei CD4-Zahlen unter 200 pro Mikroliter auf. Cotrimoxazol ist die Prophylaxe der Wahl und schützt zusätzlich teilweise vor zerebraler Toxoplasmose.",
    "id": 348
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein HIV-Patient mit CD4-Zahl von 40 pro Mikroliter hat Kopfschmerzen und Fieber. Das MRT zeigt mehrere ringförmig Kontrastmittel aufnehmende Läsionen. Was ist am wahrscheinlichsten?",
    "options": {
      "A": "Herpes-simplex-Enzephalitis",
      "B": "Bakterielle Meningitis durch Meningokokken",
      "C": "Zerebrale Toxoplasmose",
      "D": "Multiple Sklerose"
    },
    "answer": "C",
    "explanation": "Ringförmig anreichernde Mehrfachläsionen bei sehr niedriger CD4-Zahl sprechen für zerebrale Toxoplasmose. Therapie ist Pyrimethamin mit Sulfadiazin und Folinsäure. Eine Herpesenzephalitis befällt eher einseitig den Temporallappen.",
    "id": 349
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welches Grundprinzip gilt für die antiretrovirale Therapie (ART) bei HIV?",
    "options": {
      "A": "Monotherapie mit einem Proteasehemmer bei hoher CD4-Zahl und niedriger Viruslast",
      "B": "Beginn erst bei einer CD4-Zahl unter 200 pro Mikroliter nach Sicherung der Diagnose",
      "C": "Zeitlich begrenzte Therapie über sechs Monate bis zur Normalisierung der CD4-Zahl",
      "D": "Kombination aus drei Wirkstoffen mit frühem Beginn, unabhängig von der CD4-Zahl"
    },
    "answer": "D",
    "explanation": "Aktuelle Leitlinien empfehlen den möglichst frühen Beginn der ART unabhängig von der CD4-Zahl. Eine Kombination verhindert Resistenzen, und die Therapie wird in der Regel lebenslang fortgeführt.",
    "id": 350
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Was bedeutet der Grundsatz „nicht nachweisbar gleich nicht übertragbar“ bei HIV?",
    "options": {
      "A": "Die CD4-Zahl über 500 verhindert die Übertragung beim Geschlechtsverkehr",
      "B": "Bei supprimierter Viruslast unter ART wird HIV sexuell nicht übertragen",
      "C": "Die Therapie schützt bei gleichzeitiger Kondomnutzung, ohne Kondom besteht Ansteckungsgefahr",
      "D": "Die Übertragung wird ausgeschlossen, wenn der Partner eine Präexpositionsprophylaxe einnimmt"
    },
    "answer": "B",
    "explanation": "Bei Viruslast unter 200 Kopien/ml über mindestens 6 Monate unter wirksamer ART ist eine sexuelle Übertragung nicht beobachtet worden. Das ersetzt aber weder Beratung noch den Schutz vor anderen sexuell übertragbaren Infektionen.",
    "id": 351
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Medikamentenkombination wird in Deutschland zur HIV-Präexpositionsprophylaxe eingesetzt?",
    "options": {
      "A": "Isoniazid mit Rifampicin",
      "B": "Aciclovir mit Valaciclovir",
      "C": "Tenofovir mit Emtricitabin",
      "D": "Cotrimoxazol mit Pentamidin"
    },
    "answer": "C",
    "explanation": "Die Präexpositionsprophylaxe nutzt Tenofovir-Kombinationen mit Emtricitabin, die als Dauer- oder bedarfsorientierte Einnahme erfolgen. Vorher werden HIV-Test, Nierenfunktion und Hepatitis-B-Status geprüft.",
    "id": 352
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient entwickelt 6 Tage nach Beginn einer Clindamycin-Therapie wässrige Durchfälle, Fieber und Leukozytose. Welche Diagnostik ist sinnvoll?",
    "options": {
      "A": "Koloskopie ohne Stuhldiagnostik",
      "B": "Stuhluntersuchung auf Glutamatdehydrogenase und Toxin A/B",
      "C": "Stuhlkultur auf Salmonellen",
      "D": "Blutkultur auf Clostridioides difficile zum Nachweis"
    },
    "answer": "B",
    "explanation": "Bei Durchfall unter oder nach Antibiotika wird auf Clostridioides difficile untersucht, meist mit Glutamatdehydrogenase-Antigen und Toxinnachweis, bei unklarem Ergebnis mit PCR. Eine Koloskopie ist nur bei unklarer Diagnose oder Komplikation nötig.",
    "id": 353
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Therapie wird bei erstmaliger Clostridioides-difficile-Infektion mittelschwerer Ausprägung empfohlen?",
    "options": {
      "A": "Vancomycin intravenös 2 g täglich über zehn Tage plus Metronidazol",
      "B": "Loperamid zur Stuhlberuhigung",
      "C": "Ciprofloxacin oral über 5 Tage",
      "D": "Vancomycin oral 4 mal 125 mg über 10 Tage oder Fidaxomicin"
    },
    "answer": "D",
    "explanation": "Orales Vancomycin oder Fidaxomicin sind Mittel der Wahl, da sie im Darm wirken. Intravenöses Vancomycin gelangt nicht in das Darmlumen. Loperamid ist wegen des Megakolonrisikos zu vermeiden, Fluorchinolone begünstigen die Infektion.",
    "id": 354
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Warum reicht alkoholische Händedesinfektion bei Pflege eines Patienten mit Clostridioides-difficile-Infektion nicht aus?",
    "options": {
      "A": "Alkohol wirkt gegen Viren, jedoch nicht gegen Bakterien, daher wird gewaschen",
      "B": "Die Erreger sitzen in tieferen Hautschichten und sind für Alkohol nicht erreichbar, daher wird gewaschen",
      "C": "Alkohol reizt die Haut stärker als Seife und wird deshalb gemieden",
      "D": "Sporen sind gegenüber Alkohol unempfindlich, daher wird mit Wasser und Seife gewaschen"
    },
    "answer": "D",
    "explanation": "Clostridioides difficile bildet Sporen, die Alkohol überleben. Beim Waschen mit Wasser und Seife werden Sporen mechanisch entfernt. Flächen werden mit sporoziden Mitteln desinfiziert.",
    "id": 355
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Komplikation ist bei fulminanter Clostridioides-difficile-Kolitis zu erwarten?",
    "options": {
      "A": "Toxisches Megakolon mit Perforationsgefahr",
      "B": "Cholestatischer Ikterus mit Anstieg der Gallensäuren",
      "C": "Akute Pankreatitis mit Nekrosen",
      "D": "Hämolytisch-urämisches Syndrom"
    },
    "answer": "A",
    "explanation": "Die fulminante Kolitis geht mit Schock, Ileus und Kolondilatation (toxisches Megakolon) einher. Dann sind intravenöses Metronidazol, hoch dosiertes orales Vancomycin und die chirurgische Mitbeurteilung nötig.",
    "id": 356
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Option besteht bei mehrfach rezidivierender Clostridioides-difficile-Infektion trotz Antibiotikatherapie?",
    "options": {
      "A": "Fäkaler Mikrobiota-Transfer",
      "B": "Dauertherapie mit Clindamycin",
      "C": "Verzicht auf Hygienemaßnahmen im Zimmer",
      "D": "Stuhlfestigende Medikamente allein"
    },
    "answer": "A",
    "explanation": "Bei mehrfachem Rezidiv hilft die Wiederherstellung der Darmflora durch fäkalen Mikrobiota-Transfer. Alternativ wird Fidaxomicin eingesetzt. Clindamycin würde die Infektion eher verstärken.",
    "id": 357
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Wodurch ist die Resistenz von MRSA gegen Betalaktame bedingt?",
    "options": {
      "A": "Durch die Bildung einer chromosomalen Cephalosporinase mit Spaltung des Betalaktamrings",
      "B": "Durch Verlust der Zellwand und damit des Angriffspunkts der Betalaktame",
      "C": "Durch das Gen mecA, das ein verändertes Penicillin-Bindeprotein bildet",
      "D": "Durch Abbau des Antibiotikums im Darm vor der Aufnahme ins Blut"
    },
    "answer": "C",
    "explanation": "MRSA trägt das mecA-Gen, das PBP2a kodiert. Dieses Protein bindet Betalaktame kaum, sodass sie wirkungslos sind. Ausnahmen sind spezielle Cephalosporine wie Ceftarolin.",
    "id": 358
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Aussage zur Behandlung einer MRSA-Pneumonie trifft zu?",
    "options": {
      "A": "Daptomycin ist geeignet, Linezolid wird durch Surfactant gebunden",
      "B": "Linezolid ist geeignet, Daptomycin wird durch Surfactant inaktiviert",
      "C": "Flucloxacillin ist geeignet, Vancomycin versagt in der Lunge",
      "D": "Cefazolin ist geeignet, Linezolid wirkt nicht in der Lunge"
    },
    "answer": "B",
    "explanation": "Daptomycin wird durch Lungensurfactant gebunden und ist daher bei Pneumonie nicht zugelassen. Linezolid oder Vancomycin sind geeignet. Flucloxacillin und Cefazolin wirken bei MRSA wegen der Betalaktamresistenz nicht.",
    "id": 359
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Eine Urinkultur zeigt E. coli mit ESBL-Bildung. Welche Antibiotikaklasse ist bei systemischer Infektion zuverlässig wirksam?",
    "options": {
      "A": "Cephalosporine der dritten Generation",
      "B": "Carbapeneme wie Meropenem",
      "C": "Aminopenicilline mit Betalaktamasehemmer",
      "D": "Cephalosporine der zweiten Generation"
    },
    "answer": "B",
    "explanation": "ESBL spalten Penicilline und Cephalosporine, auch der dritten Generation. Carbapeneme bleiben bei schweren Infektionen die verlässlichste Wahl. Betalaktamasehemmer sind gegen ESBL nur begrenzt wirksam.",
    "id": 360
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Was kennzeichnet einen 4MRGN-Erreger?",
    "options": {
      "A": "Resistenz gegen Betalaktame bei Staphylokokken durch das mecA-Gen",
      "B": "Resistenz gegen Vancomycin bei Enterokokken durch Veränderung der Zellwandvorstufen im Stoffwechsel",
      "C": "Resistenz gegen alle vier Leitgruppen, einschließlich der Carbapeneme",
      "D": "Resistenz gegen vier Antituberkulotika der ersten Wahl"
    },
    "answer": "C",
    "explanation": "Multiresistente gramnegative Stäbchen werden nach der Zahl resistenter Leitantibiotikagruppen eingeteilt. 3MRGN sind gegen drei, 4MRGN gegen alle vier Gruppen resistent. Hygienemaßnahmen richten sich nach dieser Einstufung.",
    "id": 361
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welches Prinzip beschreibt Deeskalation im Antibiotic Stewardship?",
    "options": {
      "A": "Nach dem Erregernachweis erfolgt die Umstellung auf ein schmaleres Antibiotikum",
      "B": "Die Dosis wird nach 48 Stunden verdoppelt, um die Wirkung zu verstärken",
      "C": "Zu Beginn wird ein schmales Antibiotikum gewählt und bei Bedarf später erweitert",
      "D": "Antibiotika werden unabhängig vom Befund über 14 Tage in gleicher Dosis gegeben"
    },
    "answer": "A",
    "explanation": "Deeskalation bedeutet, nach Vorliegen von Kultur und Antibiogramm das Spektrum zu verengen. Das senkt Nebenwirkungen und Resistenzdruck. Zum Stewardship gehören auch Dosisoptimierung, Therapiedauer und Wechsel auf orale Gabe.",
    "id": 362
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Sanierung wird bei MRSA-Besiedlung durchgeführt?",
    "options": {
      "A": "Systemische Gabe von Vancomycin über zwei Wochen",
      "B": "Gabe eines Fluorchinolons über 3 Tage",
      "C": "Mupirocin-Nasensalbe und antiseptische Waschungen über 5 Tage",
      "D": "Verzicht auf Maßnahmen, da die Besiedlung folgenlos bleibt"
    },
    "answer": "C",
    "explanation": "Bei Besiedlung wird die Nase mit Mupirocin behandelt, Rachen und Haut antiseptisch gewaschen, Wäsche und Gegenstände werden gewechselt. Systemische Antibiotika sind der Infektion vorbehalten.",
    "id": 363
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welches Antibiotikum wird bei vancomycinresistenten Enterokokken (VRE) eingesetzt?",
    "options": {
      "A": "Cefuroxim",
      "B": "Amoxicillin allein",
      "C": "Gentamicin als Monotherapie",
      "D": "Linezolid"
    },
    "answer": "D",
    "explanation": "Linezolid hat gegen VRE eine zuverlässige Wirkung. Cephalosporine sind gegen Enterokokken von Natur aus unwirksam, und Aminoglykoside wirken allein nicht ausreichend.",
    "id": 364
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient unter Therapie mit Ciprofloxacin klagt über plötzliche Schmerzen in der Ferse und kann nicht mehr abrollen. Welche Nebenwirkung ist wahrscheinlich?",
    "options": {
      "A": "Ototoxizität mit Hörverlust nach Schädigung der Haarzellen im Innenohr",
      "B": "Sehnenschädigung bis zur Achillessehnenruptur, vor allem unter Steroiden",
      "C": "Zahnverfärbung der bleibenden Zähne bei Kindern unter acht Jahren",
      "D": "Nephrokalzinose mit rezidivierenden Nierenkoliken und Kristallurie"
    },
    "answer": "B",
    "explanation": "Fluorchinolone schädigen Sehnen, besonders bei älteren Patienten und bei gleichzeitiger Glukokortikoidgabe. Bei Beschwerden wird das Präparat abgesetzt und die Sehne geschont. Hörschäden gehören zu Aminoglykosiden, Zahnverfärbung zu Tetrazyklinen.",
    "id": 365
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Nebenwirkung ist bei der Therapie mit Gentamicin besonders zu überwachen?",
    "options": {
      "A": "Hepatotoxizität mit cholestatischem Verlauf",
      "B": "Nephrotoxizität und Ototoxizität mit Kontrolle der Serumspiegel",
      "C": "Hämolyse bei Glukose-6-Phosphat-Dehydrogenase-Mangel",
      "D": "Hyperkaliämie durch Folsäureantagonismus"
    },
    "answer": "B",
    "explanation": "Aminoglykoside schädigen Niere und Innenohr, deshalb werden Talspiegel und Kreatinin kontrolliert. Die einmal tägliche Gabe nutzt die konzentrationsabhängige Wirkung und senkt das Nierenrisiko.",
    "id": 366
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient erhält Vancomycin als schnelle Bolusinfusion und entwickelt Hautrötung an Gesicht und Oberkörper mit Juckreiz. Was liegt vor und wie wird vorgegangen?",
    "options": {
      "A": "Histaminvermittelte Infusionsreaktion, daher Infusion verlangsamen und Antihistaminikum geben",
      "B": "Anaphylaktischer Schock durch IgE, daher Vancomycin künftig meiden und Adrenalin geben",
      "C": "Akutes Nierenversagen durch Vancomycin, daher sofortige Dialyse einleiten und Gabe stoppen",
      "D": "Allergie vom Spättyp mit Kontaktekzem, daher Prednisolon einmalig geben und weiterinfundieren"
    },
    "answer": "A",
    "explanation": "Das frühere Red-man-Syndrom beruht auf einer Histaminfreisetzung bei zu schneller Infusion. Es ist keine echte Allergie. Eine langsamere Infusion über mindestens 1 bis 2 Stunden und Antihistaminika lösen das Problem.",
    "id": 367
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Aussage zu Tetrazyklinen wie Doxycyclin trifft zu?",
    "options": {
      "A": "Sie werden zusammen mit Milchprodukten besser resorbiert und eingenommen",
      "B": "Sie sind bei bakterieller Meningitis das Mittel der ersten Wahl beim Erwachsenen",
      "C": "Sie sind bei Schwangeren und Kindern unter 8 Jahren kontraindiziert",
      "D": "Sie wirken bakterizid durch Hemmung der Zellwandsynthese an Penicillin-Bindeproteinen"
    },
    "answer": "C",
    "explanation": "Tetrazykline werden an Kalzium in Zähnen und Knochen gebunden, was zu Verfärbung und Wachstumsstörung führt. Milchprodukte hemmen die Resorption. Sie wirken bakteriostatisch durch Hemmung der Proteinsynthese.",
    "id": 368
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Wechselwirkung muss beim Einsatz von Clarithromycin besonders bedacht werden?",
    "options": {
      "A": "CYP3A4-Induktion mit Wirkungsverlust von Simvastatin und Ciclosporin",
      "B": "CYP3A4-Hemmung mit Spiegelanstieg von Simvastatin und Ciclosporin",
      "C": "Verstärkte renale Ausscheidung von Digoxin mit Wirkungsabschwächung",
      "D": "Hemmung der Eisenresorption im Dünndarm mit Anämie und Wirkungsverlust"
    },
    "answer": "B",
    "explanation": "Clarithromycin hemmt CYP3A4 und erhöht Spiegel von Statinen, Calcineurinhemmern und anderen Substraten. Außerdem verlängert es die QT-Zeit. Rifampicin wirkt umgekehrt, es induziert Enzyme.",
    "id": 369
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit schwerer Pneumonie hat in der Anamnese eine Hautausschlag-Reaktion auf Penicillin vor Jahren, aber keinen Anaphylaxie-Hinweis. Welche Aussage trifft zu?",
    "options": {
      "A": "Die Kreuzreaktion mit Cephalosporinen ist gering, Abklärung ist sinnvoll",
      "B": "Bei angegebener Penicillinallergie sind Cephalosporine verboten und Carbapeneme erlaubt",
      "C": "Eine einmal angegebene Penicillinallergie bleibt ein Leben lang bestehen",
      "D": "Carbapeneme zeigen eine Kreuzreaktion von nahezu 100 Prozent mit Penicillinen"
    },
    "answer": "A",
    "explanation": "Die Kreuzreaktivität zwischen Penicillinen und Cephalosporinen liegt unter etwa 2 Prozent und hängt von ähnlichen Seitenketten ab. Viele angegebene Allergien lassen sich bei der Abklärung nicht bestätigen. Das Etikett kann deshalb die Therapie unnötig einschränken.",
    "id": 370
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Warum werden Betalaktamantibiotika häufig als verlängerte Infusion gegeben?",
    "options": {
      "A": "Ihre Wirkung hängt von der erreichten maximalen Spitzenkonzentration im Serum ab",
      "B": "Entscheidend ist die Zeit, in der der Spiegel über der Hemmkonzentration liegt",
      "C": "Die verlängerte Infusion vermindert das Risiko einer Allergie gegen Betalaktame",
      "D": "Sie werden durch die lange Laufzeit besser in der Leber aktiviert und wirksam"
    },
    "answer": "B",
    "explanation": "Betalaktame wirken zeitabhängig. Entscheidend ist der Zeitraum über der Hemmkonzentration, den verlängerte oder kontinuierliche Infusionen verlängern. Aminoglykoside sind konzentrationsabhängig und werden einmal täglich gegeben.",
    "id": 371
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient unter Cotrimoxazol hat einen Kaliumwert von 6,1 mmol/l und erhält gleichzeitig einen ACE-Hemmer. Welche Ursache ist wahrscheinlich?",
    "options": {
      "A": "Sulfamethoxazol senkt die Kaliumausscheidung im Darm und erhöht den Spiegel",
      "B": "Trimethoprim blockiert distale Natriumkanäle und fördert eine Hyperkaliämie",
      "C": "Cotrimoxazol verursacht eine Hämolyse mit Kaliumfreisetzung ohne Beteiligung der Niere",
      "D": "Der ACE-Hemmer hebt die Wirkung von Trimethoprim im Blut auf und senkt Kalium"
    },
    "answer": "B",
    "explanation": "Trimethoprim wirkt wie ein kaliumsparendes Diuretikum und erhöht bei Kombination mit ACE-Hemmern oder bei Niereninsuffizienz das Hyperkaliämierisiko. Daher werden Elektrolyte kontrolliert.",
    "id": 372
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Nebenwirkung begrenzt die Anwendung von Linezolid über mehr als zwei Wochen?",
    "options": {
      "A": "Hörverlust durch Schädigung der Haarzellen",
      "B": "Sehnenrisse an der Achillessehne",
      "C": "Myelosuppression mit Thrombozytopenie",
      "D": "Gelenkknorpelschäden bei Jugendlichen"
    },
    "answer": "C",
    "explanation": "Linezolid kann bei längerer Gabe Knochenmark und Thrombozyten schädigen, daher wird das Blutbild wöchentlich kontrolliert. Zusätzlich besteht ein Risiko für ein serotonerges Syndrom bei Kombination mit serotonergen Medikamenten.",
    "id": 373
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welches Antibiotikum wirkt gegen Anaerobier und erfordert bei längerer Gabe Vorsicht wegen peripherer Neuropathie?",
    "options": {
      "A": "Gentamicin",
      "B": "Fosfomycin",
      "C": "Ceftriaxon",
      "D": "Metronidazol"
    },
    "answer": "D",
    "explanation": "Metronidazol ist bei Anaerobiern und Protozoen wirksam und kann bei längerer Anwendung eine Neuropathie und zentrale Nebenwirkungen auslösen. Aminoglykoside wirken nicht gegen Anaerobier.",
    "id": 374
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Aussage zu Ceftriaxon trifft zu?",
    "options": {
      "A": "Es wirkt gegen Enterokokken und Listerien zuverlässig",
      "B": "Es erfordert eine Dosisreduktion bereits bei leichter Niereninsuffizienz",
      "C": "Es ist gegen MRSA das Mittel der Wahl",
      "D": "Es wird zum Teil biliär ausgeschieden und kann Gallensludge bilden"
    },
    "answer": "D",
    "explanation": "Ceftriaxon wird zu einem erheblichen Teil biliär ausgeschieden und kann Sludge und Pseudolithiasis verursachen. Gegen Enterokokken und Listerien ist es unwirksam, MRSA wird nicht erfasst.",
    "id": 375
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit Epilepsie unter Valproat erhält wegen einer Infektion Meropenem. Welche Interaktion ist bekannt?",
    "options": {
      "A": "Meropenem erhöht den Valproatspiegel auf toxische Werte",
      "B": "Meropenem hemmt den Abbau von Valproat und verlängert dessen Halbwertszeit",
      "C": "Carbapeneme senken den Valproatspiegel stark und können Anfälle auslösen",
      "D": "Meropenem verändert die Resorption von Valproat im Magen leicht"
    },
    "answer": "C",
    "explanation": "Carbapeneme senken den Valproatspiegel innerhalb kurzer Zeit, wodurch Anfälle auftreten können. Die Kombination wird vermieden, und das Antiepileptikum wird gegebenenfalls gewechselt.",
    "id": 376
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Bei einer 80-jährigen Patientin mit eGFR von 25 ml/min wird Piperacillin/Tazobactam verordnet. Was ist zu beachten?",
    "options": {
      "A": "Die Dosis wird verdoppelt, weil die Ausscheidung bei Niereninsuffizienz verlängert ist",
      "B": "Die Dosis oder das Intervall werden an die Nierenfunktion angepasst",
      "C": "Die Gabe erfolgt bei unverändertem Intervall in Standarddosis",
      "D": "Das Präparat wird gegen ein Aminoglykosid getauscht, das renal sicherer ist"
    },
    "answer": "B",
    "explanation": "Viele Betalaktame werden renal ausgeschieden, bei Niereninsuffizienz wird die Dosis angepasst. Bei kritisch Kranken wird die erste Dosis in voller Höhe gegeben. Aminoglykoside sind bei eingeschränkter Nierenfunktion ungünstiger.",
    "id": 377
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welches Antibiotikum ist gegen Pseudomonas aeruginosa wirksam?",
    "options": {
      "A": "Amoxicillin/Clavulansäure",
      "B": "Cefuroxim",
      "C": "Doxycyclin",
      "D": "Piperacillin/Tazobactam"
    },
    "answer": "D",
    "explanation": "Piperacillin/Tazobactam, Ceftazidim, Cefepim, Meropenem und Ciprofloxacin wirken gegen Pseudomonas. Amoxicillin/Clavulansäure, Cefuroxim und Doxycyclin besitzen keine ausreichende Wirkung gegen diesen Keim.",
    "id": 378
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welche Aussage zu Clindamycin trifft zu?",
    "options": {
      "A": "Es dringt gut in Knochen ein und begünstigt Clostridioides-Infektionen",
      "B": "Es wirkt gegen gramnegative Stäbchen zuverlässig und ist bei Sepsis Standard",
      "C": "Es ist bei bakterieller Meningitis das Mittel der ersten Wahl im Erwachsenenalter",
      "D": "Es wird fast unverändert renal ausgeschieden und kumuliert bei Niereninsuffizienz"
    },
    "answer": "A",
    "explanation": "Clindamycin erreicht hohe Knochenspiegel und hemmt die Toxinbildung von Staphylokokken und Streptokokken. Es ist ein klassischer Auslöser einer Clostridioides-difficile-Infektion. Gegen gramnegative Keime wirkt es nicht.",
    "id": 379
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient hat eine scharf begrenzte, schmerzhafte Rötung am Unterschenkel mit Fieber und Schüttelfrost. Welche Therapie ist üblich?",
    "options": {
      "A": "Penicillin V oder Penicillin G als Mittel der Wahl bei Erysipel",
      "B": "Metronidazol oral als Monotherapie über mehrere Wochen bei Streptokokken",
      "C": "Vancomycin intravenös als Standardtherapie gegen Streptokokken der Gruppe A",
      "D": "Doxycyclin über 3 Tage bei Verdacht auf Weichteilinfektion"
    },
    "answer": "A",
    "explanation": "Das Erysipel wird meist durch Streptokokken der Gruppe A verursacht. Penicillin ist Mittel der Wahl, bei Allergie kommen Clindamycin oder Makrolide in Frage. Zusätzlich helfen Kühlung, Kompression und Ruhigstellung.",
    "id": 380
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Bei einem Diabetiker mit Rötung des Oberschenkels stehen die Schmerzen im Missverhältnis zum Befund, die Haut ist blasig und es besteht ein Schock. Welche Maßnahme ist entscheidend?",
    "options": {
      "A": "Orale Antibiose mit Kontrolle der Wunde in drei Tagen im Ambulanzbesuch",
      "B": "Kältepackung und Beobachtung auf der Station bis zum Rückgang der Rötung",
      "C": "Sofortige chirurgische Revision bei Verdacht auf nekrotisierende Fasziitis",
      "D": "Abwarten der Blutkulturen und Beginn der Therapie nach dem Vorliegen des Ergebnisses"
    },
    "answer": "C",
    "explanation": "Schmerz, der den Hautbefund übersteigt, Blasen und Schock sprechen für nekrotisierende Fasziitis. Entscheidend sind die frühe chirurgische Revision und Breitspektrum-Antibiose, oft mit Clindamycin zur Toxinhemmung.",
    "id": 381
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient erkrankt 10 Tage nach Rückkehr aus Westafrika mit Fieber und Kopfschmerzen. Welche Untersuchung hat Vorrang?",
    "options": {
      "A": "Dicker Tropfen, Blutausstrich und Schnelltest zum Ausschluss einer Malaria",
      "B": "Stuhlkultur auf Salmonellen unter Verzicht auf die Untersuchung des Blutes",
      "C": "Röntgenaufnahme des Thorax unter Verzicht auf Labordiagnostik und Malariatest",
      "D": "Serologie auf Hepatitis A unter Verzicht auf mikroskopische Blutdiagnostik"
    },
    "answer": "A",
    "explanation": "Fieber nach Tropenreise gilt als Malaria, bis das Gegenteil bewiesen ist. Besonders Plasmodium falciparum kann innerhalb von Stunden tödlich verlaufen. Mikroskopie und Schnelltest werden wiederholt, wenn sie negativ sind.",
    "id": 382
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Eine Patientin hat am Oberschenkel einen sich vergrößernden ringförmigen Fleck mit zentraler Abblassung nach einem Zeckenstich. Welche Therapie ist angemessen?",
    "options": {
      "A": "Ceftriaxon intravenös über 6 Wochen",
      "B": "Prednisolon über 10 Tage",
      "C": "Abwarten ohne Therapie, da der Fleck spontan abheilt",
      "D": "Doxycyclin über 10 bis 14 Tage bei Erythema migrans"
    },
    "answer": "D",
    "explanation": "Das Erythema migrans ist ein klinisches Zeichen der Lyme-Borreliose, eine Serologie ist nicht nötig. Doxycyclin über 10 bis 14 Tage ist Standard, Amoxicillin oder Cefuroxim sind Alternativen. Ceftriaxon ist bei Neuroborreliose üblich.",
    "id": 383
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient unter 5-Fluorouracil-haltiger Chemotherapie hat einen Herpes zoster. Welches antivirale Mittel ist kontraindiziert?",
    "options": {
      "A": "Aciclovir wegen Nierenschäden trotz ausreichender Hydratation und Dosisanpassung",
      "B": "Brivudin, da die Dihydropyrimidindehydrogenase gehemmt wird",
      "C": "Valaciclovir wegen einer Gerinnungsstörung mit Thrombozytopenie",
      "D": "Famciclovir wegen eines Hörverlusts unter Kombination mit Zytostatika"
    },
    "answer": "B",
    "explanation": "Brivudin hemmt die Dihydropyrimidindehydrogenase und führt bei Fluoropyrimidinen wie 5-Fluorouracil und Capecitabin zu schweren, teils tödlichen Intoxikationen. Aciclovir ist die sichere Alternative.",
    "id": 384
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient hat Fieber, Husten und Muskelschmerzen seit 24 Stunden während einer Influenzawelle und gehört zur Risikogruppe. Wie wird verfahren?",
    "options": {
      "A": "Ceftriaxon wird zur Vorbeugung einer bakteriellen Superinfektion prophylaktisch verordnet",
      "B": "Aciclovir wird als Standardtherapie für 7 Tage verordnet",
      "C": "Eine antivirale Therapie ist bei Risikopatienten nicht vorgesehen",
      "D": "Oseltamivir wird möglichst früh, innerhalb von 48 Stunden, begonnen"
    },
    "answer": "D",
    "explanation": "Neuraminidasehemmer wirken am besten früh, innerhalb von 48 Stunden, und werden bei Risikopatienten oder schwerem Verlauf empfohlen. Antibiotika sind bei bakterieller Komplikation nötig.",
    "id": 385
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Wie ist Fieber unklarer Genese klassisch definiert?",
    "options": {
      "A": "Fieber über 37,5 Grad seit zwei Tagen ohne erkennbaren Infektfokus trotz Basisdiagnostik",
      "B": "Fieber mit Leukozytose und bekanntem Infektfokus seit mehr als einer Woche",
      "C": "Fieber nach einer Impfung, das innerhalb von 48 Stunden spontan abklingt",
      "D": "Über 38,3 Grad mehrfach über mindestens drei Wochen ohne Diagnose trotz Basisdiagnostik"
    },
    "answer": "D",
    "explanation": "Die klassische Definition verlangt wiederholt gemessene Temperaturen über 38,3 Grad über mindestens drei Wochen. Ursachen sind Infektionen, Tumoren und entzündliche Systemerkrankungen. Die Abklärung erfolgt schrittweise.",
    "id": 386
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient hat seit 3 Wochen zunehmende Rückenschmerzen, Fieber und ein CRP von 140 mg/l. Welche Diagnostik hat Priorität?",
    "options": {
      "A": "MRT der Wirbelsäule bei Verdacht auf Spondylodiszitis und Blutkulturen",
      "B": "Röntgenaufnahme der Wirbelsäule als Bildgebung ohne Abnahme von Blutkulturen",
      "C": "Physiotherapie mit Wiedervorstellung nach vier Wochen bei Beschwerdepersistenz",
      "D": "Gabe von Prednisolon zur Entzündungshemmung bis zum Rückgang der Schmerzen"
    },
    "answer": "A",
    "explanation": "Persistierende Rückenschmerzen mit Fieber und hohem CRP sprechen für eine Spondylodiszitis. Die MRT ist am sensitivsten, Blutkulturen und gegebenenfalls eine Biopsie sichern den Erreger. Bei Stabilität wird mit der Antibiose bis nach der Probengewinnung gewartet.",
    "id": 387
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Bei einem Patienten mit Candida im Blut sollte nach Therapiebeginn was erfolgen?",
    "options": {
      "A": "Funduskopie und Therapie mit einem Echinocandin",
      "B": "Mundspülung mit Nystatin als Therapie der nachgewiesenen Candidämie",
      "C": "Zahnsanierung ohne systemische Therapie bei fehlenden Beschwerden",
      "D": "Bewertung der Blutkultur als Kontamination und Wiederholung nach Wochen"
    },
    "answer": "A",
    "explanation": "Eine Candidämie ist therapiepflichtig, das Kontaminationsrisiko ist gering. Echinocandine sind Mittel der Wahl, zentrale Katheter werden entfernt. Die Funduskopie sucht eine Absiedlung am Auge.",
    "id": 388
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Welches Antimykotikum ist bei invasiver Aspergillose Mittel der ersten Wahl?",
    "options": {
      "A": "Nystatin",
      "B": "Caspofungin als Monotherapie",
      "C": "Terbinafin",
      "D": "Voriconazol"
    },
    "answer": "D",
    "explanation": "Voriconazol oder Isavuconazol sind bei invasiver Aspergillose empfohlen. Nystatin wird nicht resorbiert, Terbinafin wirkt auf Dermatophyten. Echinocandine haben gegen Aspergillus nur begrenzte Wirkung.",
    "id": 389
  },
  {
    "domain": "infektiologie_antibiotika",
    "question": "Ein Patient mit Harnwegsinfekt durch einen ESBL-bildenden Keim hat eine unkomplizierte Zystitis ohne Fieber. Welche Aussage zur Therapie trifft zu?",
    "options": {
      "A": "Ein intravenös gegebenes Carbapenem ist wegen der Resistenzlage unabhängig vom Befund erforderlich",
      "B": "Orale Substanzen wie Fosfomycin oder Nitrofurantoin können nach Antibiogramm genügen",
      "C": "Ciprofloxacin ist wegen der ESBL-Bildung das Mittel der ersten Wahl",
      "D": "Eine Therapie ist wegen der Resistenz mit oralen Substanzen unmöglich"
    },
    "answer": "B",
    "explanation": "Bei lokaler Zystitis zählt die Wirksamkeit im Urin, und Fosfomycin oder Nitrofurantoin sind häufig auch bei ESBL aktiv. Ein Carbapenem ist systemischen Infektionen vorbehalten. Das Antibiogramm entscheidet.",
    "id": 390
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 68-jährige Patientin entwickelt vor 2 Stunden eine Halbseitenlähmung rechts mit Aphasie, der Beginn ist durch die Tochter sicher bekannt. Das Schädel-CT zeigt keine Blutung. Was ist der nächste Schritt?",
    "options": {
      "A": "Den systolischen Blutdruck zunächst unter 120 mmHg senken und die Patientin dann beobachten",
      "B": "Zunächst ASS 300 mg geben und nach 24 Stunden ein Kontroll-CT zur Verlaufsbeurteilung abwarten",
      "C": "Heparin in therapeutischer Dosierung als Perfusor beginnen und zunächst die MRT-Untersuchung abwarten",
      "D": "Intravenöse Lyse nach Prüfung der Kontraindikationen einleiten und das Thrombektomie-Zentrum informieren"
    },
    "answer": "D",
    "explanation": "Bei sicher bekanntem Beginn innerhalb des Zeitfensters und ohne Blutung im CT ist die systemische Lyse indiziert. Parallel wird bei Verdacht auf Verschluss eines großen Gefäßes die Thrombektomie vorbereitet. Heparin oder eine Blutdrucksenkung auf sehr niedrige Werte verschlechtern die Perfusion des Infarktrandes.",
    "id": 391
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Wie lange nach Symptombeginn darf die intravenöse Standardlyse mit Alteplase beim ischämischen Schlaganfall höchstens begonnen werden?",
    "options": {
      "A": "Bis 4,5 Stunden nach sicher bekanntem Symptombeginn",
      "B": "Bis 3 Stunden nach Symptombeginn, danach ist sie überholt",
      "C": "Bis 6 Stunden nach Symptombeginn, auch bei Patienten über 80 Jahren",
      "D": "Bis 12 Stunden nach Symptombeginn bei klarem Verlauf"
    },
    "answer": "A",
    "explanation": "Das Standardfenster beträgt 4,5 Stunden. Das frühere Fenster von 3 Stunden wurde erweitert. Spätere Zeitpunkte kommen nur mit bildgebender Selektion in Betracht, nicht als Standard.",
    "id": 392
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient mit 70 kg Körpergewicht erhält wegen eines ischämischen Schlaganfalls Alteplase mit 0,9 mg/kg. Wie lautet die korrekte Verabreichung?",
    "options": {
      "A": "70 mg insgesamt, davon 7 mg als Bolus und der Rest über 60 Minuten",
      "B": "63 mg insgesamt, davon 31,5 mg als Bolus und der Rest über 30 Minuten",
      "C": "63 mg insgesamt, davon 6,3 mg als Bolus und der Rest über 60 Minuten",
      "D": "90 mg insgesamt, davon 9 mg als Bolus und der Rest über 60 Minuten"
    },
    "answer": "C",
    "explanation": "0,9 mg/kg ergeben bei 70 kg 63 mg. Zehn Prozent, also 6,3 mg, werden als Bolus gegeben, der Rest läuft über eine Stunde. Die Höchstdosis von 90 mg wird erst ab 100 kg erreicht.",
    "id": 393
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient mit akutem Schlaganfall hat bei Aufnahme 190/105 mmHg. Die Lyse soll erwogen werden. Was gilt?",
    "options": {
      "A": "Die Lyse wird sofort gegeben und der Blutdruck wird erst nach der Infusion kontrolliert",
      "B": "Die Lyse ist wegen des systolischen Wertes ausgeschlossen und es folgt eine Thrombozytenhemmung",
      "C": "Der Blutdruck muss vor der Lyse rasch unter 120/80 mmHg gesenkt werden",
      "D": "Den Blutdruck zunächst medikamentös unter 185/110 mmHg senken, dann ist die Lyse erneut zu prüfen"
    },
    "answer": "D",
    "explanation": "Vor der Lyse sollte der Blutdruck höchstens 185/110 mmHg betragen, zum Beispiel nach Gabe von Urapidil. Ein Wert knapp darüber ist behandelbar und schließt die Lyse nicht aus. Zu starkes Senken schadet der Penumbra.",
    "id": 394
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Nach erfolgter Lyse wird der Blutdruck eines Patienten überwacht. Welcher Zielbereich gilt in den ersten 24 Stunden?",
    "options": {
      "A": "Unter 100/60 mmHg zur Verminderung der Blutungsgefahr",
      "B": "Unter 180/105 mmHg mit engmaschigen Kontrollen",
      "C": "Unter 220/120 mmHg wie bei der Akuttherapie ohne Lyse",
      "D": "Unter 140/90 mmHg durch rasche intravenöse Senkung"
    },
    "answer": "B",
    "explanation": "Nach Lyse gilt wegen des Blutungsrisikos ein Ziel unter 180/105 mmHg. Eine Absenkung auf sehr niedrige Werte gefährdet die Hirndurchblutung.",
    "id": 395
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche Konstellation spricht bei einem akuten Schlaganfall gegen eine systemische Lyse?",
    "options": {
      "A": "Ein Blutzucker von 180 mg/dl bei der Aufnahme in die Klinik",
      "B": "Ein Alter von 78 Jahren bei Beginn der Symptome vor 3 Stunden",
      "C": "Vorhofflimmern als vermutete Emboliequelle des Infarkts",
      "D": "Therapeutische Antikoagulation mit einem INR von 2,1 unter Phenprocoumon"
    },
    "answer": "D",
    "explanation": "Ein INR über 1,7 unter Vitamin-K-Antagonisten ist eine Kontraindikation. Höheres Alter allein, ein mäßig erhöhter Blutzucker und die Emboliequelle sind keine Gegenanzeigen.",
    "id": 396
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 62-jähriger Patient hat einen Verschluss der A. cerebri media im M1-Segment, der Beginn war vor 10 Stunden. Die Perfusionsbildgebung zeigt eine große Penumbra bei kleinem Kern. Was ist sinnvoll?",
    "options": {
      "A": "Intravenöse Lyse mit doppelter Dosis, um den späten Beginn auszugleichen",
      "B": "Thrombektomie ist jenseits von 6 Stunden nicht mehr vorgesehen, daher Aufnahme auf der Normalstation",
      "C": "Mechanische Thrombektomie, da bei Mismatch auch ein späteres Zeitfenster möglich ist",
      "D": "Operative Entlastung des Schädels als primäre Maßnahme bei Mediaverschluss"
    },
    "answer": "C",
    "explanation": "Bei Verschluss großer Gefäße und Mismatch in der Perfusionsbildgebung ist die Thrombektomie bis zu 24 Stunden möglich. Eine Dosiserhöhung der Lyse ist nicht vorgesehen, eine Hemikraniektomie betrifft die raumfordernde Schwellung.",
    "id": 397
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Warum erfolgt beim akuten Schlaganfall zuerst ein Schädel-CT ohne Kontrastmittel?",
    "options": {
      "A": "Um eine intrakranielle Blutung vor Lyse oder Antikoagulation auszuschließen",
      "B": "Um den Hirndruck über die Weite der Ventrikel genau zu messen",
      "C": "Um die Hirnnervenaustrittspunkte der Schädelbasis darzustellen",
      "D": "Um die frühe Infarktdemarkation in den ersten Minuten sicher und mit hoher Genauigkeit nachzuweisen"
    },
    "answer": "A",
    "explanation": "Das native CT schließt Blutungen schnell aus. Ein frischer Infarkt ist in den ersten Stunden oft noch nicht erkennbar, daher kann die Demarkation nicht der Zweck sein.",
    "id": 398
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Wozu dient der NIHSS (National Institutes of Health Stroke Scale)?",
    "options": {
      "A": "Zur Beurteilung der Bewusstseinslage mit 3 bis 15 Punkten bei Schädel-Hirn-Trauma",
      "B": "Zur Einschätzung des Schweregrads neurologischer Ausfälle bei Schlaganfall mit 0 bis 42 Punkten",
      "C": "Zur Abschätzung des Blutungsrisikos unter Lyse mit 0 bis 9 Punkten",
      "D": "Zur Einstufung der Alltagsbehinderung nach Schlaganfall mit 0 bis 6 Punkten"
    },
    "answer": "B",
    "explanation": "Der NIHSS reicht von 0 bis 42, höhere Werte bedeuten schwerere Ausfälle. Die 3 bis 15 Punkte gehören zur Glasgow Coma Scale, die 0 bis 6 Punkte zur modifizierten Rankin-Skala.",
    "id": 399
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 72-jähriger Patient ohne Diabetes hatte eine 70 Minuten dauernde einseitige Armschwäche, der Blutdruck lag bei 150/90 mmHg. Welcher ABCD2-Wert ergibt sich?",
    "options": {
      "A": "6 Punkte, entspricht einem hohen Risiko für einen Schlaganfall in den folgenden Tagen",
      "B": "4 Punkte, entspricht einem mittleren Risiko für einen Schlaganfall in den folgenden Tagen",
      "C": "5 Punkte, entspricht einem mittleren Risiko für einen Schlaganfall in den folgenden Tagen",
      "D": "7 Punkte, entspricht einem hohen Risiko für einen Schlaganfall in den folgenden Tagen"
    },
    "answer": "A",
    "explanation": "Alter ab 60 Jahre ergibt 1, Blutdruck ab 140/90 ergibt 1, einseitige Schwäche ergibt 2 und Dauer ab 60 Minuten ergibt 2. Ohne Diabetes sind es 6 Punkte, das ist die Gruppe mit hohem Risiko.",
    "id": 400
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 66-jährige Frau stellt sich mit einer vollständig zurückgebildeten Sprachstörung von 20 Minuten Dauer vor. Wie wird weiter vorgegangen?",
    "options": {
      "A": "Ambulante Wiedervorstellung in zwei Wochen, weil die Symptome zurückgegangen sind",
      "B": "Beruhigung und Kontrolle beim Hausarzt, da eine solche Episode meist folgenlos bleibt",
      "C": "Notfallmäßige Abklärung mit Bildgebung, Gefäßdarstellung und EKG wegen des frühen Infarktrisikos",
      "D": "Gabe einer Lyse, obwohl die Symptome zurückgegangen sind, um einen Infarkt abzuwenden"
    },
    "answer": "C",
    "explanation": "Eine TIA ist ein Notfall, weil das Risiko eines Infarkts in den ersten Tagen am größten ist. Bildgebung, Gefäßdiagnostik und Rhythmusdiagnostik sollen rasch erfolgen. Eine Lyse ist bei zurückgebildeten Symptomen nicht indiziert.",
    "id": 401
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 77-jährige Patientin mit Vorhofflimmern hat Bluthochdruck und Diabetes mellitus, aber keinen früheren Schlaganfall. Welchen CHA2DS2-VASc-Wert hat sie?",
    "options": {
      "A": "6 Punkte, es ist eine duale Plättchenhemmung zu geben",
      "B": "3 Punkte, Thrombozytenaggregationshemmer reichen zur Prophylaxe aus",
      "C": "4 Punkte, eine Antikoagulation ist erst nach einem Ereignis angezeigt",
      "D": "5 Punkte, orale Antikoagulation ist angezeigt"
    },
    "answer": "D",
    "explanation": "Alter ab 75 Jahre gibt 2, weibliches Geschlecht 1, Hypertonie 1 und Diabetes 1, zusammen 5 Punkte. Bei diesem Wert ist die orale Antikoagulation indiziert, ASS ersetzt sie nicht.",
    "id": 402
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient mit Vorhofflimmern hat eine mechanische Mitralklappe. Welche Antikoagulation ist geeignet?",
    "options": {
      "A": "Apixaban in Standarddosis, da direkte orale Antikoagulanzien bei Klappenersatz als gleichwertig gelten",
      "B": "Phenprocoumon mit INR-Zielbereich, da DOAK bei mechanischen Klappen nicht zugelassen sind",
      "C": "ASS 100 mg als Monotherapie, da die Klappenprothese die Gerinnung bereits hemmt",
      "D": "Rivaroxaban, weil es keine Interaktionen und keine Kontrolle benötigt"
    },
    "answer": "B",
    "explanation": "Bei mechanischen Herzklappen sind Vitamin-K-Antagonisten Standard. Studien zeigten unter Dabigatran mehr Thromboembolien und Blutungen. ASS reicht nicht aus.",
    "id": 403
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche medikamentöse Sekundärprophylaxe ist nach einem ischämischen Schlaganfall ohne Vorhofflimmern üblich?",
    "options": {
      "A": "Rehabilitation und Ernährungsberatung ohne medikamentöse Prophylaxe oder Blutdruckkontrolle",
      "B": "Phenprocoumon mit Ziel-INR 2 bis 3 bei den meisten Betroffenen",
      "C": "Hochdosiertes Heparin als Dauertherapie über mehrere Monate",
      "D": "Thrombozytenaggregationshemmer, Statin und konsequente Blutdruckeinstellung"
    },
    "answer": "D",
    "explanation": "Nach nicht kardioembolischem Infarkt werden ASS oder Clopidogrel, ein Statin und eine Blutdrucksenkung eingesetzt. Eine Vitamin-K-Antagonisten-Therapie ist dem kardioembolischen Infarkt vorbehalten.",
    "id": 404
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Bei einem Patienten wird nach einer TIA eine 80-prozentige symptomatische Stenose der A. carotis interna nachgewiesen. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Karotisendarteriektomie möglichst innerhalb von zwei Wochen nach dem Ereignis",
      "B": "Medikamentöse Therapie ohne Operation, da die Operation asymptomatischen Stenosen vorbehalten ist",
      "C": "Abwarten, bis die Stenose den Verschluss erreicht hat, und dann entscheiden",
      "D": "Operation im Intervall nach etwa sechs Monaten, wenn sich das Gewebe erholt hat"
    },
    "answer": "A",
    "explanation": "Bei symptomatischer Stenose ab etwa 70 Prozent profitieren Patienten von einer frühen Revaskularisation, am meisten innerhalb von zwei Wochen. Spätes Operieren lässt das hohe Frührezidivrisiko ungenutzt.",
    "id": 405
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient unter Phenprocoumon hat eine intrazerebrale Blutung, der INR beträgt 3,5. Welche Maßnahme ist zur Antagonisierung angezeigt?",
    "options": {
      "A": "Tranexamsäure als alleinige Maßnahme",
      "B": "Prothrombinkomplex-Konzentrat und Vitamin K intravenös",
      "C": "Protamin 50 mg intravenös als Antidot",
      "D": "Frischplasma in Standarddosis als Mittel der ersten Wahl"
    },
    "answer": "B",
    "explanation": "Prothrombinkomplex wirkt schnell, Vitamin K sichert den Effekt über Stunden. Protamin ist das Antidot von Heparin, Frischplasma wirkt zu langsam und belastet das Volumen.",
    "id": 406
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient hatte vor 2 Tagen einen plötzlichen Vernichtungskopfschmerz, das Schädel-CT ist unauffällig. Was ist der nächste Schritt?",
    "options": {
      "A": "Entlassung mit Schmerzmitteln, da ein negatives CT die Blutung sicher ausschließt",
      "B": "Kontroll-CT erst in sechs Wochen, da die Beschwerden vorübergehend sind",
      "C": "Gabe eines Triptans bei Verdacht auf eine Migräneattacke",
      "D": "Lumbalpunktion zur Suche nach Xanthochromie und bei Befund Gefäßdarstellung"
    },
    "answer": "D",
    "explanation": "Die Sensitivität des CT sinkt mit dem Abstand zum Ereignis. Bei Verdacht auf Subarachnoidalblutung folgt die Lumbalpunktion, bei positivem Befund die Angiografie.",
    "id": 407
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welches Medikament wird nach Subarachnoidalblutung zur Vorbeugung verzögerter zerebraler Ischämien durch Vasospasmus gegeben?",
    "options": {
      "A": "Levetiracetam zur Vermeidung von Gefäßspasmen",
      "B": "Dexamethason zur Senkung des Hirndrucks",
      "C": "Nimodipin oral",
      "D": "Acetylsalicylsäure zur Vorbeugung einer Rezidivblutung"
    },
    "answer": "C",
    "explanation": "Nimodipin senkt das Risiko ischämischer Folgeschäden. ASS würde die Blutung begünstigen, Dexamethason und Levetiracetam wirken nicht auf Vasospasmus.",
    "id": 408
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient krampft seit 6 Minuten, ein venöser Zugang liegt. Welches Mittel ist initial angezeigt?",
    "options": {
      "A": "Propofol-Narkose mit sofortiger Intubation und Beatmung",
      "B": "Lorazepam 4 mg intravenös, langsam gegeben und bei Bedarf einmal wiederholt",
      "C": "Phenytoin 20 mg/kg als Schnellinjektion über zwei Minuten",
      "D": "Valproat 40 mg/kg als Kurzinfusion vor der ersten Benzodiazepin-Gabe"
    },
    "answer": "B",
    "explanation": "Beim Status epilepticus werden zuerst Benzodiazepine gegeben, zum Beispiel Lorazepam 0,1 mg/kg bis 4 mg. Die anderen Substanzen folgen als zweite oder dritte Stufe.",
    "id": 409
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Der Anfall bleibt nach Benzodiazepin bestehen. Welche Substanz gehört zur zweiten Stufe?",
    "options": {
      "A": "Carbamazepin als intravenöse Dauerinfusion über mehrere Stunden",
      "B": "Pregabalin über die Magensonde",
      "C": "Levetiracetam intravenös als Kurzinfusion",
      "D": "Lamotrigin als intravenöse Kurzinfusion"
    },
    "answer": "C",
    "explanation": "Levetiracetam, Valproat oder Lacosamid sind intravenös verfügbare Mittel der zweiten Stufe. Carbamazepin und Lamotrigin gibt es nicht als zugelassene Infusion für diese Situation.",
    "id": 410
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 34-Jähriger hatte seinen ersten generalisierten Anfall, jetzt ist er wach. Welche Basisdiagnostik ist sinnvoll?",
    "options": {
      "A": "PET-CT und Muskelbiopsie zur Klärung der Anfallsursache",
      "B": "Verzicht auf Diagnostik, da ein einzelner Anfall keine Abklärung rechtfertigt",
      "C": "Lumbalpunktion und Angiografie als Basisprogramm bei einem Erstanfall",
      "D": "EEG, kranielle MRT sowie Natrium, Glukose und Calcium im Serum"
    },
    "answer": "D",
    "explanation": "Beim Erstanfall werden provozierende Ursachen im Labor gesucht, strukturelle im MRT und epilepsietypische Potenziale im EEG. Lumbalpunktion und Angiografie sind Zusatzuntersuchungen bei Verdacht.",
    "id": 411
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 26-jährige Frau mit generalisierter Epilepsie plant eine Schwangerschaft. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Auf Phenytoin umstellen, da es die geringste Fehlbildungsrate aufweist",
      "B": "Carbamazepin zusätzlich zu Valproat geben, um das Risiko auszugleichen",
      "C": "Valproat meiden wegen Fehlbildungsrisiko, Lamotrigin oder Levetiracetam bevorzugen",
      "D": "Valproat beibehalten, da es als in der Schwangerschaft besonders gut verträglich gilt"
    },
    "answer": "C",
    "explanation": "Valproat ist stark teratogen und erhöht das Risiko für Entwicklungsstörungen. Lamotrigin und Levetiracetam haben das günstigste Risikoprofil. Phenytoin ist nicht sicherer.",
    "id": 412
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 24-Jähriger hat Fieber, Nackensteifigkeit und Petechien am Stamm. Was ist das richtige Vorgehen?",
    "options": {
      "A": "Zunächst CT und Lumbalpunktion durchführen und Antibiotika erst nach Erregernachweis in der Kultur geben",
      "B": "Blutkulturen, dann sofort Dexamethason und Ceftriaxon intravenös, Lumbalpunktion bei fehlendem Hirndruck",
      "C": "Amoxicillin oral verordnen und nach 48 Stunden wieder vorstellen lassen",
      "D": "Aciclovir als alleinige Standardtherapie bei Hautblutungen einleiten"
    },
    "answer": "B",
    "explanation": "Bei Verdacht auf bakterielle Meningitis zählt jede Minute. Antibiotika werden unmittelbar nach den Blutkulturen gegeben und nicht bis zur Bildgebung verzögert. Dexamethason wird mit oder vor der ersten Dosis verabreicht.",
    "id": 413
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Bei einem 68-jährigen Patienten mit bakterieller Meningitis wird die Therapie um ein Antibiotikum erweitert. Welche Kombination ist richtig?",
    "options": {
      "A": "Meropenem plus Clindamycin zur Abdeckung von Anaerobiern",
      "B": "Ceftriaxon plus Gentamicin zur Abdeckung von Pseudomonas aeruginosa",
      "C": "Ceftriaxon plus Ampicillin zur Abdeckung von Listeria monocytogenes",
      "D": "Vancomycin allein zur Abdeckung von Pneumokokken und Listerien"
    },
    "answer": "C",
    "explanation": "Die deutsche Leitlinie empfiehlt Ampicillin zur Abdeckung von Listeria monocytogenes in der kalkulierten Therapie, besonders wichtig bei älteren und immunsupprimierten Patienten. Cephalosporine sind gegen Listerien unwirksam.",
    "id": 414
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welcher Liquorbefund spricht für eine bakterielle Meningitis?",
    "options": {
      "A": "Normale Zellzahl mit isolierter Eiweißerhöhung als Hinweis auf eine Entzündung der Nervenwurzeln",
      "B": "Granulozytäre Pleozytose mit erhöhtem Eiweiß, erniedrigter Glukose und Laktat über 3,5 mmol/l",
      "C": "Lymphozytäre Pleozytose mit normaler Glukose und Laktat unter 2 mmol/l",
      "D": "Gleichmäßig blutiger Liquor in sämtlichen Röhrchen mit gelblichem Überstand"
    },
    "answer": "B",
    "explanation": "Bakterielle Infektionen führen zu vielen Granulozyten, Glukoseverbrauch und hohem Laktat. Lymphozytäre Zellen mit normaler Glukose sind typisch viral, die isolierte Eiweißerhöhung für Guillain-Barré.",
    "id": 415
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche Beschreibung gehört zum Kernig-Zeichen?",
    "options": {
      "A": "Schmerzhafte Streckhemmung im Kniegelenk bei im Hüftgelenk gebeugtem Bein",
      "B": "Schmerzauslösung durch Druck auf den Austrittspunkt eines Gesichtsnervs",
      "C": "Schmerz in Rücken und Bein beim Anheben des gestreckten Beins",
      "D": "Reflektorische Beugung der Beine bei passiver Beugung des Nackens"
    },
    "answer": "A",
    "explanation": "Kernig prüft die meningitisch bedingte Streckhemmung im Knie. Die Beugung der Beine bei Nackenbeugung ist das Brudzinski-Zeichen, das Anheben des Beins ist der Lasègue-Test.",
    "id": 416
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Warum wird Levodopa mit Benserazid kombiniert?",
    "options": {
      "A": "Benserazid wirkt selbst als Agonist am D2-Rezeptor und verstärkt die Wirkung",
      "B": "Benserazid hemmt die periphere Decarboxylierung und mindert Übelkeit und Nebenwirkungen",
      "C": "Benserazid verhindert die Aufnahme von Levodopa im Darm und glättet den Spiegel",
      "D": "Benserazid hemmt die Monoaminooxidase B im Gehirn und verlängert so die Wirkung von Dopamin"
    },
    "answer": "B",
    "explanation": "Benserazid kann die Blut-Hirn-Schranke nicht überwinden und blockiert die Dopa-Decarboxylase außerhalb des Gehirns. Dadurch gelangt mehr Levodopa ins Gehirn bei weniger Übelkeit.",
    "id": 417
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 70-jähriger Mann hat Ruhetremor, Zahnradphänomen und einen kleinschrittigen Gang. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Normaldruckhydrozephalus mit Ableitung des Liquors über einen Shunt",
      "B": "Essentieller Tremor mit Behandlung durch Propranolol",
      "C": "Kleinhirnatrophie mit Intentionstremor und Dysmetrie",
      "D": "Idiopathisches Parkinson-Syndrom mit Therapieversuch durch Levodopa"
    },
    "answer": "D",
    "explanation": "Ruhetremor, Rigor mit Zahnradphänomen und kleinschrittiger Gang sprechen für ein Parkinson-Syndrom. Der essentielle Tremor ist ein Halte- oder Aktionstremor, die Kleinhirnerkrankung zeigt einen Intentionstremor.",
    "id": 418
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Parkinson-Patient unter Levodopa klagt über Übelkeit. Welches Antiemetikum ist geeignet?",
    "options": {
      "A": "Metoclopramid, da es die Dopaminwirkung zusätzlich verstärkt",
      "B": "Domperidon, da es die Blut-Hirn-Schranke kaum überwindet",
      "C": "Prochlorperazin, da es die Motorik verbessert",
      "D": "Haloperidol in niedriger Dosis zur zentralen Dämpfung"
    },
    "answer": "B",
    "explanation": "Dopaminantagonisten mit zentraler Wirkung verschlechtern die Parkinson-Symptomatik. Domperidon wirkt überwiegend peripher und ist daher geeignet.",
    "id": 419
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 74-Jähriger hat optische Halluzinationen, schwankende Aufmerksamkeit und Rigor. Unter Haloperidol entwickelt er einen schweren Rigor. Welche Diagnose passt?",
    "options": {
      "A": "Alzheimer-Demenz, Neuroleptika sind wegen möglicher Gewichtszunahme und Diabetesrisiko zu meiden",
      "B": "Frontotemporale Demenz, Neuroleptika sind wegen Wesensänderung zu meiden",
      "C": "Vaskuläre Demenz, Neuroleptika sind wegen Blutdruckabfalls zu meiden",
      "D": "Lewy-Körperchen-Demenz, Neuroleptika sind wegen schwerer Überempfindlichkeit zu meiden"
    },
    "answer": "D",
    "explanation": "Halluzinationen, Fluktuationen und Parkinsonismus kennzeichnen die Lewy-Körperchen-Demenz. Betroffene reagieren auf Neuroleptika oft mit schwerer Verschlechterung.",
    "id": 420
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche Aussage zur medikamentösen Therapie der Alzheimer-Demenz trifft zu?",
    "options": {
      "A": "Haloperidol verbessert die Kognition und wird daher früh im Verlauf gegeben",
      "B": "Donepezil kommt bei leichter bis mittelschwerer, Memantin bei mittelschwerer bis schwerer Demenz zum Einsatz",
      "C": "Phenprocoumon verzögert die Atrophie und gilt als Standardprophylaxe",
      "D": "Memantin ist bei leichter Demenz Mittel der ersten Wahl, Donepezil kommt bei schwerer Demenz zum Einsatz"
    },
    "answer": "B",
    "explanation": "Acetylcholinesterasehemmer wirken in frühen und mittleren Stadien, Memantin als NMDA-Antagonist in mittleren und späten. Neuroleptika behandeln nur Verhaltensstörungen, nicht die Kognition.",
    "id": 421
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche Laboruntersuchungen gehören zur Basisabklärung einer neu aufgetretenen Demenz?",
    "options": {
      "A": "Antinukleäre Antikörper, ANCA und Komplementfaktoren als Routine",
      "B": "Vitamin B12, TSH, Elektrolyte einschließlich Calcium, Blutbild und Glukose",
      "C": "PSA, CA 19-9, Troponin und Lipase als Tumorsuche",
      "D": "HbA1c und LDL-Cholesterin zur Bestimmung des Gefäßrisikos"
    },
    "answer": "B",
    "explanation": "Behandelbare Ursachen wie Vitamin-B12-Mangel, Hypothyreose und Elektrolytstörungen werden zuerst ausgeschlossen. Autoimmunmarker und Tumormarker kommen erst bei Verdacht.",
    "id": 422
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 76-Jähriger hat Gangstörung, kognitiven Abbau und Harninkontinenz, das CT zeigt erweiterte Ventrikel ohne Atrophie. Was gilt?",
    "options": {
      "A": "Normaldruckhydrozephalus, Behandlung durch ventrikuloperitonealen Shunt nach Probepunktion",
      "B": "Pseudotumor cerebri, Behandlung durch Acetazolamid und Gewichtsabnahme bei Übergewicht",
      "C": "Bakterielle Meningitis, Behandlung durch Ceftriaxon und Dexamethason",
      "D": "Parkinson-Syndrom, Behandlung durch hochdosiertes Levodopa"
    },
    "answer": "A",
    "explanation": "Die Trias aus Gangstörung, Demenz und Inkontinenz bei weiten Ventrikeln beschreibt den Normaldruckhydrozephalus. Ein Liquorablassversuch sagt den Nutzen eines Shunts voraus.",
    "id": 423
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 35-Jähriger entwickelt 2 Wochen nach einer Gastroenteritis aufsteigende Beinschwäche und fehlende Reflexe. Welche Therapie ist richtig?",
    "options": {
      "A": "Pyridostigmin in steigender Dosis bis zur Besserung der Kraft",
      "B": "Aciclovir intravenös über 14 Tage zur Behandlung der Virusinfektion",
      "C": "Intravenöse Immunglobuline 0,4 g/kg täglich über 5 Tage, Atemfunktion überwachen",
      "D": "Prednisolon hochdosiert über drei Monate, danach schrittweises Ausschleichen unter Kontrolle"
    },
    "answer": "C",
    "explanation": "Das Bild passt zum Guillain-Barré-Syndrom nach Campylobacter-Infekt. Immunglobuline oder Plasmapherese verkürzen den Verlauf, Kortikosteroide helfen nicht. Wegen Atemlähmung wird die Vitalkapazität kontrolliert.",
    "id": 424
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 28-jährige Frau berichtet abends zunehmende Ptosis und Doppelbilder, die sich nach Ruhe bessern. Welche Abklärung ist richtig?",
    "options": {
      "A": "Thorax-CT zur Suche nach einem kleinzelligen Bronchialkarzinom bei Lambert-Eaton-Syndrom",
      "B": "Acetylcholinrezeptor-Antikörper und Thorax-CT zur Suche nach einem Thymom",
      "C": "Angiografie zum Ausschluss eines Aneurysmas der hinteren Kommunikationsarterie",
      "D": "Botulinum-Antitoxin nach Verdacht auf Botulismus durch Konserven"
    },
    "answer": "B",
    "explanation": "Belastungsabhängige Muskelschwäche mit Besserung nach Ruhe ist typisch für Myasthenia gravis. Wegweisend sind Acetylcholinrezeptor-Antikörper, ein Thymom wird mit Bildgebung gesucht.",
    "id": 425
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welches Antibiotikum sollte bei Myasthenia gravis eher vermieden werden?",
    "options": {
      "A": "Amoxicillin, da es die Freisetzung von Acetylcholin hemmt",
      "B": "Cefuroxim, da es die Rezeptoren der motorischen Endplatte blockiert und Schwäche auslöst",
      "C": "Ciprofloxacin, da Fluorchinolone die neuromuskuläre Übertragung verschlechtern",
      "D": "Doxycyclin, da es Antikörper gegen Acetylcholinrezeptoren bildet"
    },
    "answer": "C",
    "explanation": "Fluorchinolone, Aminoglykoside und Makrolide können eine Myasthenie verschlechtern oder eine Krise auslösen. Penicilline und Cephalosporine gelten als besser verträglich.",
    "id": 426
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine Patientin mit Myasthenia gravis unter Pyridostigmin hat Miosis, Hypersalivation, Durchfall und Bradykardie. Was ist am wahrscheinlichsten?",
    "options": {
      "A": "Cholinerge Krise durch Überdosierung, die Dosis wird gesenkt",
      "B": "Anaphylaxie durch das Medikament mit Gabe von Adrenalin",
      "C": "Thyreotoxische Krise mit Gabe von Thiamazol und Betablocker",
      "D": "Myasthene Krise durch Unterdosierung, die Dosis wird erhöht"
    },
    "answer": "A",
    "explanation": "Miosis, Hypersalivation, Durchfall und Bradykardie sind muskarinerge Zeichen einer cholinergen Überstimulation. Bei myasthener Krise wären Schwäche und Atemnot ohne diese Zeichen zu erwarten.",
    "id": 427
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein alkoholkranker Patient ist verwirrt, hat eine Gangataxie und eine Augenmotilitätsstörung. Welche Maßnahme ist vorrangig?",
    "options": {
      "A": "Glukose-Infusion zuerst, Thiamin später in Tablettenform",
      "B": "Folsäure oral als alleinige Substitution",
      "C": "Haloperidol zur Sedierung der Verwirrtheit",
      "D": "Thiamin intravenös, bevor Glukose infundiert wird"
    },
    "answer": "D",
    "explanation": "Die Trias spricht für Wernicke-Enzephalopathie. Glukose verbraucht Thiamin und kann die Lage verschlechtern, daher kommt Thiamin zuerst und hoch dosiert intravenös.",
    "id": 428
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche Kombination beschreibt den Cushing-Reflex bei Hirndruck?",
    "options": {
      "A": "Fieber mit Tachykardie und flacher Atmung",
      "B": "Blutdruckabfall mit Bradykardie und Zyanose",
      "C": "Blutdruckanstieg mit Bradykardie und Atemunregelmäßigkeit",
      "D": "Blutdruckabfall mit Tachykardie und rascher vertiefter Hyperventilation"
    },
    "answer": "C",
    "explanation": "Bei steigendem Hirndruck erhöht der Körper den Blutdruck, um die Perfusion zu halten, und reagiert mit Bradykardie und Atemunregelmäßigkeit. Das ist ein Zeichen drohender Einklemmung.",
    "id": 429
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Wie lässt sich eine zentrale von einer peripheren Fazialisparese unterscheiden?",
    "options": {
      "A": "Bei zentraler Läsion bleibt die Stirn weitgehend verschont, bei peripherer ist sie mitbetroffen",
      "B": "Bei zentraler Läsion ist die Stirn gelähmt, bei peripherer Läsion bleibt sie weitgehend verschont",
      "C": "Die zentrale Läsion betrifft die gleiche Gesichtshälfte, die periphere die Gegenseite",
      "D": "Beide betreffen Stirn und Mundwinkel gleich, der Unterschied liegt im Geschmack der Zunge"
    },
    "answer": "A",
    "explanation": "Der obere Gesichtsast wird beidseits kortikal versorgt, daher bleibt die Stirn bei zentraler Läsion funktionsfähig. Bei einer Läsion des Fazialiskerns oder -nervs fällt die ganze Gesichtshälfte aus.",
    "id": 430
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient spricht flüssig, aber mit vielen Wortneubildungen und versteht Aufforderungen nicht. Wo liegt die Läsion am wahrscheinlichsten?",
    "options": {
      "A": "Im Hirnstamm auf Höhe der Brücke, Anarthrie",
      "B": "Im Kleinhirnwurm beidseits, zerebelläre Dysarthrie",
      "C": "Im hinteren oberen Temporallappen der dominanten Hemisphäre, Wernicke-Aphasie",
      "D": "Im unteren Frontallappen der dominanten Hemisphäre, Broca-Aphasie mit Sprachflussstörung"
    },
    "answer": "C",
    "explanation": "Flüssige Sprache mit gestörtem Verständnis und Paraphasien kennzeichnet die sensorische Aphasie. Bei der Broca-Aphasie ist die Sprache zögerlich und das Verständnis weitgehend erhalten.",
    "id": 431
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient hat eine brachiofazial betonte Halbseitenlähmung links mit Neglect. Welches Gefäß ist am wahrscheinlichsten betroffen?",
    "options": {
      "A": "A. cerebri posterior der linken Hemisphäre mit Hinterhauptsinfarkt",
      "B": "A. cerebri anterior der rechten Hemisphäre",
      "C": "A. cerebri media der rechten, nicht dominanten Hemisphäre",
      "D": "A. basilaris mit Beteiligung der Brücke"
    },
    "answer": "C",
    "explanation": "Gesicht und Arm betonte Lähmung mit Vernachlässigung der linken Seite sprechen für einen Mediainfarkt rechts. Die Anteriorischämie betrifft vor allem das Bein.",
    "id": 432
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient hat plötzlich einen Gesichtsfeldausfall nach rechts bei erhaltener Sensomotorik und intakter Sprache. Welches Gefäßgebiet ist betroffen?",
    "options": {
      "A": "A. cerebri media links mit Infarkt im Frontallappen",
      "B": "A. cerebri posterior links mit Infarkt im Okzipitallappen",
      "C": "A. cerebri anterior links mit Infarkt im Marklager",
      "D": "A. carotis interna rechts mit Amaurosis fugax"
    },
    "answer": "B",
    "explanation": "Der Okzipitallappen mit der Sehrinde wird von der A. cerebri posterior versorgt. Ein Ausfall führt zur homonymen Hemianopsie zur Gegenseite.",
    "id": 433
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 58-Jähriger hat akut Schwindel, Schluckstörung, Horner-Syndrom rechts, rechts gestörtes Temperaturempfinden im Gesicht und links am Körper. Welcher Infarkt liegt vor?",
    "options": {
      "A": "Dorsolateraler Medulla-oblongata-Infarkt (Wallenberg-Syndrom)",
      "B": "Thalamusinfarkt mit Déjerine-Roussy-Syndrom",
      "C": "Mediainfarkt mit Aphasie und Gesichtsfeldausfall",
      "D": "Kapselinfarkt mit rein motorischer Halbseitenlähmung der Gegenseite"
    },
    "answer": "A",
    "explanation": "Die gekreuzte dissoziierte Sensibilitätsstörung mit Horner-Syndrom und Schluckstörung ist typisch für das Wallenberg-Syndrom bei Verschluss der A. cerebelli inferior posterior oder der A. vertebralis.",
    "id": 434
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient entwickelt über Stunden Kopfschmerz, Doppelbilder, Vigilanzminderung und Tetraparese, ist aber ansprechbar und kann nur die Augen bewegen. Welche Ursache kommt in Frage?",
    "options": {
      "A": "Basilaristhrombose mit Hirnstamminfarkt, der Locked-in-Zustand droht",
      "B": "Subduralhämatom links mit Mittellinienverlagerung",
      "C": "Hypoglykämie mit rasch reversibler Halbseitensymptomatik und Schwitzen",
      "D": "Normaldruckhydrozephalus mit Gangataxie"
    },
    "answer": "A",
    "explanation": "Ein Basilarisverschluss führt zu Hirnstammausfällen, bei Beteiligung der Brücke zu Tetraparese mit erhaltenen vertikalen Augenbewegungen. Eine frühe Rekanalisation ist entscheidend.",
    "id": 435
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Warum wird vor der ersten oralen Gabe von Medikamenten oder Nahrung bei akutem Schlaganfall ein Schlucktest durchgeführt?",
    "options": {
      "A": "Zur Messung des Hirndrucks über die Schluckbewegung",
      "B": "Zur Bestimmung des Blutzuckers aus dem Speichel",
      "C": "Zur Vermeidung einer Aspiration und der folgenden Pneumonie",
      "D": "Zur Erkennung eines Vorhofflimmerns am unregelmäßigen Pulsverhalten"
    },
    "answer": "C",
    "explanation": "Dysphagie ist häufig und führt zu Aspirationspneumonien. Ein Screening am Anfang schützt die Betroffenen, bis eine genauere Diagnostik möglich ist.",
    "id": 436
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche allgemeine Maßnahme gehört zur Behandlung auf der Stroke Unit?",
    "options": {
      "A": "Gabe von Glukose-Lösung zur Hirnprotektion bei allen Patienten mit Schlaganfall",
      "B": "Gabe von Sauerstoff auch bei Patienten mit normaler Sättigung",
      "C": "Überwachung von Blutdruck, Blutzucker, Temperatur und Sauerstoffsättigung, Fieber wird gesenkt",
      "D": "Rasche Blutdrucksenkung auf Normalwerte auch ohne Lyse"
    },
    "answer": "C",
    "explanation": "Auf der Stroke Unit werden Vitalparameter eng kontrolliert. Sauerstoff erhält nur, wer hypoxisch ist. Hyperglykämie und Fieber verschlechtern das Ergebnis und werden behandelt.",
    "id": 437
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 52-jährige Patientin hat einen großen Mediainfarkt mit zunehmender Bewusstseinstrübung und Mittellinienverlagerung am zweiten Tag. Was ist angezeigt?",
    "options": {
      "A": "Dekompressive Hemikraniektomie innerhalb von 48 Stunden bei fehlender Kontraindikation",
      "B": "Abwarten, da Hirnödeme nach dem dritten Tag spontan zurückgehen",
      "C": "Erneute Lyse zur Auflösung des Gerinnsels bei Schwellung",
      "D": "Mannitol als Dauerinfusion über mehrere Wochen anstelle einer operativen Entlastung des Schädels"
    },
    "answer": "A",
    "explanation": "Beim malignen Mediainfarkt senkt die frühe Hemikraniektomie bei jüngeren Patienten die Sterblichkeit. Osmotherapie überbrückt nur kurz, eine zweite Lyse behebt das Ödem nicht.",
    "id": 438
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 60-Jähriger mit leichtem Schlaganfall (NIHSS 3) ohne Lyse-Indikation wird aufgenommen. Welche Prophylaxe hat sich in den ersten Wochen bewährt?",
    "options": {
      "A": "Duale Plättchenhemmung mit ASS und Clopidogrel für 21 Tage, danach Monotherapie",
      "B": "Phenprocoumon mit INR 2 bis 3 für drei Monate",
      "C": "Duale Plättchenhemmung mit ASS und Clopidogrel als Dauertherapie über mehrere Jahre hinweg",
      "D": "Heparin in therapeutischer Dosis über 14 Tage"
    },
    "answer": "A",
    "explanation": "Bei leichtem Schlaganfall oder Hochrisiko-TIA senkt eine kurze duale Therapie das Rezidivrisiko. Längere Gabe erhöht vor allem das Blutungsrisiko.",
    "id": 439
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Bei Vorhofflimmern und mittelschwerem Schlaganfall soll ein direktes orales Antikoagulans begonnen werden. Wann ist der Beginn nach aktueller Datenlage vertretbar?",
    "options": {
      "A": "Erst nach zwölf Wochen, wenn der Infarkt ausgeheilt ist",
      "B": "Am gleichen Tag mit therapeutischer Heparinisierung, unabhängig von der Infarktgröße",
      "C": "Gar nicht, da ASS bei Vorhofflimmern gleichwertig ist",
      "D": "Früh, meist innerhalb weniger Tage, und nach Infarktgröße abgestimmt"
    },
    "answer": "D",
    "explanation": "Aktuelle Studien sprechen für einen frühen Beginn bei vertretbarem Blutungsrisiko. Sehr große Infarkte werden vorsichtiger behandelt. ASS ersetzt keine Antikoagulation.",
    "id": 440
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient wird mit Aphasie und Hemiparese aus dem Schlaf aufgewacht gefunden, der Beginn ist unbekannt. Das MRT zeigt eine Diffusionsstörung ohne FLAIR-Signal. Was bedeutet dies?",
    "options": {
      "A": "Der Infarkt ist wahrscheinlich jünger als 4,5 Stunden, eine Lyse kann erwogen werden",
      "B": "Es handelt sich um eine Entzündung, die Antibiotika erfordert",
      "C": "Der Infarkt ist älter als 24 Stunden, daher ist eine Lyse nicht mehr möglich",
      "D": "Es liegt eine Blutung vor, die Gerinnung muss antagonisiert werden"
    },
    "answer": "A",
    "explanation": "Eine Diffusionsstörung ohne FLAIR-Korrelat spricht für einen frühen Infarkt. Dieses Mismatch erlaubt bei unbekanntem Beginn die Lyse.",
    "id": 441
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine Patientin unter ACE-Hemmer entwickelt 30 Minuten nach Lysebeginn eine Schwellung von Zunge und Lippe. Was ist zu tun?",
    "options": {
      "A": "Lyse stoppen, Angioödem mit Steroid und Antihistaminikum behandeln, Atemweg sichern",
      "B": "Adrenalin subkutan als einzige Maßnahme ohne Atemwegsmanagement und ohne Unterbrechung der Lyse",
      "C": "Zunächst Heparin geben und die Schwellung beobachten",
      "D": "Lyse zügig fortsetzen, da das Angioödem harmlos ist"
    },
    "answer": "A",
    "explanation": "Ein Angioödem ist eine bekannte Komplikation der Lyse bei ACE-Hemmer-Einnahme. Die Infusion wird unterbrochen, die Atemwege werden gesichert und Medikamente gegeben.",
    "id": 442
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Nach Lysebeginn verschlechtert sich ein Patient akut mit Kopfschmerz, Erbrechen und Vigilanzminderung. Was ist zu tun?",
    "options": {
      "A": "Lyse mit halber Geschwindigkeit fortsetzen und den Patienten neurologisch engmaschig beobachten",
      "B": "ASS rektal verabreichen und das CT am Folgetag planen",
      "C": "Heparin als Bolus geben, um das Gerinnsel zu halten",
      "D": "Lyse stoppen, sofort CT durchführen und bei Blutung die Gerinnung gezielt antagonisieren"
    },
    "answer": "D",
    "explanation": "Eine symptomatische intrazerebrale Blutung ist die gefürchtete Komplikation. Infusion stoppen, Bildgebung sofort, danach Gabe von Kryopräzipitat oder Tranexamsäure nach Lokalstandard.",
    "id": 443
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 34-jährige Frau entwickelt nach einem Fahrradsturz mit Nackentrauma einseitigen Halsschmerz, Horner-Syndrom und Hemiparese. Welche Ursache liegt nahe?",
    "options": {
      "A": "Multiple Sklerose mit akutem Schub",
      "B": "Mikroangiopathischer Infarkt bei Hypertonie",
      "C": "Dissektion der A. carotis interna mit embolischem Infarkt",
      "D": "Kardioembolischer Infarkt bei bekanntem Vorhofflimmern ohne Antikoagulation"
    },
    "answer": "C",
    "explanation": "Bei jungen Patienten nach Trauma sind Dissektionen eine häufige Ursache. Die Trias aus Hals- oder Kopfschmerz, Horner-Syndrom und Hirnischämie ist typisch.",
    "id": 444
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 30-jährige Frau unter Kontrazeptiva hat Kopfschmerzen und einen fokalen Anfall, das MRT zeigt eine Sinusvenenthrombose mit kleiner Einblutung. Welche Therapie ist richtig?",
    "options": {
      "A": "Systemische Lyse mit Alteplase zur Auflösung des Thrombus",
      "B": "Keine Antikoagulation wegen der Blutung, es folgt zunächst Beobachtung",
      "C": "Antikoagulation mit Heparin, die kleine Blutung ist keine absolute Gegenanzeige",
      "D": "Thrombozytenaggregationshemmung mit ASS als Therapie der Wahl"
    },
    "answer": "C",
    "explanation": "Die Behandlung der Sinusvenenthrombose besteht in Antikoagulation, selbst bei kleinen venösen Einblutungen. Eine Lyse ist nicht Standard, ASS reicht nicht.",
    "id": 445
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 80-jähriger Patient unter Antikoagulation hat seit Wochen zunehmende Verwirrtheit und Kopfschmerz nach einem Sturz. Was zeigt das CT am wahrscheinlichsten?",
    "options": {
      "A": "Ein chronisches subdurales Hämatom, das operativ entlastet wird",
      "B": "Ein epidurales Hämatom mit freiem Intervall nach Trauma",
      "C": "Einen frischen ischämischen Infarkt der A. cerebri media",
      "D": "Eine Subarachnoidalblutung mit Sternfigur in den basalen Zisternen"
    },
    "answer": "A",
    "explanation": "Brückenvenen reißen bei Älteren und Antikoagulierten leicht, das Hämatom wächst über Wochen. Behandelt wird mit Bohrlochtrepanation und Drainage.",
    "id": 446
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Nach einem Schlag auf die Schläfe war ein Jugendlicher kurz bewusstlos, wurde wach und trübt nach zwei Stunden erneut ein. Welche Verletzung liegt vor?",
    "options": {
      "A": "Chronisches Subduralhämatom durch Brückenvenenriss, konservative Therapie mit Kontrolle",
      "B": "Epidurales Hämatom durch Einriss der A. meningea media, rasche Entlastung",
      "C": "Einfache Gehirnerschütterung ohne Therapiebedarf",
      "D": "Subarachnoidalblutung durch Aneurysma mit Nimodipin"
    },
    "answer": "B",
    "explanation": "Das freie Intervall mit sekundärer Verschlechterung und die Schläfenregion sprechen für eine arterielle epidurale Blutung. Sie verlangt eine rasche operative Entlastung.",
    "id": 447
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 9-jähriges Kind zeigt mehrmals täglich 10 Sekunden dauernde Bewusstseinspausen mit Starren. Welche Therapie ist geeignet?",
    "options": {
      "A": "Carbamazepin als Mittel der ersten Wahl bei Absencen",
      "B": "Schlafentzug als Therapie ohne Medikamente",
      "C": "Phenytoin als Dauertherapie bei Absencen",
      "D": "Ethosuximid oder Valproat bei Absence-Epilepsie"
    },
    "answer": "D",
    "explanation": "Absencen sind generalisierte Anfälle mit 3-Hertz-Spike-Wave-Komplexen. Carbamazepin und Phenytoin können sie verstärken.",
    "id": 448
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Wodurch lässt sich ein epileptischer Anfall von einer Synkope am ehesten unterscheiden?",
    "options": {
      "A": "Durch kurze Bewusstlosigkeit mit sofortiger Orientierung nach dem Hinlegen und Erholung",
      "B": "Durch Blässe, Schwitzen und Übelkeit unmittelbar vor dem Sturz",
      "C": "Durch Auslösung beim Aufstehen aus dem Liegen mit Blutdruckabfall",
      "D": "Durch Zungenbiss seitlich, postiktale Verwirrtheit und längere Bewusstlosigkeit"
    },
    "answer": "D",
    "explanation": "Zungenbiss an der Seite, Verwirrtheit nach dem Ereignis und längere Dauer sprechen für einen Anfall. Blässe, Schwitzen und schnelle Erholung sind typisch für eine Synkope.",
    "id": 449
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Nach einem fokalen Anfall hat ein Patient für zwei Stunden eine Schwäche des rechten Arms, die dann verschwindet. Wie wird dies bezeichnet?",
    "options": {
      "A": "Guillain-Barré-Syndrom mit Immunglobulinen",
      "B": "Todd-Parese als vorübergehende postiktale Lähmung",
      "C": "Transitorische ischämische Attacke, die mit Lyse behandelt wird",
      "D": "Myasthene Krise mit Pyridostigmin"
    },
    "answer": "B",
    "explanation": "Eine postiktale Lähmung bildet sich innerhalb von Stunden zurück. Sie darf nicht mit einer TIA verwechselt werden, bei der kein Anfall vorausgeht.",
    "id": 450
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient mit Alkoholabhängigkeit hat am zweiten Tag der Abstinenz einen generalisierten Anfall. Was ist die richtige Therapie?",
    "options": {
      "A": "Haloperidol zur Dämpfung der Unruhe",
      "B": "Phenytoin als Dauertherapie zur Anfallsprophylaxe",
      "C": "Benzodiazepin oder Clomethiazol zur Entzugsbehandlung und Thiamin-Gabe",
      "D": "Carbamazepin als Monotherapie nach dem ersten Anfall im Entzug"
    },
    "answer": "C",
    "explanation": "Entzugsanfälle sind provozierte Anfälle und werden mit Benzodiazepinen behandelt, Thiamin beugt der Wernicke-Enzephalopathie vor. Haloperidol senkt die Anfallsschwelle.",
    "id": 451
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient öffnet die Augen auf Schmerzreiz, äußert unverständliche Laute und zeigt auf Schmerz eine abnorme Beugesynergie. Welchen GCS-Wert hat er?",
    "options": {
      "A": "9 Punkte (Augen 3, verbal 3, motorisch 3)",
      "B": "7 Punkte (Augen 2, verbal 2, motorisch 3)",
      "C": "11 Punkte (Augen 3, verbal 4, motorisch 4)",
      "D": "5 Punkte (Augen 1, verbal 2, motorisch 2)"
    },
    "answer": "B",
    "explanation": "Augenöffnen auf Schmerz ergibt 2, unverständliche Laute 2 und abnorme Beugung auf Schmerz 3 Punkte. Das macht 7 Punkte, eine schwere Bewusstseinsstörung.",
    "id": 452
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 74-Jährige hat neu aufgetretenen Kopfschmerz an der Schläfe, Schmerz beim Kauen und eine BSG von 90 mm in der ersten Stunde. Was ist zu tun?",
    "options": {
      "A": "Zunächst die Biopsie abwarten und danach entscheiden, ob Prednisolon überhaupt gegeben wird",
      "B": "Antibiotika gegen Staphylokokken verordnen",
      "C": "Sofort hochdosiert Prednisolon beginnen und die Biopsie der A. temporalis veranlassen",
      "D": "Ibuprofen verordnen und die Beschwerden kontrollieren"
    },
    "answer": "C",
    "explanation": "Bei Verdacht auf Riesenzellarteriitis droht Erblindung. Daher beginnt die Steroidtherapie sofort, die Biopsie folgt innerhalb von Tagen, da der Befund durch die Therapie nicht sofort verloren geht.",
    "id": 453
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 64-Jähriger hat einschießende Schmerzattacken im Wangenbereich, ausgelöst durch Kauen oder Berührung. Welche Therapie ist Mittel der ersten Wahl?",
    "options": {
      "A": "Morphin retardiert in steigender Dosis",
      "B": "Carbamazepin in einschleichender Dosierung",
      "C": "Prednisolon als Stoßtherapie über fünf Tage",
      "D": "Sumatriptan subkutan bei Attacken"
    },
    "answer": "B",
    "explanation": "Die Beschreibung passt zur Trigeminusneuralgie. Carbamazepin wirkt hier am besten. Triptane und Opioide sind nicht wirksam.",
    "id": 454
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 30-jährige Frau hat ein neues Sehen mit Schmerzen bei Augenbewegung, das MRT zeigt entzündliche Marklagerläsionen. Welche akute Therapie wird empfohlen?",
    "options": {
      "A": "Methylprednisolon 1000 mg intravenös täglich über drei bis fünf Tage",
      "B": "Interferon beta als Notfallgabe am ersten Tag",
      "C": "Alteplase intravenös nach Gewicht",
      "D": "Antibiotische Therapie mit Ceftriaxon über zwei Wochen bei Verdacht auf Borreliose"
    },
    "answer": "A",
    "explanation": "Die Retrobulbärneuritis ist häufig das erste Zeichen einer Multiplen Sklerose. Schübe werden mit hochdosierten Steroiden behandelt.",
    "id": 455
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 62-Jähriger hat progrediente Schwäche der Hände mit Muskelfaszikulationen, Schluckstörung und gesteigerten Reflexen. Welche Diagnose und Therapie passen?",
    "options": {
      "A": "Myasthenia gravis, Pyridostigmin verbessert die Kraft",
      "B": "Amyotrophe Lateralsklerose, Riluzol verlängert das Überleben geringfügig",
      "C": "Multiple Sklerose, Interferon beta ist die Basistherapie",
      "D": "Guillain-Barré-Syndrom, Immunglobuline heilen die Erkrankung nach wenigen Tagen"
    },
    "answer": "B",
    "explanation": "Kombination aus Zeichen des ersten und des zweiten Motoneurons ohne Sensibilitätsstörung spricht für ALS. Riluzol verlängert das Überleben um wenige Monate.",
    "id": 456
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 60-jähriger Raucher hat proximale Beinschwäche, trockenen Mund und eine Besserung der Kraft nach wiederholter Muskelanspannung. Wonach ist zu suchen?",
    "options": {
      "A": "Nach einem kleinzelligen Bronchialkarzinom bei Lambert-Eaton-Syndrom",
      "B": "Nach einem Thymom bei Myasthenia gravis",
      "C": "Nach einer Borrelieninfektion bei Neuroborreliose",
      "D": "Nach einem Vitamin-B12-Mangel bei funikulärer Myelose der Hinterstränge"
    },
    "answer": "A",
    "explanation": "Bei Lambert-Eaton bessert sich die Kraft unter Belastung, im Gegensatz zur Myasthenie. Das Syndrom ist oft paraneoplastisch mit kleinzelligem Bronchialkarzinom.",
    "id": 457
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 45-Jähriger hat Fieber, Wesensänderung und einen fokalen Anfall, das MRT zeigt Läsionen im Temporallappen. Welche Therapie wird sofort begonnen?",
    "options": {
      "A": "Ceftriaxon als Monotherapie bis zum Ergebnis der Kultur",
      "B": "Aciclovir intravenös, noch vor dem Ergebnis der Liquor-PCR",
      "C": "Prednisolon hochdosiert zur Behandlung einer Autoimmunenzephalitis",
      "D": "Levetiracetam zur Anfallskontrolle bei abwartendem Vorgehen"
    },
    "answer": "B",
    "explanation": "Die Herpes-simplex-Enzephalitis hat unbehandelt eine hohe Sterblichkeit. Aciclovir 10 mg/kg alle 8 Stunden wird bei Verdacht sofort begonnen, die PCR bestätigt später.",
    "id": 458
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Nach einem Zeckenstich tritt eine beidseitige Fazialisparese mit lymphozytärer Pleozytose im Liquor auf. Welche Therapie ist indiziert?",
    "options": {
      "A": "Ceftriaxon intravenös über etwa 14 Tage bei Neuroborreliose",
      "B": "Abwarten, da die Parese spontan abklingt",
      "C": "Aciclovir intravenös über 21 Tage",
      "D": "Prednisolon als Monotherapie über sechs Wochen ohne Antibiotikum"
    },
    "answer": "A",
    "explanation": "Eine Neuroborreliose mit Hirnnervenbeteiligung wird antibiotisch behandelt, bevorzugt mit Ceftriaxon oder Doxycyclin. Steroide allein sind nicht ausreichend.",
    "id": 459
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein 62-Jähriger hat rasch fortschreitende Demenz, Myoklonien und im EEG periodische scharfe Wellenkomplexe. Welche Erkrankung ist wahrscheinlich?",
    "options": {
      "A": "Alzheimer-Demenz, behandelbar durch Memantin mit guter Aussicht auf Heilung",
      "B": "Normaldruckhydrozephalus, behandelbar durch einen Shunt",
      "C": "Vitamin-B12-Mangel, behandelbar durch Substitution",
      "D": "Creutzfeldt-Jakob-Krankheit, eine Prionenerkrankung ohne kausale Therapie"
    },
    "answer": "D",
    "explanation": "Schnelle Demenz, Myoklonien und periodische Komplexe weisen auf eine Prionenerkrankung hin. Eine ursächliche Therapie gibt es nicht.",
    "id": 460
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient nach Schädel-Hirn-Trauma hat eine weite, lichtstarre linke Pupille und eine zunehmende Bewusstseinstrübung. Was bedeutet das?",
    "options": {
      "A": "Normaler Befund nach Trauma, Kontrolle in 24 Stunden",
      "B": "Horner-Syndrom mit erwarteter Rückbildung",
      "C": "Drohende Einklemmung durch Druck auf den N. oculomotorius, sofort Hirndrucktherapie",
      "D": "Pupillenfunktionsstörung durch Opioide, daher Gabe von Naloxon und anschließende Kontrolle"
    },
    "answer": "C",
    "explanation": "Eine einseitig weite, lichtstarre Pupille ist ein Zeichen der transtentoriellen Einklemmung. Notfallmaßnahmen sind Oberkörperhochlagerung, Osmotherapie und rasche Entlastung.",
    "id": 461
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Eine 82-jährige Patientin ist nach einer Operation plötzlich schwankend wach, desorientiert und halluziniert, der Beginn war vor einem Tag. Welche Diagnose liegt nahe?",
    "options": {
      "A": "Delir, die Ursache wird gesucht und behandelt, zum Beispiel Infekt, Schmerz oder Medikamente",
      "B": "Normaldruckhydrozephalus, der operativ behandelt wird",
      "C": "Alzheimer-Demenz, die wegen des akuten Beginns sofort mit Donepezil behandelt wird",
      "D": "Parkinson-Syndrom, das mit Levodopa behandelt wird"
    },
    "answer": "A",
    "explanation": "Akut beginnende, fluktuierende Bewusstseinsstörung mit Aufmerksamkeitsdefizit ist ein Delir. Ursachen werden gesucht, Haloperidol kommt nur symptomatisch und kurz zum Einsatz.",
    "id": 462
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient nimmt Rivaroxaban, die letzte Einnahme war vor 20 Stunden, es besteht ein akuter Schlaganfall mit Verschluss eines großen Gefäßes. Was gilt?",
    "options": {
      "A": "Weder Lyse noch Thrombektomie sind möglich, es folgt eine konservative Therapie auf der Normalstation",
      "B": "Die Lyse ist nach Gabe des Antidots Idarucizumab sofort wieder möglich",
      "C": "Lyse wegen naher Einnahme meist nicht möglich, die Thrombektomie bleibt eine Option",
      "D": "Die Thrombektomie ist bei Antikoagulation untersagt"
    },
    "answer": "C",
    "explanation": "Innerhalb von etwa 48 Stunden nach einem Faktor-Xa-Hemmer wird die Lyse in der Regel nicht gegeben. Die mechanische Thrombektomie ist von der Antikoagulation unabhängig. Idarucizumab ist das Antidot von Dabigatran.",
    "id": 463
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Patient mit akutem Schlaganfall hat einen Blutzucker von 300 mg/dl. Wie wird vorgegangen?",
    "options": {
      "A": "Gabe von Glukose-Lösung zum Ausgleich des Energiestoffwechsels in der Penumbra des Infarkts",
      "B": "Keine Therapie, da Hyperglykämie neuroprotektiv ist",
      "C": "Blutzucker auf Normwerte unter 100 mg/dl rasch senken",
      "D": "Blutzucker mit Insulin behutsam in den Bereich von etwa 140 bis 180 mg/dl senken"
    },
    "answer": "D",
    "explanation": "Hyperglykämie verschlechtert das Ergebnis beim Schlaganfall. Ein Zielbereich um 140 bis 180 mg/dl wird empfohlen, Hypoglykämien müssen vermieden werden.",
    "id": 464
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Bei einem Schlaganfallpatienten steigt die Körpertemperatur auf 38,6 Grad Celsius. Was ist richtig?",
    "options": {
      "A": "Fieber ist günstig für die Penumbra und wird beobachtet",
      "B": "Fieber ist ein Zeichen der Lysewirkung und bedarf keiner weiteren Abklärung oder Therapie",
      "C": "Fieber wird mit Acetylsalicylsäure in hoher Dosis behandelt",
      "D": "Fieber ist ungünstig, Ursache suchen und Temperatur mit Paracetamol oder Kühlung senken"
    },
    "answer": "D",
    "explanation": "Erhöhte Temperatur vergrößert den Infarkt und steht für schlechtere Prognose. Infekte wie eine Aspirationspneumonie werden gesucht und behandelt.",
    "id": 465
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Vor einer Lumbalpunktion wird bei Verdacht auf Meningitis zuerst ein CT veranlasst. In welchem Fall ist dies angezeigt?",
    "options": {
      "A": "Bei einem Alter unter 18 Jahren",
      "B": "Bei Fieber und Kopfschmerz ohne weitere neurologische Auffälligkeiten und mit klarem Bewusstsein",
      "C": "Bei Nackensteifigkeit als einzigem Befund",
      "D": "Bei Bewusstseinsminderung, fokalem Defizit oder epileptischem Anfall als Zeichen erhöhten Hirndrucks"
    },
    "answer": "D",
    "explanation": "Zeichen eines Hirndrucks erhöhen das Einklemmungsrisiko bei der Punktion, daher wird vorher eine Bildgebung durchgeführt. Dies darf die Antibiotikagabe nicht verzögern.",
    "id": 466
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Status epilepticus bleibt nach Benzodiazepin und einem zweiten Antikonvulsivum bestehen. Was folgt?",
    "options": {
      "A": "Erneut dieselbe Benzodiazepin-Dosis in kurzen Abständen ohne weitere Eskalation der Therapie",
      "B": "Beobachtung bis zum spontanen Ende innerhalb von Stunden",
      "C": "Dauergabe von Pregabalin oral zur Anfallsunterdrückung",
      "D": "Intubation und Narkose, zum Beispiel mit Propofol, auf der Intensivstation"
    },
    "answer": "D",
    "explanation": "Beim refraktären Status epilepticus ist die Narkose mit EEG-Monitoring die dritte Stufe. Abwarten gefährdet das Gehirn durch anhaltende Krämpfe.",
    "id": 467
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welche Wirkung ist bei einer Dauertherapie mit Carbamazepin besonders zu kontrollieren?",
    "options": {
      "A": "Thrombozytose mit erhöhter Thromboseneigung und Blutdruckanstieg",
      "B": "Hyponatriämie sowie Interaktionen durch Enzyminduktion",
      "C": "Hypoglykämie mit Gewichtsabnahme",
      "D": "Hyperkaliämie und Enzymhemmung"
    },
    "answer": "B",
    "explanation": "Carbamazepin induziert Leberenzyme und kann ein SIADH mit Hyponatriämie verursachen. Natriumkontrollen sind daher sinnvoll.",
    "id": 468
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Ein Parkinson-Patient berichtet, dass die Wirkung jeder Levodopa-Dosis schon nach 2 Stunden nachlässt. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Dosisintervalle verkürzen oder einen COMT-Hemmer ergänzen",
      "B": "Levodopa absetzen, um die Rezeptoren zu schonen",
      "C": "Anticholinergika in hoher Dosis ergänzen",
      "D": "Metoclopramid zusätzlich zur Verbesserung der Aufnahme im Darm geben und beobachten"
    },
    "answer": "A",
    "explanation": "Das Nachlassen der Wirkung (Wearing-off) wird durch kürzere Intervalle oder Hemmer des Levodopa-Abbaus behandelt. Abruptes Absetzen kann eine akinetische Krise auslösen.",
    "id": 469
  },
  {
    "domain": "neurologie_schlaganfall",
    "question": "Welcher Liquorbefund ist beim Guillain-Barré-Syndrom typisch?",
    "options": {
      "A": "Lymphozytäre Pleozytose mit normalem Eiweiß und erhöhter Glukose",
      "B": "Hohe Zellzahl mit überwiegend Granulozyten und erniedrigter Glukose",
      "C": "Xanthochromer Überstand mit zahlreichen Erythrozyten in sämtlichen Röhrchen",
      "D": "Normale Zellzahl bei deutlich erhöhtem Eiweiß (zytoalbuminäre Dissoziation)"
    },
    "answer": "D",
    "explanation": "Beim Guillain-Barré-Syndrom steigt das Eiweiß im Liquor ohne Zellvermehrung, oft erst ab der zweiten Woche. Granulozyten sprechen für eine bakterielle Meningitis, Xanthochromie für eine Blutung.",
    "id": 470
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Eine 24-jährige Patientin klagt über Schmerzen, die periumbilikal begannen und nach 12 Stunden im rechten Unterbauch liegen. Es bestehen Übelkeit, Leukozyten 14.000/µl, CRP 60 mg/l, Druckschmerz am McBurney-Punkt und ein positives Blumberg-Zeichen. Die Sonografie zeigt eine nicht komprimierbare Appendix von 9 mm. Was ist der nächste Schritt?",
    "options": {
      "A": "Aufklärung und laparoskopische Appendektomie mit einmaliger perioperativer Antibiotikagabe",
      "B": "Nahrungskarenz und klinische Beobachtung über mehrere Tage ohne operative Planung oder Antibiotika",
      "C": "Koloskopie zur Klärung der Beschwerden und Entscheidung nach dem Befund",
      "D": "Elektive Appendektomie im Intervall nach drei Monaten bei bestehendem Befund"
    },
    "answer": "A",
    "explanation": "Klinik, Labor und Sonografie sichern die akute Appendizitis. Die Appendektomie ist die Standardtherapie, die Koloskopie ist im akuten Entzündungsstadium nicht indiziert und eine Verzögerung riskiert die Perforation.",
    "id": 471
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welches Merkmal gehört NICHT zum Alvarado-Score zur Einschätzung einer Appendizitis?",
    "options": {
      "A": "Positives Courvoisier-Zeichen bei tastbarer Gallenblase",
      "B": "Leukozytose über 10.000/µl im Blutbild",
      "C": "Wanderung des Schmerzes vom Nabel in den rechten Unterbauch",
      "D": "Linksverschiebung im Differenzialblutbild"
    },
    "answer": "A",
    "explanation": "Der Alvarado-Score umfasst Schmerzwanderung, Anorexie, Übelkeit, Druckschmerz rechts unten, Loslassschmerz, Temperaturerhöhung, Leukozytose und Linksverschiebung. Das Courvoisier-Zeichen gehört zur Diagnostik des distalen Gallengangverschlusses.",
    "id": 472
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wo liegt der McBurney-Punkt?",
    "options": {
      "A": "Auf der Nabel-Spina-Linie rechts an der Grenze vom mittleren zum äußeren Drittel",
      "B": "Auf der Verbindungslinie beider vorderer Darmbeinstachel an der Grenze vom rechten zum mittleren Drittel",
      "C": "In der Mitte der Strecke zwischen Nabel und Symphyse in der Medianlinie",
      "D": "Am Schnittpunkt von rechtem Rippenbogen und Medioklavikularlinie unterhalb der Leber"
    },
    "answer": "A",
    "explanation": "Der McBurney-Punkt liegt auf der Nabel-Spina-Linie rechts. Die Verbindungslinie beider Spinae trägt den Lanz-Punkt, der Schnittpunkt am Rippenbogen entspricht dem Murphy-Druckpunkt der Gallenblase.",
    "id": 473
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient gibt Schmerzen im rechten Unterbauch an, wenn der Untersucher das Kolon von links in Richtung Zökum ausstreicht. Wie heißt dieses Zeichen?",
    "options": {
      "A": "Courvoisier-Zeichen",
      "B": "Rovsing-Zeichen",
      "C": "Psoas-Zeichen",
      "D": "Murphy-Zeichen"
    },
    "answer": "B",
    "explanation": "Das Rovsing-Zeichen ist bei Appendizitis positiv. Das Murphy-Zeichen betrifft die Gallenblase, das Psoas-Zeichen entsteht bei Reizung des Muskels durch eine retrozökale Entzündung.",
    "id": 474
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Nach laparoskopischer Appendektomie bei unkomplizierter, nicht perforierter Appendizitis: Welche antibiotische Strategie ist leitliniengerecht?",
    "options": {
      "A": "Orale Antibiotikagabe über sieben Tage nach der Entlassung",
      "B": "Intravenöse Therapie über fünf Tage mit Cephalosporin und Metronidazol nach Operation",
      "C": "Einmalige perioperative Prophylaxe, die postoperativ nicht fortgeführt wird",
      "D": "Fortführung der Therapie bis zur Normalisierung des CRP-Wertes"
    },
    "answer": "C",
    "explanation": "Bei unkomplizierter Appendizitis reicht die perioperative Einmalgabe. Eine verlängerte Therapie bringt keinen Vorteil und fördert Resistenzen und Nebenwirkungen.",
    "id": 475
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Bei einem Patienten mit fünf Tagen Schmerz im rechten Unterbauch tastet man eine druckschmerzhafte Resistenz. Die Sonografie zeigt einen 6 cm großen perityphlitischen Abszess. Was ist sinnvoll?",
    "options": {
      "A": "Perkutane Drainage mit Antibiotikatherapie und spätere Intervall-Appendektomie",
      "B": "Notfall-Laparotomie mit rechtsseitiger Hemikolektomie am gleichen Tag",
      "C": "Gabe von Prokinetika und Abführmitteln zur Entlastung der Darmschlingen am Abend",
      "D": "Ambulante orale Antibiotikatherapie und Kontrolle nach zwei Wochen"
    },
    "answer": "A",
    "explanation": "Ein abgekapselter Abszess wird drainiert und antibiotisch behandelt. Eine Intervall-Appendektomie nach Abklingen der Entzündung kann das Rezidiv verhindern, die Hemikolektomie wäre übertrieben.",
    "id": 476
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welches klinische Zeichen spricht für eine akute Cholezystitis?",
    "options": {
      "A": "Schmerz im rechten Unterbauch beim Ausstreichen des Kolons",
      "B": "Loslassschmerz im linken Unterbauch bei Palpation der Sigmaschlinge und Fieber",
      "C": "Inspiratorischer Atemstopp bei Palpation unter dem rechten Rippenbogen",
      "D": "Schmerzhafte Hautrötung über dem Epigastrium beim Husten"
    },
    "answer": "C",
    "explanation": "Dies ist das Murphy-Zeichen: Durch die Atembewegung drückt sich die entzündete Gallenblase gegen die palpierende Hand. Die anderen Zeichen weisen auf Appendizitis oder Divertikulitis hin.",
    "id": 477
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein 52-jähriger Patient hat seit 36 Stunden Koliken im rechten Oberbauch, Fieber 38,6 °C, positives Murphy-Zeichen und eine verdickte Gallenblasenwand mit Steinen in der Sonografie. Kreislauf stabil. Welche Therapie ist am besten?",
    "options": {
      "A": "Antibiotika und frühe laparoskopische Cholezystektomie in den ersten Tagen",
      "B": "Ursodesoxycholsäure über sechs Monate mit anschließender Kontrolle",
      "C": "Intervall-Cholezystektomie nach drei Monaten ohne Akuttherapie",
      "D": "Stoßwellenlithotripsie der Gallensteine und Abwarten der Entzündungsrückbildung"
    },
    "answer": "A",
    "explanation": "Bei akuter Cholezystitis ist die frühe laparoskopische Cholezystektomie Standard, solange der Patient operabel ist. Eine verzögerte Operation führt zu mehr Komplikationen und Wiederaufnahmen.",
    "id": 478
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient hat Fieber mit Schüttelfrost, Ikterus und rechtsseitigen Oberbauchschmerzen. Sonografisch ist der Ductus choledochus auf 12 mm erweitert, ein Stein ist erkennbar. Was ist die richtige Maßnahme?",
    "options": {
      "A": "Gabe von Spasmolytika und Entlassung mit Kontrolle in einer Woche",
      "B": "Abwarten bis zum Abklingen des Ikterus und elektive Cholezystektomie in Wochen",
      "C": "Antibiotikagabe und zeitnahe ERCP mit Papillotomie und Steinextraktion",
      "D": "Gallenblasenpunktion durch die Haut ohne Darstellung der Gallenwege"
    },
    "answer": "C",
    "explanation": "Charcot-Trias aus Fieber, Ikterus und Schmerz bedeutet Cholangitis. Entlastung der Gallenwege per ERCP und Antibiotika sind notwendig, da sonst eine Sepsis droht.",
    "id": 479
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche beiden Zeichen ergänzen die Charcot-Trias zur Reynolds-Pentade bei schwerer Cholangitis?",
    "options": {
      "A": "Hypotonie und Bewusstseinsstörung",
      "B": "Übelkeit und Durchfall",
      "C": "Hautjucken und ungewollter Gewichtsverlust",
      "D": "Aszites und Splenomegalie"
    },
    "answer": "A",
    "explanation": "Die Reynolds-Pentade umfasst zusätzlich Schock und Verwirrtheit und zeigt die septische Verlaufsform an, die eine sofortige Gallengangdrainage erfordert.",
    "id": 480
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Eine 68-jährige Frau hat einen schmerzlosen Ikterus und eine tastbare, nicht druckschmerzhafte Gallenblase. Woran denken Sie in erster Linie?",
    "options": {
      "A": "Chronische Cholezystolithiasis mit Gallenblasenschrumpfung und Koliken",
      "B": "Akute Cholezystitis durch einen Zystikusstein",
      "C": "Akute Hepatitis A mit Cholestase",
      "D": "Pankreaskopfkarzinom mit Verschluss des distalen Gallengangs"
    },
    "answer": "D",
    "explanation": "Das Courvoisier-Zeichen beschreibt die gestaute, tastbare Gallenblase bei schmerzlosem Ikterus und verweist auf eine Tumorursache wie das Pankreaskopfkarzinom. Bei Steinleiden ist die Gallenblase meist geschrumpft.",
    "id": 481
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein 45-jähriger Mann hat eine symptomatische, reponible Leistenhernie rechts. Welche Aussage zur Therapie trifft zu?",
    "options": {
      "A": "Man wartet bis zur ersten Einklemmung und operiert dann im Notfall",
      "B": "Ein Bruchband ist die empfohlene Therapie und ersetzt bei Beschwerden die Operation",
      "C": "Die Naht des Bruchsacks ohne Netz bringt die geringste Rezidivrate",
      "D": "Die operative Versorgung mit Netz, offen nach Lichtenstein oder endoskopisch, ist Standard"
    },
    "answer": "D",
    "explanation": "Symptomatische Hernien werden mit Netzverstärkung operiert. Ein Bruchband behebt den Defekt nicht, und Nahtverfahren haben höhere Rezidivraten als Netzverfahren.",
    "id": 482
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient hat eine schmerzhafte, gerötete, nicht reponible Schwellung in der Leiste, galliges Erbrechen und Stuhlverhalt. Wie gehen Sie vor?",
    "options": {
      "A": "Mehrfache Taxis-Versuche in Sedierung, danach Entlassung bei Erfolg",
      "B": "Wärmeanwendung und Spasmolytika zur Lösung der Einklemmung",
      "C": "Analgetika und Wiedervorstellung nach 24 Stunden zur klinischen Verlaufskontrolle zu Hause",
      "D": "Notfalloperation mit Kontrolle der Darmvitalität und gegebenenfalls Resektion"
    },
    "answer": "D",
    "explanation": "Die inkarzerierte Hernie mit Ileus ist ein chirurgischer Notfall, da der Darm ischämisch werden kann. Wiederholte Reposition riskiert die Reposition devitalisierten Darms.",
    "id": 483
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Besonderheit zeichnet die Schenkelhernie aus?",
    "options": {
      "A": "Sie ist bei jungen Männern am häufigsten und selten eingeklemmt",
      "B": "Sie tritt oberhalb des Leistenbandes lateral der epigastrischen Gefäße durch den inneren Leistenring aus",
      "C": "Hohes Inkarzerationsrisiko, daher wird auch bei Beschwerdefreiheit die Operation empfohlen",
      "D": "Sie lässt sich gut durch ein Bruchband kompensieren und wird nicht operiert"
    },
    "answer": "C",
    "explanation": "Die Schenkelhernie tritt unterhalb des Leistenbandes durch den Schenkelkanal, betrifft vor allem ältere Frauen und klemmt häufig ein. Deshalb wird operiert.",
    "id": 484
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Eine 80-jährige Frau hat Erbrechen und Schmerzen, in der Leiste ist eine kleine Vorwölbung tastbar, Stuhlgang ist noch möglich. Es besteht eine Richter-Hernie. Was bedeutet das?",
    "options": {
      "A": "Die gesamte Darmschlinge ist in den Bruchsack verlagert und passiert nicht mehr",
      "B": "Nur ein Teil der Darmwand ist eingeklemmt, ein Ileus kann zunächst fehlen",
      "C": "Es liegt ein Bruch durch die Linea alba oberhalb des Nabels vor",
      "D": "Der Bruchsack enthält eine Harnblasenwand ohne Darmbeteiligung"
    },
    "answer": "B",
    "explanation": "Bei der Richter-Hernie ist nur die antimesenteriale Darmwand eingeklemmt. Die Passage bleibt zunächst erhalten, aber die Nekrose und Perforation sind möglich, daher besteht Operationsindikation.",
    "id": 485
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Am sechsten Tag nach Laparotomie entleert sich plötzlich klare, rosafarbene Flüssigkeit aus der Bauchwunde und Darmschlingen werden sichtbar. Was ist die richtige Erstmaßnahme?",
    "options": {
      "A": "Darmschlingen zurückdrücken, Verband anlegen und die Wunde am nächsten Tag kontrollieren lassen",
      "B": "Hautnaht in Lokalanästhesie auf der Station durchführen",
      "C": "Bauchbinde anlegen und konservativ weiterbehandeln bis zur Entlassung",
      "D": "Eingeweide mit feuchten sterilen Kompressen abdecken und Notfallrevision einleiten"
    },
    "answer": "D",
    "explanation": "Beim Platzbauch (Fasziendehiszenz) werden die Eingeweide steril feucht abgedeckt, der Patient wird nüchtern gehalten und notfallmäßig operativ versorgt. Rückverlagerung ohne OP-Bedingungen ist riskant.",
    "id": 486
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welcher Auskultationsbefund passt zu einem paralytischen Ileus?",
    "options": {
      "A": "Klingende, hochgestellte Darmgeräusche mit Rumpeln",
      "B": "Stille über allen Quadranten ohne hörbare Darmgeräusche",
      "C": "Gurgeln im Oberbauch, das bei Nahrungsaufnahme zunimmt",
      "D": "Verstärkte Peristaltik mit wellenförmigen Geräuschen und Koliken"
    },
    "answer": "B",
    "explanation": "Beim paralytischen Ileus ist die Peristaltik erloschen, es herrscht Totenstille. Klingende, hochgestellte Geräusche mit Koliken sprechen für einen mechanischen Ileus.",
    "id": 487
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient mit mehreren Voroperationen hat Koliken, Erbrechen und eine Auftreibung. Das CT zeigt einen Dünndarmileus ohne Perfusionsstörung, es besteht kein Peritonismus. Wie gehen Sie zunächst vor?",
    "options": {
      "A": "Ambulante Behandlung mit Ballaststoffen und Flüssigkeit",
      "B": "Magensonde, Volumen- und Elektrolytausgleich, Kontrolle und gegebenenfalls Gastrografin-Passage",
      "C": "Laparotomie ohne weitere Vorbereitung am gleichen Abend",
      "D": "Einlauf, Prokinetika und rascher Kostaufbau mit Abführmitteln zur Darmentleerung"
    },
    "answer": "B",
    "explanation": "Ein Briden-Ileus ohne Zeichen der Strangulation wird zunächst konservativ behandelt. Bei Peritonitis, Ischämiezeichen oder Verschlechterung ist die Operation nötig.",
    "id": 488
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welcher Befund im Röntgen-Thorax im Stehen weist auf eine Hohlorganperforation hin?",
    "options": {
      "A": "Streifige Verdichtungen in den Lungenunterfeldern",
      "B": "Sichelförmige Luftansammlung unter dem Zwerchfell",
      "C": "Spiegelbildung im Bereich beider Kostophrenikuswinkel",
      "D": "Verbreiterte Herzsilhouette mit Pleuraerguss"
    },
    "answer": "B",
    "explanation": "Freie intraperitoneale Luft sammelt sich im Stehen unter dem Zwerchfell. Sie ist ein Hinweis auf eine Perforation, etwa eines Ulkus.",
    "id": 489
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Im CT einer Patientin mit Fieber und linksseitigen Unterbauchschmerzen zeigt sich eine Sigmadivertikulitis mit 5 cm großem Abszess, Kreislauf stabil. Was ist der nächste Schritt?",
    "options": {
      "A": "Notfall-Hartmann-Operation ohne vorherige Drainage",
      "B": "Koloskopie am selben Tag zur Beurteilung der Divertikel und der Schleimhaut",
      "C": "Stationäre Antibiotikatherapie und CT-gesteuerte perkutane Drainage des Abszesses",
      "D": "Ambulante Behandlung mit Ballaststoffen und Probiotika"
    },
    "answer": "C",
    "explanation": "Größere Abszesse bei stabilem Patienten werden drainiert und antibiotisch behandelt. Die Koloskopie ist in der akuten Phase wegen des Perforationsrisikos kontraindiziert.",
    "id": 490
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Therapie ist bei Divertikulitis mit eitriger Peritonitis (Hinchey III) indiziert?",
    "options": {
      "A": "Perkutane Drainage mit anschließender Entlassung nach zwei Tagen",
      "B": "Notfall-Sigmaresektion, Hartmann-Situation oder Anastomose mit protektivem Stoma",
      "C": "Alleinige Antibiotikatherapie mit Nahrungskarenz über eine Woche und Verlaufskontrolle",
      "D": "Elektive Resektion nach sechs Monaten bei Beschwerdefreiheit"
    },
    "answer": "B",
    "explanation": "Eine diffuse Peritonitis erfordert die Herdsanierung durch Resektion des erkrankten Sigmas. Konservative Therapie genügt dabei nicht.",
    "id": 491
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Was bezeichnet die Hartmann-Operation?",
    "options": {
      "A": "Proktokolektomie mit ileoanalem Pouch und protektivem Stoma",
      "B": "Rechtsseitige Hemikolektomie mit ileokolischer Anastomose",
      "C": "Sigmaresektion mit endständigem Kolostoma und blind verschlossenem Rektumstumpf",
      "D": "Anlage eines doppelläufigen Ileostomas ohne Resektion des Kolons"
    },
    "answer": "C",
    "explanation": "Bei der Hartmann-Operation entfernt man das erkrankte Sigma, legt ein endständiges Stoma an und verschließt den Rektumstumpf. Eine spätere Rückverlagerung ist möglich.",
    "id": 492
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Rolle spielt das CEA beim kolorektalen Karzinom?",
    "options": {
      "A": "Beweisende Untersuchung zur Diagnosestellung",
      "B": "Marker zur Einteilung in Lynch-Syndrom und FAP",
      "C": "Screeningtest bei Gesunden ab dem 50. Lebensjahr in der Hausarztpraxis",
      "D": "Verlaufsmarker nach Resektion zur Früherkennung eines Rezidivs"
    },
    "answer": "D",
    "explanation": "CEA ist weder sensitiv noch spezifisch genug für Screening oder Diagnose, wird aber postoperativ zur Verlaufskontrolle genutzt. Die Diagnose stellt die Histologie.",
    "id": 493
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient hat ein Rektumkarzinom im mittleren Drittel, cT3 cN+, ohne Fernmetastasen. Welche Strategie ist leitliniengerecht?",
    "options": {
      "A": "Alleinige palliative Chemotherapie ohne operative Planung",
      "B": "Neoadjuvante Radio- oder Radiochemotherapie, danach totale mesorektale Exzision",
      "C": "Lokale Exzision per Schlinge mit Nachsorge in sechs Monaten",
      "D": "Primäre Operation ohne Vorbehandlung und adjuvante Chemotherapie nach Histologie"
    },
    "answer": "B",
    "explanation": "Beim lokal fortgeschrittenen Rektumkarzinom im unteren und mittleren Drittel senkt die neoadjuvante Therapie das Lokalrezidivrisiko. Die TME ist das chirurgische Standardverfahren.",
    "id": 494
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient hat ein Kolonkarzinom im UICC-Stadium III nach R0-Resektion. Welche Maßnahme ist indiziert?",
    "options": {
      "A": "Hormontherapie mit Tamoxifen über fünf Jahre",
      "B": "Beobachtung mit CEA-Kontrollen und Koloskopie nach einem Jahr ohne weitere Therapie",
      "C": "Adjuvante Chemotherapie mit Oxaliplatin und Fluoropyrimidin über drei bis sechs Monate",
      "D": "Adjuvante Radiotherapie des Beckens über fünf Wochen"
    },
    "answer": "C",
    "explanation": "Beim Stadium III (Lymphknotenbefall) verbessert die adjuvante Chemotherapie das Überleben. Die Bestrahlung ist beim Kolonkarzinom nicht Standard.",
    "id": 495
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Mutationen welcher Gene verursachen das Lynch-Syndrom (HNPCC)?",
    "options": {
      "A": "Das Gen für den Wachstumsfaktorrezeptor HER2",
      "B": "Das APC-Gen auf Chromosom 5",
      "C": "Mismatch-Reparatur-Gene wie MLH1 und MSH2",
      "D": "Das BRCA1-Gen auf Chromosom 17"
    },
    "answer": "C",
    "explanation": "Das Lynch-Syndrom beruht auf Defekten der DNA-Mismatch-Reparatur. APC-Mutationen verursachen die familiäre adenomatöse Polyposis.",
    "id": 496
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Maßnahme ist bei familiärer adenomatöser Polyposis (FAP) mit hunderten Adenomen im jungen Erwachsenenalter angezeigt?",
    "options": {
      "A": "Prophylaktische Kolektomie beziehungsweise Proktokolektomie",
      "B": "Ballaststoffreiche Ernährung mit Koloskopiekontrolle im Fünfjahresabstand",
      "C": "Jährliche Koloskopie mit Abtragung der größten Polypen und ohne Operation",
      "D": "Langzeitgabe von Acetylsalicylsäure statt Operation"
    },
    "answer": "A",
    "explanation": "Ohne Operation entsteht bei FAP praktisch sicher ein Karzinom. Eine prophylaktische Kolektomie im jungen Erwachsenenalter ist daher Standard.",
    "id": 497
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein resektables, lokal fortgeschrittenes Adenokarzinom des Magens (cT3) wird behandelt. Welches Konzept ist üblich?",
    "options": {
      "A": "Perioperative Chemotherapie nach FLOT-Schema und Gastrektomie mit D2-Lymphadenektomie",
      "B": "Strahlentherapie des Oberbauchs als Hauptbehandlung mit Verzicht auf Operation",
      "C": "Alleinige Chemotherapie ohne Resektion",
      "D": "Endoskopische Mukosaresektion als Standardverfahren"
    },
    "answer": "A",
    "explanation": "Fortgeschrittene resektable Magenkarzinome werden perioperativ chemotherapeutisch behandelt und radikal operiert. Die endoskopische Resektion ist frühen Mukosakarzinomen vorbehalten.",
    "id": 498
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient hat nach Magenresektion 20 Minuten nach dem Essen Schwäche, Schweißausbruch und Durchfall. Welche Ursache liegt vor?",
    "options": {
      "A": "Spätdumping durch überschießende Insulinsekretion mit Hypoglykämie",
      "B": "Frühdumping durch rasche Entleerung hyperosmolarer Nahrung in den Dünndarm",
      "C": "Anastomoseninsuffizienz mit Peritonitis",
      "D": "Afferent-Loop-Syndrom mit galligem Erbrechen"
    },
    "answer": "B",
    "explanation": "Das Frühdumping tritt 10 bis 30 Minuten nach der Mahlzeit durch osmotische Flüssigkeitsverschiebung und Hormonausschüttung auf. Spätdumping folgt nach ein bis drei Stunden mit Hypoglykämie.",
    "id": 499
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Operation ist bei resektablem Pankreaskopfkarzinom das Standardverfahren?",
    "options": {
      "A": "Totale Gastrektomie mit Roux-Y-Rekonstruktion",
      "B": "Hemihepatektomie rechts mit Gallenwegsdrainage und Rekonstruktion",
      "C": "Pankreaslinksresektion mit Splenektomie",
      "D": "Partielle Duodenopankreatektomie nach Kausch-Whipple, auch pyloruserhaltend"
    },
    "answer": "D",
    "explanation": "Beim Kopfkarzinom werden Pankreaskopf, Duodenum, distaler Gallengang und gegebenenfalls Magenanteil entfernt. Die Linksresektion gilt für Tumoren von Körper und Schwanz.",
    "id": 500
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Nach der revidierten Atlanta-Klassifikation gilt eine akute Pankreatitis als schwer, wenn welches Kriterium erfüllt ist?",
    "options": {
      "A": "Entwicklung einer Pseudozyste nach vier Wochen ohne Organversagen",
      "B": "Nachweis von Gallensteinen als Ursache der Entzündung",
      "C": "Persistierendes Organversagen über mehr als 48 Stunden",
      "D": "Lipasewert über dem Dreifachen der Norm bei Aufnahme"
    },
    "answer": "C",
    "explanation": "Die Schwere richtet sich nach dem Organversagen und lokalen Komplikationen, nicht nach der Lipasehöhe. Persistierendes Organversagen über 48 Stunden definiert die schwere Verlaufsform.",
    "id": 501
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Bei einem Patienten mit nekrotisierender Pankreatitis bestätigt das CT nach drei Wochen eine infizierte Nekrose mit Fieber und Sepsiszeichen. Was entspricht dem Step-up-Konzept?",
    "options": {
      "A": "Alleinige Gabe von Analgetika und Infusionen bis zur Besserung",
      "B": "Sofortige offene Nekrosektomie über eine Laparotomie ohne Vorbehandlung am ersten Tag",
      "C": "Entfernung der Bauchspeicheldrüse mit Duodenum am ersten Tag",
      "D": "Antibiotika, dann perkutane oder endoskopische Drainage und erst bei Bedarf Nekrosektomie"
    },
    "answer": "D",
    "explanation": "Das Step-up-Verfahren beginnt minimal-invasiv mit Drainage und eskaliert nur bei fehlender Besserung. Es senkt Komplikationen gegenüber der primären offenen Nekrosektomie.",
    "id": 502
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wann sollte bei leichter biliärer Pankreatitis die Cholezystektomie erfolgen?",
    "options": {
      "A": "Nach drei Monaten im Intervall ohne Sorge vor Rezidiven",
      "B": "Erst bei einem zweiten Schub der Pankreatitis nach der Entlassung",
      "C": "Gar nicht, da Ursodesoxycholsäure das Rezidiv sicher verhindert und die Steine auflöst",
      "D": "Im gleichen Aufenthalt, sobald die Entzündung abgeklungen ist"
    },
    "answer": "D",
    "explanation": "Bei leichter biliärer Pankreatitis wird die Gallenblase im selben Aufenthalt entfernt, weil das Rezidivrisiko innerhalb weniger Wochen hoch ist.",
    "id": 503
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein 60-jähriger Patient hat plötzlich starke Oberbauchschmerzen, einen brettharten Bauch und im Röntgen freie Luft unter dem Zwerchfell. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Gabe von Protonenpumpenhemmern und Kontrolle in zwei Tagen",
      "B": "Gastroskopie zur Beurteilung des Ulkus bei stabilem Kreislauf noch am gleichen Abend",
      "C": "Spasmolytika und orale Flüssigkeitszufuhr zur Beruhigung",
      "D": "Notfalloperation mit Übernähung des Ulkus, Lavage und Helicobacter-Diagnostik"
    },
    "answer": "D",
    "explanation": "Ulkusperforation mit Peritonitis ist ein chirurgischer Notfall. Endoskopie würde zusätzlich Luft einblasen und ist kontraindiziert.",
    "id": 504
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welcher Befund im Breischluck ist typisch für eine Achalasie?",
    "options": {
      "A": "Vogelschnabelartige Verengung des distalen Ösophagus mit Erweiterung oberhalb",
      "B": "Aussackung im Hypopharynx oberhalb des Ringknorpels mit Regurgitation",
      "C": "Korkenzieherartiges Bild ohne Erweiterung",
      "D": "Gleitende Verlagerung der Kardia in den Brustraum"
    },
    "answer": "A",
    "explanation": "Bei der Achalasie öffnet der untere Ösophagussphinkter nicht, der Ösophagus erweitert sich. Therapieoptionen sind Ballondilatation, Heller-Myotomie und POEM.",
    "id": 505
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient erbricht heftig und entwickelt danach retrosternale Schmerzen und ein Hautemphysem am Hals. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Mallory-Weiss-Läsion mit leichter Schleimhautblutung",
      "B": "Spontane Ösophagusruptur (Boerhaave-Syndrom)",
      "C": "Eosinophile Ösophagitis mit Bolusimpaktion",
      "D": "Zenker-Divertikel mit Regurgitation"
    },
    "answer": "B",
    "explanation": "Die Mackler-Trias aus Erbrechen, Thoraxschmerz und Hautemphysem weist auf die transmurale Ruptur hin. Sie erfordert rasche Diagnostik, Antibiotika und operative oder endoskopische Sanierung.",
    "id": 506
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Entstehung ist für das Adenokarzinom des distalen Ösophagus typisch?",
    "options": {
      "A": "Verätzung im Kindesalter mit Narbenstenose",
      "B": "Infektion mit Helicobacter pylori im Magenfundus",
      "C": "Barrett-Ösophagus als Folge chronischer Refluxkrankheit",
      "D": "Chronischer Alkohol- und Nikotinabusus als Hauptfaktor der Entstehung"
    },
    "answer": "C",
    "explanation": "Das Adenokarzinom entsteht meist auf dem Boden eines Barrett-Ösophagus. Alkohol und Rauchen sind die Hauptfaktoren des Plattenepithelkarzinoms.",
    "id": 507
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Was beschreibt die Fundoplikatio nach Nissen?",
    "options": {
      "A": "Verschluss des Hiatus durch Netzeinlage ohne Magenmanschette",
      "B": "Manschette aus dem Magenfundus um den distalen Ösophagus über 360 Grad",
      "C": "Durchtrennung des unteren Ösophagussphinkters in der Längsrichtung der Muskelschicht",
      "D": "Resektion des distalen Ösophagus mit Magenhochzug"
    },
    "answer": "B",
    "explanation": "Die Nissen-Fundoplikatio verstärkt den Verschlussmechanismus der Kardia und dient der Refluxtherapie, oft zusammen mit einer Hiatusraffung.",
    "id": 508
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Aussage zur paraösophagealen Hiatushernie (Typ III) ist richtig?",
    "options": {
      "A": "Sie entspricht der axialen Gleithernie und wird mit Protonenpumpenhemmern geheilt",
      "B": "Sie wird mit einer Bandage über dem Oberbauch und Gewichtsreduktion behandelt",
      "C": "Sie ist harmlos und wird durch Kontrollen beobachtet",
      "D": "Bei Symptomen besteht wegen Inkarzerations- und Volvulusgefahr eine Operationsindikation"
    },
    "answer": "D",
    "explanation": "Bei der paraösophagealen Hernie gleitet der Fundus neben dem Ösophagus in den Thorax. Es droht ein Magenvolvulus, daher wird symptomatisch operiert.",
    "id": 509
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Für welche Patienten sieht die S3-Leitlinie eine chirurgische Therapie der Adipositas vor?",
    "options": {
      "A": "BMI ab 50 bei bestehendem Diabetes mellitus Typ 2",
      "B": "BMI ab 30 ohne Vorbehandlung bei jungen Erwachsenen mit Wunsch nach Gewichtsabnahme",
      "C": "BMI ab 40 oder ab 35 mit relevanter Begleiterkrankung nach erfolglosem konservativem Versuch",
      "D": "BMI ab 27 bei Wunsch nach rascher Gewichtsabnahme"
    },
    "answer": "C",
    "explanation": "Die Indikation setzt einen BMI von mindestens 40 oder 35 mit Komorbidität und ausgeschöpfte konservative Maßnahmen voraus, zusätzlich eine interdisziplinäre Evaluation.",
    "id": 510
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Was kennzeichnet die Schlauchmagenbildung (Sleeve-Gastrektomie)?",
    "options": {
      "A": "Verbindung des Magens mit dem Ileum ohne Resektion",
      "B": "Einlage eines verstellbaren Bandes um den Magenfundus",
      "C": "Ausschaltung des Duodenums durch eine Y-förmige Dünndarmschlinge ohne Resektion",
      "D": "Resektion eines großen Teils des Magens entlang der großen Kurvatur"
    },
    "answer": "D",
    "explanation": "Beim Sleeve wird der Magen längs verkleinert, wodurch das Volumen sinkt und Appetithormone abnehmen. Der Roux-Y-Bypass schaltet zusätzlich Dünndarm aus.",
    "id": 511
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Impfungen sind nach einer Splenektomie besonders wichtig?",
    "options": {
      "A": "Masern, Röteln und Windpocken als Lebendimpfung vor der Operation",
      "B": "Hepatitis A, Gelbfieber und Tollwut",
      "C": "Pneumokokken, Meningokokken und Haemophilus influenzae Typ b",
      "D": "FSME, Typhus und Cholera"
    },
    "answer": "C",
    "explanation": "Nach Milzverlust droht das OPSI-Syndrom durch bekapselte Erreger. Die Impfungen sollen bei elektiver Operation möglichst zwei Wochen vorher erfolgen.",
    "id": 512
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient hat einen perianalen, fluktuierenden, stark schmerzhaften Abszess mit Fieber. Was ist die Therapie der Wahl?",
    "options": {
      "A": "Antibiotika über zehn Tage mit Sitzbädern",
      "B": "Inzision und Drainage in Narkose oder Lokalanästhesie",
      "C": "Warme Umschläge und Schmerzmittel bis zur spontanen Entleerung",
      "D": "Salbenverband mit entzündungshemmender Creme und Wundkontrolle"
    },
    "answer": "B",
    "explanation": "Ein abgekapselter Abszess heilt durch Eröffnung und Drainage. Antibiotika allein erreichen den Eiter nicht ausreichend.",
    "id": 513
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Aussage beschreibt Hämorrhoiden zweiten Grades nach Goligher?",
    "options": {
      "A": "Prolaps, der manuell zurückgeschoben werden muss",
      "B": "Prolaps beim Pressen mit spontaner Rückbildung",
      "C": "Irreponibler Prolaps mit Thrombosierung",
      "D": "Sichtbarkeit im Proktoskop ohne Prolaps"
    },
    "answer": "B",
    "explanation": "Grad I ist proktoskopisch sichtbar, Grad II prolabiert spontan reponibel, Grad III muss manuell reponiert werden, Grad IV bleibt irreponibel.",
    "id": 514
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Eine Patientin hat eine chronische Analfissur bei 6 Uhr in Steinschnittlage mit Sphinkterhypertonus. Welche konservative Therapie ist sinnvoll?",
    "options": {
      "A": "Topische Calciumkanalblocker oder Nitrate zur Senkung des Sphinktertonus",
      "B": "Gummibandligatur der Hämorrhoiden",
      "C": "Regelmäßige Einläufe mit Seifenlösung",
      "D": "Kortisonhaltige Salbe über mehrere Monate zur Entzündungshemmung"
    },
    "answer": "A",
    "explanation": "Der erhöhte Ruhedruck des Schließmuskels mindert die Durchblutung. Topische Calciumkanalblocker senken ihn, bei Versagen folgen Botulinumtoxin oder laterale Sphinkterotomie.",
    "id": 515
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Bei einer transsphinktären Analfistel mit chronischer Sekretion soll der Schließmuskel geschont werden. Welches Vorgehen ist üblich?",
    "options": {
      "A": "Dauerhafte Antibiotikagabe ohne operative Maßnahme",
      "B": "Verschluss durch Ligatur mit Silbernitrat",
      "C": "Komplette Durchtrennung des Schließmuskels in einer einzigen Sitzung ohne Schutzmaßnahmen",
      "D": "Einlage einer Fadendrainage (Seton) und später plastischer Verschluss"
    },
    "answer": "D",
    "explanation": "Bei höheren Fisteln gefährdet die Spaltung die Kontinenz. Das Seton drainiert, bis ein schonender Verschluss erfolgt.",
    "id": 516
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wie wird ein lokal begrenztes Plattenepithelkarzinom des Analkanals in der Regel behandelt?",
    "options": {
      "A": "Alleinige Strahlentherapie ohne Chemotherapie bei lokal begrenztem Stadium des Tumors",
      "B": "Abdominoperineale Rektumexstirpation als erste Maßnahme",
      "C": "Primäre Radiochemotherapie, zum Beispiel nach Nigro mit 5-Fluorouracil und Mitomycin",
      "D": "Alleinige adjuvante Hormontherapie nach lokaler Exzision"
    },
    "answer": "C",
    "explanation": "Die Radiochemotherapie erreicht hohe Heilungsraten und erhält den Schließmuskel. Die Operation bleibt dem Rezidiv oder Versagen vorbehalten.",
    "id": 517
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient mit schwerer Colitis ulcerosa entwickelt trotz Steroid- und Immunsuppressionstherapie ein toxisches Megakolon. Was ist angezeigt?",
    "options": {
      "A": "Verlängerung der Steroidtherapie um weitere zwei Wochen",
      "B": "Rektumexstirpation mit Anlage eines kontinenten Stomas als Wahleingriff",
      "C": "Koloskopische Dekompression mit anschließender Entlassung",
      "D": "Notfall-Kolektomie mit endständigem Ileostoma"
    },
    "answer": "D",
    "explanation": "Das therapierefraktäre toxische Megakolon droht zu perforieren und erfordert die Notfall-Kolektomie. Die Pouch-Anlage folgt später elektiv.",
    "id": 518
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welches chirurgische Prinzip gilt beim Morbus Crohn mit stenosierendem Befall?",
    "options": {
      "A": "Anlage eines ileoanalen Pouchs als Standardverfahren",
      "B": "Radikale Kolektomie mit weitem Sicherheitsabstand wie bei Karzinomen",
      "C": "Möglichst darmsparend operieren, zum Beispiel Strikturoplastik oder begrenzte Resektion",
      "D": "Resektion bis in die Lymphknotenstationen entlang der Mesenterialgefäße mit weitem Abstand"
    },
    "answer": "C",
    "explanation": "Der Morbus Crohn ist nicht durch Resektion heilbar und rezidiviert. Deshalb schont man Darmlänge, um ein Kurzdarmsyndrom zu vermeiden.",
    "id": 519
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Worauf ist bei einem Ileostoma besonders zu achten?",
    "options": {
      "A": "Der Stuhl ist geformt, Probleme der Haut treten nicht auf",
      "B": "Es liegt im linken Unterbauch und dient der Entlastung des Sigmas bei Divertikulitis",
      "C": "Es verursacht selten Elektrolytstörungen und die Haut bleibt unauffällig",
      "D": "Der Stuhl ist dünnflüssig und enzymreich, daher sind Hautschutz und Flüssigkeitsbilanz wichtig"
    },
    "answer": "D",
    "explanation": "Das Ileostoma sondert aggressiven Dünndarmstuhl ab und kann zu Dehydratation, Natriumverlust und Hautschäden führen.",
    "id": 520
  },
  {
    "domain": "viszeralchirurgie",
    "question": "In welchem Zeitfenster zeigt sich eine Anastomoseninsuffizienz nach Dickdarmresektion typischerweise?",
    "options": {
      "A": "Zwischen dem vierten und siebten postoperativen Tag",
      "B": "Etwa drei Wochen nach der Operation",
      "C": "Erst nach der Fadenentfernung in der zweiten bis dritten Woche",
      "D": "Am Operationstag noch im Aufwachraum"
    },
    "answer": "A",
    "explanation": "Typisch sind Fieber, Tachykardie, Schmerzen, CRP-Anstieg und trübes Drainagesekret zwischen dem vierten und siebten Tag.",
    "id": 521
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Am siebten Tag nach Hemikolektomie ist die Wunde gerötet, überwärmt und es entleert sich Eiter. Was ist die wichtigste Maßnahme?",
    "options": {
      "A": "Verband mit Antibiotikasalbe und weitere Beobachtung",
      "B": "Gabe von Kortison zur Entzündungshemmung",
      "C": "Wundöffnung, Spülung und offene Wundbehandlung",
      "D": "Zunähen der Wunde über eine Drainage"
    },
    "answer": "C",
    "explanation": "Bei Wundinfektion wird der Eiter durch Eröffnung entlastet. Antibiotika ergänzen nur bei Allgemeinzeichen.",
    "id": 522
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Maßnahme gehört zur perioperativen Thromboseprophylaxe bei größerer Bauchoperation?",
    "options": {
      "A": "Gabe von Acetylsalicylsäure als alleinige Prophylaxe über den Aufenthalt",
      "B": "Niedermolekulares Heparin subkutan, Kompression und Frühmobilisation",
      "C": "Strikte Bettruhe zur Schonung der Beinvenen",
      "D": "Gabe von Vitamin K nach der Operation"
    },
    "answer": "B",
    "explanation": "Bei hohem Risiko wird niedermolekulares Heparin mit mechanischen Maßnahmen und rascher Mobilisation kombiniert. Vitamin K fördert eher die Gerinnung.",
    "id": 523
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient hat eine schwere Allgemeinerkrankung, die seine Leistungsfähigkeit deutlich einschränkt, ohne dass sie lebensbedrohlich ist. Welche ASA-Klasse trifft zu?",
    "options": {
      "A": "ASA V",
      "B": "ASA IV (ständige Lebensbedrohung)",
      "C": "ASA I",
      "D": "ASA III"
    },
    "answer": "D",
    "explanation": "ASA I ist gesund, II leichte Systemerkrankung, III schwere Systemerkrankung mit Leistungseinschränkung, IV ständige Lebensbedrohung, V moribund.",
    "id": 524
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Nüchternheitsregel gilt vor einem elektiven Eingriff in Narkose bei Erwachsenen?",
    "options": {
      "A": "Feste Nahrung bis zwei Stunden, klare Flüssigkeit bis zehn Minuten vor dem Eingriff",
      "B": "Nahrungs- und Flüssigkeitskarenz ab 22 Uhr des Vortags ohne Ausnahme",
      "C": "Feste Nahrung bis zwölf Stunden, Flüssigkeit bis sechs Stunden vorher",
      "D": "Feste Nahrung bis sechs Stunden, klare Flüssigkeit bis zwei Stunden vorher"
    },
    "answer": "D",
    "explanation": "Aktuelle Empfehlungen erlauben feste Nahrung bis sechs Stunden und klare Flüssigkeiten bis zwei Stunden vor Narkosebeginn.",
    "id": 525
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient unter Phenprocoumon soll elektiv eine Hemikolektomie erhalten. Was ist richtig?",
    "options": {
      "A": "Phenprocoumon etwa eine Woche vorher absetzen und INR am Operationstag kontrollieren",
      "B": "Phenprocoumon bis zum Morgen der Operation in unveränderter Dosis weiter einnehmen und INR kontrollieren",
      "C": "Dosis verdoppeln, um die Gerinnung sicher zu hemmen",
      "D": "Phenprocoumon am Vortag der Operation absetzen und weiterarbeiten"
    },
    "answer": "A",
    "explanation": "Wegen der langen Halbwertszeit muss Phenprocoumon rechtzeitig abgesetzt werden. Bei hohem Thromboembolierisiko wird mit Heparin überbrückt.",
    "id": 526
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Maßnahme gehört zu den ERAS-Prinzipien?",
    "options": {
      "A": "Frühe Mobilisation, multimodale Analgesie und frühe orale Ernährung",
      "B": "Routinemäßige orthograde Darmspülung vor der Operation am Vortag",
      "C": "Bettruhe über drei Tage zur Erholung",
      "D": "Mehrtägige Nüchternheit mit rein parenteraler Ernährung nach der Operation"
    },
    "answer": "A",
    "explanation": "ERAS-Konzepte beschleunigen die Genesung durch kurze Nüchternheit, Kohlenhydratgetränk, opioidarme Schmerztherapie und schnelle Mobilisation.",
    "id": 527
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wie viel funktionsfähiges Restlebervolumen sollte nach einer Leberresektion bei gesunder Leber mindestens verbleiben?",
    "options": {
      "A": "Etwa 5 bis 10 Prozent",
      "B": "Etwa 85 bis 90 Prozent",
      "C": "Etwa 25 bis 30 Prozent",
      "D": "Etwa 60 bis 70 Prozent"
    },
    "answer": "C",
    "explanation": "Eine gesunde Leber toleriert Resektionen bis zu einem Restvolumen von etwa einem Viertel bis einem Drittel. Bei Zirrhose oder Chemotherapie ist mehr nötig.",
    "id": 528
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wo liegt ein Klatskin-Tumor?",
    "options": {
      "A": "Im Fundus der Gallenblase",
      "B": "An der Gabelung der Hauptgallengänge im Leberhilus",
      "C": "Im distalen Ductus choledochus an der Papille des Zwölffingerdarms",
      "D": "Im Ductus pancreaticus im Pankreasschwanz"
    },
    "answer": "B",
    "explanation": "Der Klatskin-Tumor ist ein perihiläres Cholangiokarzinom, das häufig mit Ikterus auffällt. Der distale Befall betrifft die Papillenregion.",
    "id": 529
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Bei der histologischen Untersuchung nach einer Cholezystektomie wird zufällig ein Gallenblasenkarzinom im Stadium pT1b gefunden. Was folgt?",
    "options": {
      "A": "Es bleibt bei der Entfernung, da die Gallenblase bereits entnommen wurde",
      "B": "Nachresektion mit Leberbettresektion und regionaler Lymphadenektomie",
      "C": "Radiotherapie des Oberbauchs als Standard",
      "D": "Alleinige Kontrolle des Tumormarkers CA 19-9 im Halbjahresabstand ohne Operation"
    },
    "answer": "B",
    "explanation": "Ab pT1b wird nachreseziert, weil das Karzinom die Muskularis erreicht und Lymphknoten sowie das Leberbett befallen sein können.",
    "id": 530
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein 74-jähriger Patient mit Vorhofflimmern hat plötzlich massive Bauchschmerzen, die in keinem Verhältnis zum weichen Abdomen stehen. Laktat 6 mmol/l. Welche Untersuchung ist vordringlich?",
    "options": {
      "A": "Sonografie der Gallenblase und Kontrolle in zwei Tagen",
      "B": "Röntgen-Abdomen im Liegen als Einzeluntersuchung",
      "C": "CT-Angiografie der Mesenterialgefäße",
      "D": "Koloskopie zur Beurteilung der Schleimhaut"
    },
    "answer": "C",
    "explanation": "Der Schmerz außerhalb des Befundes bei Embolierisiko spricht für eine akute Mesenterialischämie. Die CT-Angiografie sichert die Diagnose, da jede Verzögerung zur Darmnekrose führt.",
    "id": 531
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Befundkombination spricht für eine diffuse Peritonitis?",
    "options": {
      "A": "Brettharter Bauch, Loslassschmerz und fehlende Darmgeräusche",
      "B": "Schmerz bei Bewegung ohne Abwehrspannung und Fieber",
      "C": "Weicher Bauch, Druckschmerz im Epigastrium und lebhafte Darmgeräusche",
      "D": "Aufgetriebener Bauch mit tympanitischem Klopfschall und Stuhlgang"
    },
    "answer": "A",
    "explanation": "Reflexartige Abwehrspannung, Loslassschmerz und Darmstille zeigen die Peritonealreizung. Sie erfordert meist die operative Herdsanierung.",
    "id": 532
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient mit Peritonitis und Sepsiszeichen wird stabilisiert. Wann sollte die chirurgische Fokussanierung erfolgen?",
    "options": {
      "A": "Nach Abschluss der elektiven Untersuchungen in der folgenden Woche",
      "B": "Erst nach 48 Stunden Antibiotikatherapie und Besserung der Entzündungswerte",
      "C": "So rasch wie möglich, möglichst innerhalb von sechs bis zwölf Stunden",
      "D": "Innerhalb von drei bis vier Tagen, um den Kreislauf zu schonen"
    },
    "answer": "C",
    "explanation": "Die Herdsanierung gehört zu den wichtigsten Sepsismaßnahmen. Antibiotika allein genügen nicht, wenn die Quelle bestehen bleibt.",
    "id": 533
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein junger Mann hat einen schmerzhaften, fluktuierenden Abszess in der Rima ani bei bekanntem Sinus pilonidalis. Was ist indiziert?",
    "options": {
      "A": "Antibiotika und Kältepackungen über zwei Wochen",
      "B": "Lokale Laserepilation als alleinige Akuttherapie",
      "C": "Anlage eines protektiven Ileostomas bei Sepsis und Rezidivabszess",
      "D": "Inzision und Entlastung, später gegebenenfalls Exzision des Sinus"
    },
    "answer": "D",
    "explanation": "Der akute Abszess wird eröffnet. Die definitive Sanierung des Sinus erfolgt im beschwerdearmen Intervall.",
    "id": 534
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Eine 70-jährige Frau berichtet über Mundgeruch, Regurgitation unverdauter Speisen und Räuspern. Der Breischluck zeigt eine Aussackung im Hypopharynx. Um welches Divertikel handelt es sich?",
    "options": {
      "A": "Traktionsdivertikel in Höhe der Bifurkation",
      "B": "Zenker-Divertikel im Killian-Dreieck",
      "C": "Meckel-Divertikel im terminalen Ileum",
      "D": "Epiphrenisches Divertikel oberhalb des Zwerchfells"
    },
    "answer": "B",
    "explanation": "Das Zenker-Divertikel ist ein Pulsionsdivertikel an der Hinterwand zwischen den Anteilen des Schlundschnürers. Therapie ist die operative oder endoskopische Schwellendurchtrennung.",
    "id": 535
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient mit chronischer Pankreatitis hat therapierefraktäre Schmerzen und einen erweiterten Gang mit Steinen. Welcher Eingriff kommt infrage?",
    "options": {
      "A": "Cholezystektomie als alleinige Maßnahme",
      "B": "Drainageoperation (Partington-Rochelle) oder duodenumerhaltende Kopfresektion",
      "C": "Abdominoperineale Exstirpation mit endständigem Stoma wegen Rektumtumor",
      "D": "Fundoplikatio nach Nissen mit Hiatusplastik"
    },
    "answer": "B",
    "explanation": "Bei Gangerweiterung entlastet die Drainage, bei Kopfmassen kommt die Resektion nach Beger oder Frey infrage. Die Gallenblase ist hier nicht die Ursache.",
    "id": 536
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Eine symptomatische Pankreaspseudozyste von 8 cm drückt auf den Magen. Welche Therapie ist bevorzugt?",
    "options": {
      "A": "Endoskopische Zystogastrostomie mit transmuraler Drainage",
      "B": "Beobachtung ohne Eingriff trotz Kompressionsbeschwerden und Nahrungsunverträglichkeit",
      "C": "Radiotherapie der Zystenwand in fünf Fraktionen",
      "D": "Chemotherapie nach FLOT-Schema"
    },
    "answer": "A",
    "explanation": "Symptomatische Pseudozysten werden intern in den Magen drainiert. Beobachtung genügt nur bei Beschwerdefreiheit.",
    "id": 537
  },
  {
    "domain": "viszeralchirurgie",
    "question": "In der Histologie nach Appendektomie zeigt sich zufällig ein 0,8 cm großer neuroendokriner Tumor an der Appendixspitze. Was ist richtig?",
    "options": {
      "A": "Eine Strahlentherapie des Zökums ist Standard",
      "B": "Es folgt eine Chemotherapie nach FOLFOX über sechs Monate",
      "C": "Die Appendektomie ist bei Tumoren unter 1 cm ausreichend",
      "D": "Eine rechtsseitige Hemikolektomie ist bereits bei kleinen Tumoren nötig"
    },
    "answer": "C",
    "explanation": "Kleine Appendixtumoren sind meist durch die Appendektomie geheilt. Ab 2 cm oder bei Infiltration wird die Hemikolektomie erwogen.",
    "id": 538
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Bei einem 62-jährigen Mann wird ein 5 cm großer Magentumor entfernt. Die Histologie zeigt c-KIT-positive Spindelzellen. Was ist richtig?",
    "options": {
      "A": "Strahlentherapie des Magens als Standardverfahren und Verzicht auf eine Resektion",
      "B": "GIST: R0-Resektion ohne systematische Lymphadenektomie, bei hohem Risiko adjuvant Imatinib",
      "C": "Gastrektomie mit D2-Lymphadenektomie und FLOT-Chemotherapie",
      "D": "Palliative Therapie mit Kortison, da GIST nicht operabel sind"
    },
    "answer": "B",
    "explanation": "GIST metastasieren selten lymphogen, daher entfällt die Lymphadenektomie. Imatinib als Tyrosinkinasehemmer senkt das Rezidivrisiko bei hohem Risiko.",
    "id": 539
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Folge hat die Resektion des terminalen Ileums?",
    "options": {
      "A": "Vitamin-B12-Mangel und Gallensäureverlust-Diarrhö",
      "B": "Gesteigerte Fettresorption mit Übergewicht",
      "C": "Mangel an Eisen mit Hypochromie als wichtigste Folge",
      "D": "Hypokalzämie durch Verlust der Nebenschilddrüsen"
    },
    "answer": "A",
    "explanation": "Im terminalen Ileum werden Vitamin B12 und Gallensäuren resorbiert. Bei Verlust drohen Anämie und Diarrhö.",
    "id": 540
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Warum benötigen Patienten nach totaler Gastrektomie eine Vitamin-B12-Substitution?",
    "options": {
      "A": "Die Leber kann ohne den Magen Cobalamin nicht mehr speichern",
      "B": "Der Intrinsic Factor fehlt, daher ist die Aufnahme über den Darm gestört",
      "C": "Der Dünndarm verliert die Fähigkeit, Folsäure zu verwerten",
      "D": "Das Vitamin wird in der Magenschleimhaut verstoffwechselt und ausgeschieden"
    },
    "answer": "B",
    "explanation": "Der Intrinsic Factor aus den Belegzellen ist für die ileale Resorption von B12 nötig. Daher wird es lebenslang parenteral gegeben.",
    "id": 541
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wann werden Hautfäden nach einer medianen Laparotomie üblicherweise entfernt?",
    "options": {
      "A": "Bereits am dritten Tag nach der Operation",
      "B": "Etwa am zehnten bis vierzehnten postoperativen Tag",
      "C": "Gleich am Morgen des ersten Tages",
      "D": "Erst nach drei bis vier Wochen"
    },
    "answer": "B",
    "explanation": "Die Hautfäden der Bauchdecke werden nach etwa 10 bis 14 Tagen gezogen, sofern die Wundheilung ungestört ist.",
    "id": 542
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Am dritten Tag nach Kolonresektion besteht ein paralytischer Ileus ohne Zeichen einer Peritonitis. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Strenge Bettruhe und tägliche Neostigmingabe",
      "B": "Hochdruckeinlauf und Abführmittel in hoher Dosis über mehrere Tage",
      "C": "Kaliumausgleich, frühe Mobilisation und Reduktion von Opioiden",
      "D": "Relaparotomie am zweiten Tag zur Kontrolle"
    },
    "answer": "C",
    "explanation": "Der postoperative Ileus ist meist funktionell. Er bessert sich durch Elektrolytausgleich, Mobilisation und weniger Opioide.",
    "id": 543
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Eine Schwangere im zweiten Trimenon hat Schmerzen im rechten Mittel- bis Oberbauch bei Verdacht auf Appendizitis. Welche Aussage trifft zu?",
    "options": {
      "A": "Die Appendix bleibt an gleicher Stelle, ein CT mit Kontrastmittel ist die Methode der Wahl",
      "B": "Appendizitis kommt in der Schwangerschaft nicht vor, es handelt sich um Wehen",
      "C": "Eine Operation ist kontraindiziert, Antibiotika genügen bei der Form",
      "D": "Die Appendix wird vom Uterus nach oben verlagert, bei unklarer Sonografie ist ein MRT sinnvoll"
    },
    "answer": "D",
    "explanation": "Durch den wachsenden Uterus wandert der Schmerzpunkt nach kranial. Strahlenfreie Verfahren wie Sonografie und MRT werden bevorzugt.",
    "id": 544
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wo liegt ein Meckel-Divertikel typischerweise?",
    "options": {
      "A": "Im terminalen Ileum, 60 bis 100 cm oral der Bauhin-Klappe",
      "B": "Im Zökumpol nahe dem Abgang der Appendix",
      "C": "Im Duodenum in der Nähe der Papilla Vateri",
      "D": "Im proximalen Jejunum nahe dem Treitz-Band etwa 30 cm hinter der Flexur"
    },
    "answer": "A",
    "explanation": "Das Meckel-Divertikel ist ein Rest des Ductus omphaloentericus am Ileum. Es kann ektope Magenschleimhaut enthalten und blutet dann.",
    "id": 545
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Das Röntgenbild zeigt ein massiv geblähtes Sigma mit Kaffeebohnenzeichen bei einem älteren, bettlägerigen Patienten. Was ist richtig?",
    "options": {
      "A": "Funktioneller Ileus: Abführmittel in hoher Dosis über zwei Tage",
      "B": "Gallensteinileus: Punktion der Gallenblase mit Drainage",
      "C": "Zökumvolvulus: sofortige Gastroskopie mit Sondeneinlage und Magenspülung am Abend",
      "D": "Sigmavolvulus: Detorquierung per Endoskop, dann Sigmaresektion"
    },
    "answer": "D",
    "explanation": "Das Kaffeebohnenzeichen weist auf den Sigmavolvulus hin. Nach Detorquierung ist wegen hoher Rezidivrate die elektive Resektion sinnvoll.",
    "id": 546
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Bei einem Patienten mit akuter Kolonpseudoobstruktion (Ogilvie-Syndrom) ist das Zökum auf 11 cm dilatiert. Was kann helfen?",
    "options": {
      "A": "Verzicht auf Maßnahmen, Kontrolle des Befundes erst nach einer Woche",
      "B": "Neostigmin intravenös oder koloskopische Dekompression bei Perforationsgefahr",
      "C": "Sofortige Hemikolektomie ohne Therapieversuch",
      "D": "Abführmittel in steigender Dosis und Einläufe"
    },
    "answer": "B",
    "explanation": "Das Ogilvie-Syndrom ist funktionell. Neostigmin und Dekompression senken die Wandspannung, die Operation bleibt dem Perforationsfall vorbehalten.",
    "id": 547
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Bei einer 55-jährigen Frau werden zufällig asymptomatische Gallensteine entdeckt. Welche Empfehlung ist korrekt?",
    "options": {
      "A": "Sofortige Cholezystektomie zur Vorbeugung eines Karzinoms",
      "B": "Gallenblasenpunktion zur Steinentfernung",
      "C": "Stoßwellenlithotripsie mit anschließender Gabe von Ursodesoxycholsäure über Monate",
      "D": "Keine Therapie, Aufklärung über Symptome und Verlaufsbeobachtung"
    },
    "answer": "D",
    "explanation": "Asymptomatische Steine werden nicht behandelt. Nur Sonderfälle wie die Porzellangallenblase oder besondere Risikokonstellationen rechtfertigen den Eingriff.",
    "id": 548
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Warum wird bei einer Porzellangallenblase die Cholezystektomie empfohlen?",
    "options": {
      "A": "Wegen der Gefahr einer Leberzirrhose",
      "B": "Wegen der Gefahr einer Pankreatitis durch Kalk im Gallengang",
      "C": "Wegen des erhöhten Risikos eines Gallenblasenkarzinoms",
      "D": "Wegen drohender Perforation in den Magen"
    },
    "answer": "C",
    "explanation": "Die Verkalkung der Wand ist mit einem erhöhten Karzinomrisiko verbunden, weshalb die Entfernung empfohlen wird.",
    "id": 549
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Was muss bei der laparoskopischen Cholezystektomie vor Durchtrennung von Strukturen dargestellt werden, um Gallengangverletzungen zu vermeiden?",
    "options": {
      "A": "Die Critical View of Safety mit freigelegtem Zystikusgang und Zystikusarterie",
      "B": "Die Pfortader am Leberhilus mit Kontrastmittel und Cholangiografie",
      "C": "Der Ductus pancreaticus mit der Papilla Vateri",
      "D": "Die A. mesenterica superior am Mesenterium"
    },
    "answer": "A",
    "explanation": "Die Critical View of Safety, das Calot-Dreieck mit zwei darstellbaren Strukturen und freiem Leberbett, ist der Sicherheitsstandard.",
    "id": 550
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Was kennzeichnet das Mirizzi-Syndrom?",
    "options": {
      "A": "Verschluss der Pfortader durch einen Thrombus mit portaler Hypertension",
      "B": "Stein im Pankreasgang mit akuter Pankreatitis",
      "C": "Stein im Zystikus oder Gallenblasenhals komprimiert den Ductus hepaticus communis",
      "D": "Perforation der Gallenblase in den Magen"
    },
    "answer": "C",
    "explanation": "Beim Mirizzi-Syndrom entsteht eine extrinsische Kompression des Hepatikus mit Cholestase, oft bei entzündlicher Gallenblase.",
    "id": 551
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein älterer Patient hat Ileus, im Röntgen Luft in den Gallenwegen und einen ektopen Stein. Welche Diagnose liegt vor?",
    "options": {
      "A": "Gallensteinileus mit Rigler-Trias",
      "B": "Mesenterialinfarkt mit Pneumatosis",
      "C": "Appendizitis mit Perforation",
      "D": "Cholangitis mit Charcot-Trias"
    },
    "answer": "A",
    "explanation": "Rigler-Trias: Ileus, Pneumobilie und ektoper Stein. Der Stein gelangt über eine Fistel in den Darm und bleibt oft am terminalen Ileum stecken.",
    "id": 552
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein Patient nach Billroth-II-Resektion erbricht galligen Mageninhalt ohne Nahrung, die Schmerzen lassen danach nach. Welches Syndrom liegt nahe?",
    "options": {
      "A": "Afferent-Loop-Syndrom der zuführenden Schlinge",
      "B": "Spätdumping-Syndrom",
      "C": "Frühdumping-Syndrom nach dem Essen",
      "D": "Refeeding-Syndrom nach Mangelernährung"
    },
    "answer": "A",
    "explanation": "Bei Stauung der zuführenden Schlinge kommt es zu Schmerzen und galligem Erbrechen, das den Druck erleichtert.",
    "id": 553
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ein 66-jähriger Patient soll elektiv am Kolon operiert werden. Hb 8,5 g/dl mit MCV 68 fl. Was ist das richtige Vorgehen?",
    "options": {
      "A": "Abwarten, da sich die Anämie nach der Operation von selbst bessert und kein Befund nötig ist",
      "B": "Ursache der Eisenmangelanämie abklären, etwa durch Koloskopie, und vor der Operation behandeln",
      "C": "Gabe von Vitamin B12 und Folsäure ohne weitere Diagnostik",
      "D": "Sofort Bluttransfusion und Operation am nächsten Tag"
    },
    "answer": "B",
    "explanation": "Die mikrozytäre Anämie deutet auf chronischen Blutverlust. Die Abklärung ist wichtig, und die Behandlung vor Operation senkt das Transfusionsrisiko.",
    "id": 554
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Am ersten Tag nach einer großen Bauchoperation tritt Fieber von 38,5 °C auf. Welche Ursache ist am häufigsten?",
    "options": {
      "A": "Wundinfektion",
      "B": "Katheterassoziierter Harnwegsinfekt",
      "C": "Anastomoseninsuffizienz",
      "D": "Atelektase der Lunge"
    },
    "answer": "D",
    "explanation": "Frühes Fieber am ersten bis zweiten Tag beruht meist auf Atelektasen. Wundinfektion und Insuffizienz zeigen sich später.",
    "id": 555
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Aussage zur künstlichen Ernährung bei Patienten mit funktionsfähigem Darm ist richtig?",
    "options": {
      "A": "Eine Nahrungskarenz über sieben Tage schützt die Anastomose",
      "B": "Parenteral gilt als schonender und verhindert Infektionen des Darms",
      "C": "Die parenterale Ernährung ist bei Kolonresektionen der Standard und senkt Infektionen",
      "D": "Die enterale Ernährung ist der parenteralen vorzuziehen und erhält die Darmbarriere"
    },
    "answer": "D",
    "explanation": "Enterale Ernährung stützt die Schleimhaut und senkt Infektionen. Parenterale Gabe bleibt Fällen ohne funktionsfähigen Darm vorbehalten.",
    "id": 556
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Laborstörung ist beim Refeeding-Syndrom typisch?",
    "options": {
      "A": "Hypophosphatämie mit Hypokaliämie",
      "B": "Hypernatriämie mit Hyperkalzämie",
      "C": "Hyperphosphatämie mit Hyperkaliämie",
      "D": "Hypermagnesiämie mit Hyperglykämie"
    },
    "answer": "A",
    "explanation": "Bei Wiederbeginn der Ernährung nach Mangelzustand strömen Phosphat, Kalium und Magnesium in die Zellen. Thiamin wird verbraucht.",
    "id": 557
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Ab welcher erwarteten Dauer der Ernährungstherapie ist eine PEG-Anlage bei Schluckstörung üblicherweise sinnvoll?",
    "options": {
      "A": "Bei voraussichtlich mehr als vier Wochen",
      "B": "Bei voraussichtlich mehr als drei Tagen",
      "C": "Erst nach mehr als einem Jahr Ernährungsbedarf",
      "D": "Bei voraussichtlich mehr als zehn Tagen"
    },
    "answer": "A",
    "explanation": "Für kürzere Zeiträume genügt die nasogastrale Sonde. Die PEG wird bei Bedarf über etwa vier Wochen empfohlen.",
    "id": 558
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Wodurch unterscheidet sich die indirekte von der direkten Leistenhernie?",
    "options": {
      "A": "Die indirekte Hernie verläuft lateral der epigastrischen Gefäße durch den inneren Leistenring",
      "B": "Die indirekte Hernie tritt medial der epigastrischen Gefäße direkt durch die Bauchwand im Hesselbach-Dreieck",
      "C": "Die indirekte Hernie liegt unterhalb des Leistenbandes im Schenkelkanal",
      "D": "Die indirekte Hernie entsteht bei Frauen nach einer Geburt"
    },
    "answer": "A",
    "explanation": "Die indirekte Hernie folgt dem Samenstrang und liegt lateral der Vasa epigastrica inferiora, die direkte tritt medial im Hesselbach-Dreieck aus.",
    "id": 559
  },
  {
    "domain": "viszeralchirurgie",
    "question": "Welche Aussage zu Stomata trifft zu?",
    "options": {
      "A": "Ein endständiges Kolostoma liegt im rechten Unterbauch und gibt flüssigen Stuhl ab",
      "B": "Ein protektives Ileostoma entlastet eine tiefe Anastomose und wird nach Abheilung meist zurückverlegt",
      "C": "Ein Ileostoma sollte im linken Oberbauch angelegt werden",
      "D": "Ein Stoma erhält die Kontinenz und macht eine Schulung der Betroffenen selten nötig"
    },
    "answer": "B",
    "explanation": "Das protektive Ileostoma schützt eine gefährdete Anastomose vor Stuhlpassage und wird nach Kontrolle zurückverlegt. Kolostomata liegen meist links und haben geformten Stuhl.",
    "id": 560
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 64-jähriger Raucher berichtet, er müsse nach etwa 120 Metern wegen krampfartiger Wadenschmerzen stehen bleiben. In Ruhe ist er beschwerdefrei. Welches Stadium nach Fontaine liegt vor?",
    "options": {
      "A": "Stadium I, da die Durchblutungsstörung bislang keine Beschwerden verursacht hat",
      "B": "Stadium IIa, da die Gehstrecke noch über 200 Metern liegt und Ruheschmerz fehlt",
      "C": "Stadium III, da bereits Schmerzen in Ruhe bestehen und der Fuß blass wird",
      "D": "Stadium IIb, da die Gehstrecke unter 200 Metern liegt"
    },
    "answer": "D",
    "explanation": "Bei belastungsabhängigen Schmerzen mit einer Gehstrecke unter 200 Metern liegt Stadium IIb vor. Stadium IIa beginnt erst oberhalb von 200 Metern, Stadium III ist durch Ruheschmerz definiert und Stadium I ist beschwerdefrei.",
    "id": 561
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei einem Patienten mit Verdacht auf pAVK beträgt der systolische Druck an der A. tibialis posterior 100 mmHg, am Oberarm 140 mmHg. Welcher Knöchel-Arm-Index ergibt sich und wie ist er zu bewerten?",
    "options": {
      "A": "Etwa 0,41, vereinbar mit einer kritischen Extremitätenischämie",
      "B": "Etwa 0,86, ein grenzwertiger Befund ohne eigenen Krankheitswert",
      "C": "Etwa 0,71, vereinbar mit einer mittelgradigen pAVK",
      "D": "Etwa 1,40, ein Normalbefund ohne Hinweis auf einen Gefäßverschluss"
    },
    "answer": "C",
    "explanation": "Der Index errechnet sich als Knöcheldruck geteilt durch Armdruck, also 100 durch 140, und beträgt etwa 0,71. Werte unter 0,9 sichern die pAVK, Werte zwischen 0,5 und 0,9 sprechen für eine leichte bis mittelgradige Form. Wer Zähler und Nenner vertauscht, kommt fälschlich auf 1,4.",
    "id": 562
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei einem Patienten mit langjährigem Diabetes liegt der Knöchel-Arm-Index bei 1,5, obwohl die Fußpulse nicht tastbar sind. Was ist die wahrscheinlichste Erklärung und der sinnvolle nächste Schritt?",
    "options": {
      "A": "Normale Durchblutung wegen des hohen Index; keine weitere Diagnostik nötig, Kontrolle in einem Jahr",
      "B": "Messfehler durch zu lockere Manschette; Messung nach Wochen wiederholen",
      "C": "Mediasklerose mit starren Gefäßen; Zehendruck oder Duplexsonografie veranlassen",
      "D": "Venöse Abflussstörung; Kompressionstherapie und Verlaufskontrolle planen"
    },
    "answer": "C",
    "explanation": "Ein Index über 1,3 weist auf verkalkte, nicht komprimierbare Gefäßwände hin und ist bei Diabetes typisch. Der Wert ist dann unzuverlässig, deshalb bestimmt man den Zehendruck oder führt eine Duplexsonografie durch. Ein hoher Index schließt eine pAVK nicht aus.",
    "id": 563
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 68-jähriger Patient mit Fontaine IIa möchte wissen, welche Behandlung zuerst empfohlen wird. Was ist die richtige Antwort?",
    "options": {
      "A": "Kompressionstherapie des Unterschenkels mit Wickelverband über viele Wochen",
      "B": "Strikte Schonung des Beines und Gabe von Vitamin-K-Antagonisten über Monate",
      "C": "Bypassoperation in den nächsten Tagen, da sie die Gehstrecke am sichersten verbessern kann",
      "D": "Strukturiertes Gehtraining, Rauchstopp, Statin und Thrombozytenaggregationshemmer"
    },
    "answer": "D",
    "explanation": "Im Stadium II steht die konservative Basistherapie im Vordergrund: Gehtraining, Risikofaktorkontrolle, Statin und Thrombozytenaggregationshemmung. Schonung verschlechtert die Gehstrecke, Kompression ist bei pAVK problematisch und eine Operation wird erst bei Versagen oder kritischer Ischämie erwogen.",
    "id": 564
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 72-jähriger Mann hat seit drei Wochen nächtliche Ruheschmerzen im rechten Vorfuß, die sich beim Herabhängen des Beins bessern. Der Fuß ist blass und kühl. Wie gehen Sie vor?",
    "options": {
      "A": "Gehtraining anordnen und den Patienten in drei Monaten wieder einbestellen",
      "B": "Statin und Thrombozytenaggregationshemmer ansetzen und nach sechs Wochen erneut beurteilen",
      "C": "Eine Krampfaderoperation planen, weil die Beschwerden venös bedingt sind",
      "D": "Kritische Ischämie annehmen, rasch Gefäßdiagnostik und Revaskularisation veranlassen"
    },
    "answer": "D",
    "explanation": "Ruheschmerz mit Besserung im Herabhängen ist typisch für Fontaine III und damit für eine kritische Ischämie. Das Bein ist akut gefährdet, daher sind zeitnahe Bildgebung und Revaskularisation nötig. Hochlagern und Wärme verschlechtern die Durchblutung.",
    "id": 565
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine 78-Jährige mit Vorhofflimmern entwickelt plötzlich einen heftigen Schmerz im linken Unterschenkel. Das Bein ist blass, kalt und gefühllos, Fußpulse fehlen. Welche Erstmaßnahme ist angezeigt?",
    "options": {
      "A": "Heparin intravenös als Bolus, Bein tief lagern und polstern, Schmerzmittel, Gefäßchirurgie rufen",
      "B": "Bein hochlagern, wärmen und Acetylsalicylsäure geben, danach ambulant vorstellen",
      "C": "Mobilisation mit Gehübungen, damit sich Umgehungskreisläufe öffnen können",
      "D": "Kompressionsverband anlegen und abwarten, ob der Puls zurückkehrt"
    },
    "answer": "A",
    "explanation": "Es liegt ein embolischer Arterienverschluss mit den klassischen Zeichen der akuten Ischämie vor. Sofort wird Heparin gegeben, das Bein tief und weich gelagert, analgesiert und die Gefäßchirurgie informiert. Wärme, Hochlagerung und Kompression verschlechtern die Perfusion.",
    "id": 566
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche Maßnahme ist bei einem akuten Verschluss der Beinarterie FALSCH?",
    "options": {
      "A": "Heparin zur Verhinderung der Thrombusausbreitung intravenös geben",
      "B": "Das Bein hochlagern und mit einer Wärmflasche erwärmen",
      "C": "Frühzeitig Schmerzmittel in ausreichender Dosis intravenös verabreichen",
      "D": "Das Bein tief lagern und mit Watte locker polstern, ohne Druck"
    },
    "answer": "B",
    "explanation": "Hochlagerung vermindert den Perfusionsdruck, Wärme steigert den Sauerstoffbedarf des ischämischen Gewebes. Richtig sind Tieflagerung mit Polsterung, Analgesie und Heparingabe. Die Kälte der Haut ist ein Befund, kein Behandlungsziel.",
    "id": 567
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei einem embolischen Verschluss der A. femoralis communis liegt der Beginn der Beschwerden vier Stunden zurück. Welches Verfahren ist typischerweise die Therapie der Wahl?",
    "options": {
      "A": "Embolektomie mit dem Fogarty-Ballonkatheter in Lokal- oder Regionalanästhesie",
      "B": "Aortobifemoraler Y-Bypass mit Kunststoffprothese in Allgemeinnarkose",
      "C": "Konservative Behandlung mit oraler Antikoagulation über mehrere Wochen",
      "D": "Katheterlyse über 48 Stunden, danach Kontrolle des Gefäßstatus im Verlauf"
    },
    "answer": "A",
    "explanation": "Bei frischem embolischem Verschluss innerhalb der Ischämietoleranz der Muskulatur von etwa sechs Stunden wird der Embolus mit dem Fogarty-Katheter entfernt. Ein aortobifemoraler Bypass ist für einen lokalen Embolus zu aufwendig, eine rein konservative Behandlung gefährdet die Extremität, und eine mehrtägige Lyse kostet zu viel Zeit.",
    "id": 568
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Nach erfolgreicher Embolektomie klagt ein Patient über zunehmende Schmerzen im Unterschenkel, die Wade ist prall und bei passiver Dehnung der Zehen sehr schmerzhaft. Welche Komplikation und Therapie kommen in Frage?",
    "options": {
      "A": "Erneuter Embolus; Wiederholung der Embolektomie ohne Spaltung der Faszie",
      "B": "Tiefe Beinvenenthrombose; Beginn einer Antikoagulation mit Phenprocoumon",
      "C": "Kompartmentsyndrom nach Reperfusion; rasche Faszienspaltung",
      "D": "Muskelkater nach der Lagerung; Schmerzmittel und Beobachtung bis morgen"
    },
    "answer": "C",
    "explanation": "Die Reperfusion führt zu einem Ödem in den Muskellogen mit Druckanstieg. Prall getastete Loge und Schmerz bei passiver Dehnung sichern den Verdacht. Therapie ist die Spaltung der Faszie, bevor Nerven und Muskulatur dauerhaft geschädigt werden.",
    "id": 569
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welcher Befund spricht bei einem akuten Beinarterienverschluss eher für eine Embolie als für eine Thrombose auf dem Boden einer vorbestehenden pAVK?",
    "options": {
      "A": "Plötzlicher Beginn bei bekanntem Vorhofflimmern ohne frühere Gehstreckenlimitierung",
      "B": "Gut ausgebildete Umgehungskreisläufe mit mäßig ausgeprägter Ischämie bei langsamem Verlauf der Beschwerden",
      "C": "Fehlende Rhythmusstörung in der Vorgeschichte und eine Gehstreckenlimitierung seit Jahren",
      "D": "Seit Monaten bestehende Schmerzen beim Gehen mit langsamer Verschlechterung"
    },
    "answer": "A",
    "explanation": "Eine Embolie trifft meist ein bis dahin gesundes Gefäß ohne Kollateralkreislauf, daher ist der Beginn abrupt und die Ischämie ausgeprägt. Quelle ist häufig das Herz bei Vorhofflimmern. Eine Thrombose auf pAVK entwickelt sich auf dem Boden einer langen Vorgeschichte.",
    "id": 570
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ab welchem Durchmesser der infrarenalen Aorta spricht man von einem Aneurysma?",
    "options": {
      "A": "Ab einem Durchmesser von mehr als 4,5 Zentimetern",
      "B": "Ab einem Durchmesser von mehr als 5,5 Zentimetern",
      "C": "Ab einem Durchmesser von mehr als 3 Zentimetern",
      "D": "Ab einem Durchmesser von mehr als 2 Zentimetern"
    },
    "answer": "C",
    "explanation": "Die Aorta abdominalis gilt ab mehr als 3 Zentimetern als aneurysmatisch. Die Schwelle von 5,5 Zentimetern bei Männern ist keine Definition, sondern die Grenze, ab der in der Regel eine elektive Behandlung empfohlen wird.",
    "id": 571
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 70-jähriger Mann hat zufällig ein infrarenales Aortenaneurysma von 5,2 Zentimetern, ist asymptomatisch und hat keine Risikozeichen. Wie ist das Vorgehen?",
    "options": {
      "A": "Keine weitere Kontrolle, da der Befund unter 6 Zentimetern harmlos bleibt",
      "B": "Elektive Operation in den nächsten Tagen, weil 5 Zentimeter die Behandlungsgrenze bei Männern sind",
      "C": "Engmaschige Ultraschallkontrollen und Risikofaktortherapie, die Schwelle ist noch nicht erreicht",
      "D": "Notfallmäßige Operation in den nächsten Stunden, da Aneurysmen über 5 Zentimeter platzen"
    },
    "answer": "C",
    "explanation": "Bei Männern gilt in der Regel ein Durchmesser von 5,5 Zentimetern als Grenze für die elektive Therapie. Darunter wird engmaschig kontrolliert, Blutdruck und Nikotin werden behandelt. Eine medikamentöse Rückbildung gibt es nicht.",
    "id": 572
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine 66-jährige Frau hat ein asymptomatisches infrarenales Aortenaneurysma von 5,1 Zentimetern. Wie ist die Operationsindikation einzuschätzen?",
    "options": {
      "A": "Die Schwelle liegt bei Frauen bei etwa 5,0 Zentimetern, also ist die Therapie zu erwägen",
      "B": "Frauen werden erst ab 6,5 Zentimetern behandelt, weil ihre Aorta weiter ist als die der Männer",
      "C": "Eine Operation kommt bei Frauen nicht in Frage, es bleibt bei Kontrollen",
      "D": "Die Schwelle ist bei beiden Geschlechtern gleich, deshalb wird weiter kontrolliert"
    },
    "answer": "A",
    "explanation": "Weil das Rupturrisiko bei Frauen bei kleineren Durchmessern höher ist, empfehlen die Leitlinien eine Schwelle von etwa 5,0 Zentimetern, bei Männern 5,5 Zentimetern. Die Indikation ist daher zu stellen und mit Gefäßzentrum und Patientin zu besprechen.",
    "id": 573
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Wer hat in Deutschland Anspruch auf ein gesetzliches Screening auf ein Bauchaortenaneurysma?",
    "options": {
      "A": "Raucher ab 40 Jahren, zweijährlich mit einer Röntgenaufnahme des Bauches",
      "B": "Männer ab 65 Jahren, einmalig mit einer Ultraschalluntersuchung der Bauchaorta",
      "C": "Frauen ab 50 Jahren, jährlich mit einer Computertomografie der Bauchaorta, bezahlt von der Krankenkasse",
      "D": "Männer und Frauen ab 75 Jahren, dreimal im Leben mit einer Angiografie"
    },
    "answer": "B",
    "explanation": "Das Screening richtet sich an Männer ab 65 Jahren und besteht aus einer einmaligen Sonografie. Männer haben ein deutlich höheres Risiko, die Sonografie ist strahlenfrei und gut verfügbar.",
    "id": 574
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 74-jähriger Mann kommt mit plötzlichen Rücken- und Flankenschmerzen, einem pulsierenden Tumor im Mittelbauch und einem Blutdruck von 80 zu 50 mmHg. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Zunächst in Ruhe eine ausführliche Computertomografie auf der Station veranlassen",
      "B": "Den Blutdruck durch großzügige Infusion rasch auf Normwerte anheben",
      "C": "Rupturiertes Aneurysma annehmen, rasch ins Gefäßzentrum bringen, systolisch um 80 mmHg halten",
      "D": "Schmerzmittel geben und nach Beobachtung über Nacht über das Vorgehen entscheiden"
    },
    "answer": "C",
    "explanation": "Die Trias aus Schmerz, pulsierendem Tumor und Schock spricht für die Ruptur. Wichtig ist der rasche Transport in ein Gefäßzentrum mit permissiver Hypotonie, weil ein hoher Druck die Blutung antreibt. Zeit ist der entscheidende Faktor.",
    "id": 575
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Was bezeichnet man als Endoleak nach endovaskulärer Aneurysmaausschaltung?",
    "options": {
      "A": "Wundinfektion der Leiste im Bereich der Punktionsstelle der Prothese",
      "B": "Weiter bestehende Durchblutung des Aneurysmasacks außerhalb der Stentprothese",
      "C": "Blutung in den Bauchraum durch eine Verletzung der Darmwand",
      "D": "Verschluss der Stentprothese durch einen Thrombus im Lumen der Prothese und Ischämie des Beins"
    },
    "answer": "B",
    "explanation": "Beim Endoleak fließt weiter Blut in den Aneurysmasack, sodass der Druck dort erhalten bleibt und die Rupturgefahr nicht verschwindet. Deshalb sind nach EVAR regelmäßige bildgebende Kontrollen notwendig.",
    "id": 576
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche Aussage zur Aortendissektion Typ A nach Stanford trifft zu?",
    "options": {
      "A": "Betroffen ist die Aorta descendens, die Therapie besteht in Medikamenten",
      "B": "Die Aorta ascendens ist betroffen, die Therapie ist eine dringliche Herzoperation",
      "C": "Es handelt sich um eine Aussackung der Wand ohne Einriss der Wandschichten",
      "D": "Betroffen ist der Aortenbogen, die Therapie ist eine Stentimplantation in den nächsten Wochen"
    },
    "answer": "B",
    "explanation": "Stanford A schließt die Aorta ascendens ein und droht mit Perikardtamponade, Aortenklappeninsuffizienz und Koronarverschluss, daher ist rasches operatives Vorgehen nötig. Unkomplizierte Typ-B-Dissektionen werden dagegen meist medikamentös behandelt.",
    "id": 577
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 66-jähriger Mann hatte vor zwei Tagen eine kurze Sprachstörung, die sich vollständig zurückbildete. Die Duplexsonografie zeigt eine 80-prozentige Stenose der A. carotis interna rechts. Was ist indiziert?",
    "options": {
      "A": "Beobachtung, da sich die Symptome zurückgebildet haben",
      "B": "Revaskularisation, möglichst innerhalb von etwa 14 Tagen nach dem Ereignis",
      "C": "Lysetherapie auf der Gefäßchirurgie ohne weitere Bildgebung",
      "D": "Duplexkontrolle nach sechs Monaten und Statin, Revaskularisation erst nach einem Schlaganfall"
    },
    "answer": "B",
    "explanation": "Symptomatische Stenosen von mindestens 50 bis 60 Prozent sollten wegen des hohen Frührezidivrisikos zeitnah, möglichst innerhalb von 14 Tagen, revaskularisiert werden. Zusätzlich erhält der Patient Thrombozytenaggregationshemmer und Statin.",
    "id": 578
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche Untersuchung ist die geeignete Erstdiagnostik bei Verdacht auf eine Karotisstenose?",
    "options": {
      "A": "Elektromyografie der Halsmuskulatur mit Nadelelektroden",
      "B": "Konventionelle Röntgenaufnahme des Halses im seitlichen Strahlengang mit Weichteilfenster",
      "C": "Szintigrafie der Schilddrüse mit radioaktiv markiertem Technetium",
      "D": "Duplexsonografie der Halsgefäße mit Beurteilung von Stenosegrad und Plaque"
    },
    "answer": "D",
    "explanation": "Die Duplexsonografie ist nicht invasiv, strahlenfrei und liefert Stenosegrad, Flussgeschwindigkeit und Plaqueaufbau. Bei unklaren Befunden oder vor der Intervention folgen CT- oder MR-Angiografie.",
    "id": 579
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei einem 69-jährigen Patienten wird zufällig eine asymptomatische Karotisstenose von 50 Prozent gefunden. Welche Therapie ist angemessen?",
    "options": {
      "A": "Stentimplantation in beide Karotiden zur Vorbeugung eines Schlaganfalls im Folgejahr",
      "B": "Notfallmäßige Thrombendarteriektomie am selben Tag der Diagnose",
      "C": "Gerinnungshemmung mit Phenprocoumon und einem Ziel-INR von 3,5",
      "D": "Konservative Therapie mit Thrombozytenaggregationshemmer, Statin und Blutdruckeinstellung"
    },
    "answer": "D",
    "explanation": "Bei asymptomatischen mittelgradigen Stenosen überwiegen die Risiken eines Eingriffs den Nutzen, konservative Sekundärprävention steht im Vordergrund. Eine Intervention wird erst bei höhergradiger Stenose mit weiteren Risikozeichen erwogen.",
    "id": 580
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Nach einer Karotis-Thrombendarteriektomie weicht die Zunge beim Herausstrecken zur operierten Seite ab. Welcher Nerv wurde geschädigt?",
    "options": {
      "A": "N. facialis, dessen Parese den Mundwinkel auf der Seite hängen lässt",
      "B": "N. glossopharyngeus, dessen Parese die Zunge zur gesunden Seite zieht",
      "C": "N. hypoglossus, dessen Parese die Zunge zur gelähmten Seite abweichen lässt",
      "D": "N. vagus, dessen Parese die Zunge nach vorn abweichen und das Schlucken schwer werden lässt"
    },
    "answer": "C",
    "explanation": "Der N. hypoglossus kreuzt im Operationsgebiet und kann gezerrt werden. Bei Parese weicht die Zunge zur kranken Seite ab, weil der gesunde Muskel sie dorthin schiebt. Eine Fazialisparese zeigt sich im Gesicht, nicht an der Zunge.",
    "id": 581
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 62-Jähriger berichtet über einen vorübergehenden Sehverlust des linken Auges wie ein herabgezogener Vorhang, der nach wenigen Minuten verschwand. Woran ist zuerst zu denken?",
    "options": {
      "A": "Amaurosis fugax durch Embolie aus einer Stenose der linken A. carotis interna",
      "B": "Akuter Winkelblock beim grünen Star ohne Gefäßursache",
      "C": "Migräne mit Aura, deshalb ist keine Gefäßdiagnostik nötig",
      "D": "Netzhautablösung, die sich zufällig spontan wieder zurückgebildet hat und augenärztlich kontrolliert wird"
    },
    "answer": "A",
    "explanation": "Die Amaurosis fugax ist eine transiente monokuläre Ischämie im Versorgungsgebiet der A. ophthalmica, die aus der A. carotis interna entspringt. Sie gilt als TIA und verlangt Duplexsonografie und Therapie wie bei symptomatischer Karotisstenose.",
    "id": 582
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Beim Trendelenburg-Test wird das hochgelagerte Bein ausgestrichen, am Oberschenkel gestaut und der Patient steht auf. Nach Lösen der Stauung füllen sich die Krampfadern rasch von oben. Was bedeutet das?",
    "options": {
      "A": "Normalbefund mit intakten Venenklappen im gesamten Venensystem",
      "B": "Verschluss des tiefen Venensystems, daher ist eine Operation an den Krampfadern nicht möglich",
      "C": "Insuffizienz der Klappe an der Einmündung der Stammvene, also Stammveneninsuffizienz",
      "D": "Arterielle Durchblutungsstörung mit verzögerter Füllung der Venen"
    },
    "answer": "C",
    "explanation": "Eine rasche retrograde Füllung nach Lösen der Staubinde zeigt eine insuffiziente Klappe im Mündungsbereich der V. saphena magna oder parva. Ist die Füllung bei noch liegender Stauung schon sichtbar, spricht das für insuffiziente Perforansvenen.",
    "id": 583
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche Aussage zum Perthes-Test ist richtig?",
    "options": {
      "A": "Er prüft bei Varikose die Durchgängigkeit des tiefen Venensystems vor einer Operation",
      "B": "Er untersucht die Schilddrüsenfunktion bei Stauungszeichen",
      "C": "Er misst den arteriellen Knöcheldruck zur Diagnose einer pAVK bei Belastung",
      "D": "Er dient der Diagnose einer Lymphabflussstörung des Beins"
    },
    "answer": "A",
    "explanation": "Beim Perthes-Test wird die Stauung angelegt und der Patient geht umher. Verschwinden die Krampfadern, ist das tiefe System offen. Bei Schmerzen und zunehmender Stauung ist es verschlossen, dann dürfen oberflächliche Venen nicht entfernt werden.",
    "id": 584
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein Patient hat ein offenes Ulkus oberhalb des Innenknöchels mit Hyperpigmentierung und Ödem. Welche CEAP-Klasse ist am ehesten zutreffend?",
    "options": {
      "A": "C4, Hautveränderungen wie Pigmentierung oder Ekzem ohne Ulkus",
      "B": "C2, Varizen ohne begleitende Hautveränderungen",
      "C": "C5, abgeheiltes venöses Ulkus mit Narbenbildung",
      "D": "C6, aktives venöses Ulkus"
    },
    "answer": "D",
    "explanation": "In der CEAP-Klassifikation bedeutet C5 ein abgeheiltes und C6 ein aktives Ulkus. Hier besteht ein offenes Geschwür, damit liegt C6 vor. C4 beschreibt Pigmentierung oder Ekzem ohne Ulkus.",
    "id": 585
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei einer 45-jährigen Frau liegt eine symptomatische Stammvarikose der V. saphena magna mit Insuffizienz vor. Welche Therapie wird als Standard angeboten?",
    "options": {
      "A": "Sklerosierung der Stammvene ohne Beseitigung des Refluxes an der Mündung",
      "B": "Unterschenkelamputation wegen fortgeschrittener venöser Insuffizienz",
      "C": "Endovenöse Thermoablation oder Crossektomie mit Stripping der insuffizienten Stammvene",
      "D": "Gabe von Heparin in prophylaktischer Dosis über viele Monate"
    },
    "answer": "C",
    "explanation": "Der Reflux aus der Stammvene unterhält die Varikose, daher wird er durch Katheterverfahren oder die klassische Operation beseitigt. Eine rein medikamentöse Behandlung kann die Klappeninsuffizienz nicht beheben.",
    "id": 586
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welcher Befund spricht eher für ein venöses als für ein arterielles Ulkus am Unterschenkel?",
    "options": {
      "A": "Schmerzlinderung beim Herabhängen des Beins mit blasser Haut",
      "B": "Lage oberhalb des Innenknöchels mit Ödem, Ekzem und tastbaren Fußpulsen",
      "C": "Scharf ausgestanzter Rand bei fehlenden Fußpulsen, blasser Haut und starken Schmerzen",
      "D": "Lage an den Zehenspitzen mit starkem Ruheschmerz und kühler Haut"
    },
    "answer": "B",
    "explanation": "Das venöse Ulkus liegt typischerweise medial im Gamaschenbereich, ist von Ödem, Dermatitis und Pigmentierung begleitet, und die Pulse sind erhalten. Akrale, schmerzhafte Ulzera mit fehlenden Pulsen sprechen für Ischämie.",
    "id": 587
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei welchem Befund ist eine Kompressionstherapie des Unterschenkels kontraindiziert?",
    "options": {
      "A": "Postthrombotisches Syndrom mit Ödem und Hautveränderungen",
      "B": "Fortgeschrittene pAVK mit einem Knöchel-Arm-Index unter 0,5",
      "C": "Leichte Stammvarikose mit Schweregefühl der Beine am Abend und Besenreisern",
      "D": "Venöses Ulkus mit tastbaren Fußpulsen und deutlichem Ödem"
    },
    "answer": "B",
    "explanation": "Kompression erhöht den Gewebedruck und kann bei stark verminderter arterieller Perfusion zu Nekrosen führen. Bei venösen Erkrankungen mit erhaltenen Pulsen ist sie dagegen die Basistherapie.",
    "id": 588
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein Patient hat seit zwei Tagen ein geschwollenes linkes Bein mit Spannungsgefühl. Der Wells-Score ergibt eine niedrige Wahrscheinlichkeit. Welcher Test ist sinnvoll?",
    "options": {
      "A": "Antikoagulation für ein Jahr ohne weitere Bildgebung oder Labortests",
      "B": "D-Dimer-Bestimmung; ein negativer Wert schließt die Thrombose ausreichend sicher aus",
      "C": "Bestimmung des Troponins zum Ausschluss einer Beinvenenthrombose",
      "D": "Angiografie des Beins mit Kontrastmittel ohne vorherige Labordiagnostik"
    },
    "answer": "B",
    "explanation": "Bei niedriger klinischer Wahrscheinlichkeit schließt ein negativer D-Dimer-Test die tiefe Beinvenenthrombose praktisch aus. Ein positives Ergebnis ist unspezifisch und verlangt die Kompressionssonografie.",
    "id": 589
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei einem Patienten mit Beinschwellung, Tumoranamnese und Bettlägerigkeit ergibt der Wells-Score eine hohe Wahrscheinlichkeit. Wie geht man weiter vor?",
    "options": {
      "A": "Röntgenaufnahme des Unterschenkels als einzige Untersuchung",
      "B": "Einordnung als venöse Insuffizienz und Anlage eines Kompressionsverbandes mit Wickeltechnik",
      "C": "Messung des D-Dimers und bei negativem Wert Entlassung des Patienten",
      "D": "Kompressionssonografie der Beinvenen, bei Verzögerung vorab antikoagulieren"
    },
    "answer": "D",
    "explanation": "Bei hoher Vortestwahrscheinlichkeit ist der D-Dimer-Test nicht entscheidend, die Bildgebung mit Kompressionssonografie ist direkt angezeigt. Kann sie nicht zeitnah erfolgen, beginnt man die Antikoagulation und sichert die Diagnose danach.",
    "id": 590
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche Behandlung ist bei einer erstmaligen akuten Unterschenkelvenenthrombose der tiefen Venen nach Operation (provozierte Thrombose) üblich?",
    "options": {
      "A": "Bettruhe über sechs Wochen ohne gerinnungshemmende Medikamente bei Beinschwellung",
      "B": "Acetylsalicylsäure als Monotherapie über etwa zwei Wochen",
      "C": "Lysetherapie bei Thromben mit mehr als zwei Zentimetern Länge",
      "D": "Therapeutische Antikoagulation mit einem DOAK oder Heparin für mindestens drei Monate"
    },
    "answer": "D",
    "explanation": "Die Standardtherapie der tiefen Thrombose ist die therapeutische Antikoagulation, bei klarem Auslöser für mindestens drei Monate. Bettruhe ist heute nicht mehr üblich, eine Lyse bleibt besonderen Situationen vorbehalten.",
    "id": 591
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 55-Jähriger hat ein massiv geschwollenes, bläulich verfärbtes und sehr schmerzhaftes Bein, die Fußpulse sind kaum tastbar. Welche Diagnose steht im Raum?",
    "options": {
      "A": "Lymphödem mit positivem Stemmer-Zeichen am Fußrücken",
      "B": "Chronisch venöse Insuffizienz im Stadium C3 mit Ödem und Besenreisern",
      "C": "Erysipel, das mit Penicillin über zehn Tage ausreichend und ohne weitere Abklärung behandelt wird",
      "D": "Phlegmasia coerulea dolens, eine massive Venenthrombose mit drohender Ischämie"
    },
    "answer": "D",
    "explanation": "Bei der Phlegmasia ist der gesamte venöse Abfluss verlegt, der Gewebedruck steigt so stark, dass auch der arterielle Zufluss leidet. Es handelt sich um einen Notfall mit Gefahr von Gangrän und Lungenembolie, nötig sind Rekanalisation durch Lyse oder Thrombektomie.",
    "id": 592
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Zwischen dem 5. und 14. Tag einer Heparintherapie fallen die Thrombozyten von 280 auf 90 Tausend pro Mikroliter und es treten neue Thrombosen auf. Was ist zu tun?",
    "options": {
      "A": "Heparin höher dosieren, um die neu aufgetretenen Thrombosen zu behandeln",
      "B": "Auf Phenprocoumon umstellen und die Thrombozytenzahl abwarten",
      "C": "Heparin absetzen und mit einem Nicht-Heparin-Antikoagulans wie Argatroban weiterbehandeln",
      "D": "Auf ein niedermolekulares Heparin umstellen und die Thrombozytenzahl kontrollieren"
    },
    "answer": "C",
    "explanation": "Das Bild entspricht einer heparininduzierten Thrombozytopenie Typ II, einer immunvermittelten Komplikation mit paradoxem Thromboserisiko. Heparin muss abgesetzt und durch Argatroban oder ein anderes Nicht-Heparin ersetzt werden. Phenprocoumon darf erst bei erholten Thrombozyten begonnen werden.",
    "id": 593
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welches Medikament hebt die Wirkung von unfraktioniertem Heparin bei lebensbedrohlicher Blutung auf?",
    "options": {
      "A": "Protamin, das Heparin bindet",
      "B": "Prothrombinkomplex, der fehlende Faktoren ersetzt",
      "C": "Vitamin K, das die Gerinnungsfaktoren neu bildet",
      "D": "Tranexamsäure, die die Fibrinolyse hemmt"
    },
    "answer": "A",
    "explanation": "Protamin bindet das stark negativ geladene Heparin und neutralisiert es. Vitamin K und Prothrombinkomplex wirken bei Vitamin-K-Antagonisten, Tranexamsäure hemmt die Fibrinolyse und ist kein Heparinantidot.",
    "id": 594
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein Patient unter Phenprocoumon hat einen INR von 8 und blutet aus einer Beinwunde stark nach. Welche Therapie ist angezeigt?",
    "options": {
      "A": "Weitere Gabe von Phenprocoumon in halber Dosis unter Kontrolle",
      "B": "Gabe von Kochsalzlösung zur Verdünnung des Blutes",
      "C": "Protamin intravenös in gewichtsadaptierter Dosis nach Körpergewicht",
      "D": "Vitamin K intravenös zusammen mit Prothrombinkomplexkonzentrat"
    },
    "answer": "D",
    "explanation": "Bei einer relevanten Blutung unter Vitamin-K-Antagonisten werden fehlende Faktoren durch PPSB ersetzt und Vitamin K gegeben, um die Synthese wiederherzustellen. Protamin wirkt nur auf Heparin.",
    "id": 595
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 76-Jähriger mit Vorhofflimmern hat seit zwei Stunden starke Bauchschmerzen, der Bauch ist weich und kaum druckschmerzhaft, das Laktat steigt. Woran ist zu denken?",
    "options": {
      "A": "Akute Mesenterialischämie durch Embolie der A. mesenterica superior",
      "B": "Unkomplizierte Obstipation, die mit Abführmitteln behandelt werden kann",
      "C": "Akute Appendizitis mit typischem Loslassschmerz im rechten Unterbauch",
      "D": "Nierenkolik, die sich mit Spasmolytika und Wärme bessert"
    },
    "answer": "A",
    "explanation": "Ein Missverhältnis zwischen heftigem Schmerz und blandem Befund bei Vorhofflimmern ist typisch für die embolische Mesenterialischämie. Das Laktat steigt spät, die Diagnose wird mit der CT-Angiografie gesichert, Zeit entscheidet über die Darmvitalität.",
    "id": 596
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine 62-jährige Raucherin klagt über Bauchschmerzen kurz nach dem Essen, hat Angst vor dem Essen und 8 Kilogramm Gewicht verloren. Welche Diagnose liegt nahe?",
    "options": {
      "A": "Chronische mesenteriale Ischämie, auch Angina abdominalis genannt",
      "B": "Akute Divertikulitis des Sigmas mit Schmerz im linken Unterbauch",
      "C": "Refluxkrankheit mit Sodbrennen und Schmerz nach dem Hinlegen am Abend und nachts",
      "D": "Reizdarmsyndrom mit wechselnden Stuhlgewohnheiten und Blähungen"
    },
    "answer": "A",
    "explanation": "Postprandiale Schmerzen mit Furcht vor dem Essen und Gewichtsverlust bei Gefäßrisiko sind das klassische Bild der Angina abdominalis. Die Abklärung erfolgt mit Duplex und CT-Angiografie, die Therapie ist eine Revaskularisation.",
    "id": 597
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein diabetischer Patient hat einen tiefen Fußulkus mit Sehnenbeteiligung, aber ohne Abszess oder Knocheninfektion. Welches Wagner-Stadium liegt vor?",
    "options": {
      "A": "Wagner 2, tiefes Ulkus bis zu Sehne oder Gelenkkapsel",
      "B": "Wagner 3, tiefes Ulkus mit Abszess oder Knocheninfektion",
      "C": "Wagner 1, oberflächliches Ulkus der Haut ohne Beteiligung tieferer Strukturen",
      "D": "Wagner 4, begrenzte Gangrän an Zehen oder Ferse"
    },
    "answer": "A",
    "explanation": "Wagner 1 ist oberflächlich, Wagner 2 reicht bis Sehne, Kapsel oder Knochen ohne Infektion, Wagner 3 geht mit Abszess oder Osteomyelitis einher, Wagner 4 mit lokaler Gangrän. Hier liegt Stufe 2 vor.",
    "id": 598
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welcher Befund spricht bei einem Patienten mit diabetischem Fußsyndrom eher für eine neuropathische als für eine ischämische Ursache?",
    "options": {
      "A": "Verzögerte Rekapillarisierung mit nächtlichem Ruheschmerz im Vorfuß",
      "B": "Kühler, blasser Fuß mit fehlenden Pulsen und schmerzhafter Zehennekrose in Ruhe und nachts",
      "C": "Warmer, rosiger Fuß mit tastbaren Pulsen und schmerzlosem Druckulkus an der Sohle",
      "D": "Trockene Gangrän an der Fußspitze mit kalter, glänzender Haut"
    },
    "answer": "C",
    "explanation": "Beim neuropathischen Fuß fehlt die Schmerzempfindung, die Durchblutung ist erhalten, und Ulzera entstehen an Druckstellen. Beim ischämischen Fuß dominieren Kälte, Blässe, fehlende Pulse und Schmerzen.",
    "id": 599
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welches Prinzip gilt für die Wahl der Amputationshöhe bei Extremitätenischämie?",
    "options": {
      "A": "So distal wie möglich, so proximal wie nötig, nach Durchblutung und Heilungsaussicht",
      "B": "Maßgeblich sind der Wunsch der Angehörigen und der Zeitplan des Operateurs",
      "C": "Regelhaft im Oberschenkel, weil dort die Heilung am besten verläuft",
      "D": "So proximal wie möglich, damit eine Nachamputation sicher vermieden wird und der Stumpf heilt"
    },
    "answer": "A",
    "explanation": "Ziel ist ein heilender Stumpf, der die Mobilisation mit Prothese erlaubt. Dazu wählt man die distalste Höhe, die noch ausreichend durchblutet ist. Eine zu tiefe Absetzung riskiert Heilungsstörungen, eine zu hohe Absetzung verschlechtert die Mobilität.",
    "id": 600
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein Amputierter klagt über brennende, einschießende Schmerzen im nicht mehr vorhandenen Fuß. Was ist ein sinnvoller Behandlungsansatz?",
    "options": {
      "A": "Antibiotikabehandlung über zwei Wochen wegen vermuteter Stumpfinfektion mit Fieber",
      "B": "Heparin in therapeutischer Dosis zur Behandlung des Gefäßverschlusses",
      "C": "Neuropathische Schmerztherapie, etwa mit Pregabalin, und Spiegeltherapie",
      "D": "Nachamputation ohne vorherige medikamentöse Therapieversuche"
    },
    "answer": "C",
    "explanation": "Phantomschmerz ist ein neuropathischer Schmerz, er spricht auf Antikonvulsiva, Antidepressiva und Spiegeltherapie an. Eine Infektion oder Thrombose liegt nicht vor.",
    "id": 601
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 34-jähriger starker Raucher hat schmerzhafte Durchblutungsstörungen an Fingern und Zehen und kleine Nekrosen. Welche Diagnose und Therapie sind vorrangig?",
    "options": {
      "A": "Arteriosklerose der Beckenarterien; aortobifemoraler Bypass in Allgemeinnarkose",
      "B": "Raynaud-Syndrom; Wärmeanwendung und Handschuhe bei Kälte",
      "C": "Thrombangiitis obliterans; Nikotinkarenz ist die wichtigste Maßnahme",
      "D": "Venöse Insuffizienz; Kompressionstherapie des Beins über Monate"
    },
    "answer": "C",
    "explanation": "Morbus Winiwarter-Buerger betrifft junge, meist männliche Raucher mit entzündlichem Verschluss kleiner und mittlerer Arterien. Nur der vollständige Rauchverzicht kann den Verlauf aufhalten, eine Bypassoperation ist meist nicht möglich.",
    "id": 602
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche Gefahr droht in erster Linie bei einem Aneurysma der A. poplitea?",
    "options": {
      "A": "Thromboembolie in die Unterschenkelarterien mit akuter Ischämie des Fußes",
      "B": "Ruptur mit schwerer Blutung in die Bauchhöhle und Schock",
      "C": "Kompression der Niere mit Harnstau und Nierenversagen",
      "D": "Lungenembolie durch Verschleppung eines Thrombus aus dem Aneurysma in die Lunge hinein"
    },
    "answer": "A",
    "explanation": "Popliteaaneurysmen rupturieren selten, embolisieren aber häufig in die Unterschenkelstrombahn. Sie sind oft beidseitig, deshalb wird die Gegenseite sonografisch mituntersucht und eine Aorta-Abklärung angeschlossen.",
    "id": 603
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 58-jähriger Mann hat Schmerzen im Gesäß beim Gehen, erektile Dysfunktion und fehlende Leistenpulse beidseits. Welches Syndrom liegt vor?",
    "options": {
      "A": "Raynaud-Syndrom mit anfallsartigen Gefäßspasmen der Finger",
      "B": "Leriche-Syndrom mit Verschluss der Aortenbifurkation",
      "C": "Paget-von-Schroetter-Syndrom durch eine Thrombose der Armvene",
      "D": "Subclavian-Steal-Syndrom durch eine Stenose der Armarterie"
    },
    "answer": "B",
    "explanation": "Der Verschluss der Aorta unmittelbar vor der Gabelung führt zu Claudicatio im Gesäß und Oberschenkel, fehlenden Leistenpulsen und Potenzstörung. Die Therapie besteht in Rekonstruktion, etwa mit einem aortobifemoralen Bypass.",
    "id": 604
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine 60-Jährige hat Schwindel bei Armarbeit, die Blutdruckwerte an beiden Armen unterscheiden sich um 40 mmHg. Welcher Mechanismus passt?",
    "options": {
      "A": "Aneurysma der Aorta ascendens mit Aortenklappeninsuffizienz",
      "B": "Stenose der A. carotis communis mit Amaurosis fugax und Sprachstörung",
      "C": "Venöse Stauung durch eine Thrombose der Armvene",
      "D": "Stenose der A. subclavia mit retrogradem Fluss in der gleichseitigen A. vertebralis"
    },
    "answer": "D",
    "explanation": "Beim Subclavian-Steal-Syndrom saugt der Arm bei Belastung Blut über die Vertebralarterie aus dem Hirnstamm ab. Eine Blutdruckdifferenz von mehr als 20 mmHg zwischen den Armen weist darauf hin.",
    "id": 605
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine 24-jährige Frau berichtet über beidseits weiß, blau, dann rot werdende Finger bei Kälte, ohne Hautveränderungen. Welche Aussage trifft zu?",
    "options": {
      "A": "Sekundäres Raynaud bei Sklerodermie; Immunsuppression ohne weitere Diagnostik",
      "B": "Primäres Raynaud-Syndrom; Kälteschutz und bei Bedarf ein Kalziumantagonist",
      "C": "Embolischer Verschluss der Armarterie; Notfall-Embolektomie am Folgetag",
      "D": "Thrombangiitis obliterans; Amputation der Fingerkuppen als Therapie"
    },
    "answer": "B",
    "explanation": "Symmetrische Anfälle bei jungen Frauen ohne Gewebeschäden sprechen für die primäre Form. Sie wird mit Kälteschutz und, falls nötig, Kalziumantagonisten behandelt. Bei asymmetrischem Beginn, Nekrosen oder Zeichen einer Kollagenose ist eine Abklärung erforderlich.",
    "id": 606
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welcher Untersuchungsbefund spricht für ein Lymphödem?",
    "options": {
      "A": "Hyperpigmentierung oberhalb des Innenknöchels mit Ekzem",
      "B": "Wadenkompressionsschmerz mit Spannungsgefühl im Unterschenkel und Überwärmung",
      "C": "Positives Stemmer-Zeichen mit nicht abhebbarer Hautfalte über der zweiten Zehe",
      "D": "Fehlende Fußpulse mit kalter Haut und Schmerz in Ruhe"
    },
    "answer": "C",
    "explanation": "Beim Lymphödem lässt sich die Haut an Zehen oder Fingern nicht abheben, das ist das Stemmer-Zeichen. Die Behandlung besteht in komplexer physikalischer Entstauung mit Lymphdrainage, Kompression und Bewegung.",
    "id": 607
  },
  {
    "domain": "gefaesschirurgie",
    "question": "In welcher Reihenfolge laufen die Phasen der sekundären Wundheilung ab?",
    "options": {
      "A": "Granulationsphase, Epithelisierungsphase, Reinigungsphase",
      "B": "Epithelisierungsphase, Reinigungsphase, dann die Granulationsphase",
      "C": "Narbenphase, Entzündungsphase, Granulationsphase",
      "D": "Reinigungsphase, Granulationsphase, Epithelisierungsphase"
    },
    "answer": "D",
    "explanation": "Zunächst reinigt sich die Wunde von Zelltrümmern, dann bildet sich Granulationsgewebe, schließlich deckt Epithel die Wunde. Die Narbenreifung schließt sich an. Eine Umkehr der Reihenfolge würde keine Heilung ergeben.",
    "id": 608
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine verschmutzte, infizierte Bauchdeckenwunde nach Gefäßoperation wird offen belassen und feucht versorgt. Welches Heilungsprinzip nutzt man damit?",
    "options": {
      "A": "Primäre Wundheilung nach einem Nahtverschluss der Wundränder",
      "B": "Sekundäre Wundheilung über die Bildung von Granulationsgewebe",
      "C": "Verzögerte Primärnaht nach Entfernung der Fäden am dritten Tag",
      "D": "Heilung per primam intentionem mit Klammernaht der Haut"
    },
    "answer": "B",
    "explanation": "Bei infizierten Wunden ist ein Nahtverschluss riskant, weil Abszesse entstehen. Offene Behandlung mit Wundspülung und Verbänden führt zur sekundären Heilung über Granulation, die allerdings länger dauert und eine breitere Narbe hinterlässt.",
    "id": 609
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Nach einem Herzkatheter über die rechte Leiste entwickelt ein Patient eine pulsierende, schmerzhafte Schwellung mit Strömungsgeräusch. Welche Diagnose ist wahrscheinlich?",
    "options": {
      "A": "Lymphozele der Leiste, Diagnose per Röntgenaufnahme des Beckens",
      "B": "Aneurysma spurium der A. femoralis, Diagnose per Duplexsonografie",
      "C": "Eingeklemmter Leistenbruch, Diagnose per Blutbild und Leukozyten",
      "D": "Tiefe Beinvenenthrombose, Diagnose per D-Dimer-Test im Blut und Kompression"
    },
    "answer": "B",
    "explanation": "Eine pulsierende Raumforderung an der Punktionsstelle mit Geräusch spricht für ein falsches Aneurysma, das mit dem Gefäß kommuniziert. Die Duplexsonografie sichert die Diagnose, Therapie ist Kompression, Thrombininjektion oder Operation.",
    "id": 610
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Warum wird bei Patienten vor einer großen Gefäßoperation die kardiale Situation besonders sorgfältig abgeklärt?",
    "options": {
      "A": "Gefäßpatienten haben häufig eine koronare Herzkrankheit, das perioperative Herzrisiko ist hoch",
      "B": "Herzmedikamente verhindern die Wundheilung am Bein und müssen vorab abgesetzt werden",
      "C": "Die Gefäßoperation wird direkt am Herzen durchgeführt und erfordert deshalb eine ausführliche Herzdiagnostik vorab",
      "D": "Herzkranke vertragen keine Narkose und erhalten daher eine Lokalanästhesie"
    },
    "answer": "A",
    "explanation": "Die Arteriosklerose ist eine Systemerkrankung. Wer eine pAVK oder ein Aneurysma hat, hat häufig auch koronare Läsionen. Deshalb wird das kardiale Risiko vor dem Eingriff eingeschätzt und die Therapie optimiert.",
    "id": 611
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine 71-jährige Patientin mit eGFR 35 ml/min benötigt eine CT-Angiografie und nimmt Metformin ein. Was ist sinnvoll?",
    "options": {
      "A": "Nutzen und Risiko abwägen, ausreichend hydrieren und Metformin rund um die Untersuchung pausieren",
      "B": "Kontrastmittel ohne weitere Maßnahmen geben, da die Niere kaum betroffen ist",
      "C": "Zusätzlich ein nichtsteroidales Antirheumatikum zum Schutz der Niere verordnen",
      "D": "Die Kontrastmitteluntersuchung vermeiden und stattdessen eine Röntgenaufnahme machen"
    },
    "answer": "A",
    "explanation": "Kontrastmittel können bei eingeschränkter Nierenfunktion akut schädigen, und Metformin birgt das Risiko einer Laktatazidose. Daher werden Hydrierung und Pause von Metformin bis zur Kontrolle der Nierenwerte empfohlen. Nichtsteroidale Antirheumatika schaden der Niere zusätzlich.",
    "id": 612
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche Aussage zum femoropoplitealen Bypass ist richtig?",
    "options": {
      "A": "Die eigene V. saphena magna bleibt meist länger offen als eine Kunststoffprothese",
      "B": "Kunststoffprothesen haben unterhalb des Knies die besten Offenheitsraten, auch gegenüber der Vene",
      "C": "Die Vene ist als Bypassmaterial wegen ihrer Klappen ungeeignet",
      "D": "Der Bypass wird zwischen Leiste und Hals angelegt"
    },
    "answer": "A",
    "explanation": "Bei Bypässen in den Unterschenkelbereich sind Venen überlegen, weil sie sich der Gefäßwand besser anpassen und weniger thrombosieren. Prothesen werden vorwiegend oberhalb des Knies oder bei fehlender Vene verwendet.",
    "id": 613
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Zwei Wochen nach Anlage eines Leistenbypasses mit Kunststoffprothese hat ein Patient Fieber, Schwellung und Rötung der Leiste. Woran ist zu denken?",
    "options": {
      "A": "Protheseninfekt, der bildgebend abgeklärt und häufig chirurgisch saniert werden muss",
      "B": "Reaktive Lymphknoten ohne Therapiebedarf nach der Operation",
      "C": "Gicht im Hüftgelenk mit Entzündungszeichen in der Umgebung",
      "D": "Harmlose Hautreizung durch das Nahtmaterial, die von selbst abklingt"
    },
    "answer": "A",
    "explanation": "Infektionen von Gefäßprothesen sind selten, aber gefährlich, weil Anastomosenblutung und Sepsis drohen. Neben Antibiotika ist oft die Entfernung oder der Ersatz der Prothese erforderlich.",
    "id": 614
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Wenige Stunden nach einer Karotisoperation schwillt der Hals zunehmend an, der Patient bekommt Luftnot. Was ist die richtige Maßnahme?",
    "options": {
      "A": "Nachblutung vermuten, die Wunde sofort öffnen und zur Revision in den Operationssaal bringen",
      "B": "Einen Kompressionsverband um den Hals anlegen und den Patienten zügig entlassen",
      "C": "Kühlpads auflegen und ein Antibiotikum verabreichen, dann kontrollieren",
      "D": "Beobachten und Schmerzmittel geben, bis die Schwellung abgeklungen ist"
    },
    "answer": "A",
    "explanation": "Ein Halshämatom kann die Atemwege komprimieren und ist ein Notfall. Die Wunde wird zur Entlastung geöffnet, die Atemwege werden gesichert und die Blutung operativ gestillt.",
    "id": 615
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein 45-Jähriger hat in der Gehstrecke einen Bereich mit Schmerzen im Unterschenkel, der sich beim Stehenbleiben erst nach Minuten bessert und beim Vorbeugen deutlich nachlässt. Was passt am besten?",
    "options": {
      "A": "Typische pAVK, weil die Besserung nach dem Stehenbleiben eintritt",
      "B": "Venöse Claudicatio durch eine Beinvenenthrombose",
      "C": "Neurogene Claudicatio bei Spinalkanalstenose, keine pAVK",
      "D": "Muskelkater nach einer ungewohnten körperlichen Belastung"
    },
    "answer": "C",
    "explanation": "Bei der pAVK lassen die Schmerzen im Stehen rasch nach, auch ohne Körperhaltungsänderung. Eine Besserung erst durch Vorbeugen oder Sitzen deutet auf die Einengung des Spinalkanals hin. Pulse und Duplex klären die Frage.",
    "id": 616
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Wie tastet man den Puls der A. tibialis posterior?",
    "options": {
      "A": "Zwischen erster und zweiter Zehe auf der Fußsohle (Plantarbogen)",
      "B": "Hinter dem Innenknöchel (Malleolus medialis)",
      "C": "Vor dem Außenknöchel auf dem Fußrücken (Malleolus lateralis)",
      "D": "In der Leiste unterhalb des Leistenbandes (Lig. inguinale)"
    },
    "answer": "B",
    "explanation": "Die A. tibialis posterior verläuft hinter dem Innenknöchel. Die A. dorsalis pedis tastet man auf dem Fußrücken, die A. femoralis in der Leiste, die A. poplitea in der Kniekehle.",
    "id": 617
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei der Ratschow-Lagerungsprobe hebt der Patient beide Beine und kreist die Füße. Was ist ein pathologischer Befund?",
    "options": {
      "A": "Beidseitige Schwellung der Unterschenkel nach der Übung",
      "B": "Einseitiges Abblassen und verzögerte, fleckige reaktive Rötung nach dem Aufsetzen",
      "C": "Zunahme der Venenzeichnung ohne Abblassen der Haut",
      "D": "Rasche, gleichmäßige Rötung beider Füße nach dem Aufsetzen binnen Sekunden"
    },
    "answer": "B",
    "explanation": "Die Probe zeigt eine eingeschränkte arterielle Perfusion, wenn ein Fuß beim Üben abblasst und nach dem Herunterhängen verzögert reagiert. Gleichmäßige schnelle Rötung spricht für normale Durchblutung.",
    "id": 618
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welcher LDL-Cholesterin-Zielwert gilt nach den europäischen Leitlinien für Patienten mit manifester pAVK und sehr hohem Risiko?",
    "options": {
      "A": "Unter 190 mg/dl wie bei Gesunden ohne Gefäßerkrankung",
      "B": "Unter 55 mg/dl und eine Senkung um mindestens die Hälfte des Ausgangswertes",
      "C": "Unter 70 mg/dl, wie bei Patienten mit mittlerem Risiko ohne manifeste Gefäßerkrankung",
      "D": "Unter 100 mg/dl bei Patienten mit und ohne Gefäßerkrankung gleichermaßen"
    },
    "answer": "B",
    "explanation": "Bei Patienten mit nachgewiesener atherosklerotischer Gefäßerkrankung wird ein LDL unter 55 mg/dl angestrebt. Höhere Zielwerte gelten für niedrigeres Risiko.",
    "id": 619
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Welche medikamentöse Dauerbehandlung ist nach infrainguinaler Revaskularisation üblich?",
    "options": {
      "A": "Acetylsalicylsäure 100 mg täglich oder Clopidogrel zur Thrombozytenaggregationshemmung",
      "B": "Eine Antibiotikaprophylaxe über mehrere Monate nach der Operation zur Infektvorbeugung",
      "C": "Ein nichtsteroidales Antirheumatikum zur Schmerzlinderung",
      "D": "Heparin in therapeutischer Dosis über mehrere Jahre"
    },
    "answer": "A",
    "explanation": "Die Thrombozytenaggregationshemmung dient der Offenheit des Gefäßes und der Senkung kardiovaskulärer Ereignisse. Die Kombination mit Statinen und Rauchstopp gehört zur Basistherapie.",
    "id": 620
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein junger Sportler hat nach intensivem Training eine schmerzhafte, bläulich geschwollene rechte Armschwellung. Welche Diagnose ist zu erwägen?",
    "options": {
      "A": "Lymphödem nach einer Brustoperation mit Lymphknotenentfernung",
      "B": "Paget-von-Schroetter-Syndrom, eine Thrombose der V. subclavia nach Anstrengung",
      "C": "Akuter Verschluss der A. brachialis durch eine Embolie aus dem Herzen",
      "D": "Kompartmentsyndrom der Hand nach Anlage eines Gipsverbandes am Unterarm vor einer Woche"
    },
    "answer": "B",
    "explanation": "Die Anstrengungsthrombose betrifft die V. subclavia oder axillaris, oft bei Einengung im Schultergürtel. Behandelt wird mit Antikoagulation und gegebenenfalls Beseitigung der Engstelle.",
    "id": 621
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Nach Stripping der V. saphena magna bis zum Knöchel bemerkt eine Patientin ein Taubheitsgefühl am medialen Unterschenkel. Welcher Nerv ist wahrscheinlich betroffen?",
    "options": {
      "A": "N. peroneus communis am Köpfchen der Fibula, der das Bein innerviert",
      "B": "N. tibialis in der Kniekehle",
      "C": "N. saphenus, der die V. saphena magna begleitet",
      "D": "N. ischiadicus im Verlauf am Oberschenkel"
    },
    "answer": "C",
    "explanation": "Der sensible N. saphenus verläuft eng an der V. saphena magna und kann beim Stripping gereizt werden. Deshalb wird nur bis zum Knie gestrippt oder endovenös ohne Strippen gearbeitet.",
    "id": 622
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Warum sind Becken-Bein-Venenthrombosen links häufiger als rechts?",
    "options": {
      "A": "Die linke Beckenvene besitzt weniger Klappen und einen engeren Durchmesser als die rechte",
      "B": "Die rechte Beinseite wird bei den meisten Menschen häufiger bewegt",
      "C": "Das Herz liegt links und erzeugt dort einen höheren Druck in der Vene",
      "D": "Die rechte A. iliaca communis überkreuzt die linke V. iliaca communis und kann sie komprimieren"
    },
    "answer": "D",
    "explanation": "Die anatomische Engstelle der linken V. iliaca communis unter der rechten Beckenarterie begünstigt Stase und Thrombose. Das ist das May-Thurner-Syndrom und sollte bei jüngeren Patientinnen mit linksseitiger Thrombose bedacht werden.",
    "id": 623
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein Patient unter Phenprocoumon soll elektiv am Gefäß operiert werden. Wie gehen Sie vor?",
    "options": {
      "A": "Am Operationstag Protamin geben, um die Wirkung rasch aufzuheben",
      "B": "Auf Acetylsalicylsäure umstellen und am Operationstag damit beginnen",
      "C": "Phenprocoumon weitergeben, den INR vor der Operation nicht beachten und auf Bridging verzichten",
      "D": "Phenprocoumon rechtzeitig pausieren, INR kontrollieren und Bridging nach Thromboembolierisiko festlegen"
    },
    "answer": "D",
    "explanation": "Für eine elektive Operation wird der Vitamin-K-Antagonist einige Tage vorher abgesetzt, der INR kontrolliert und bei hohem Thromboembolierisiko mit Heparin überbrückt. Protamin ist kein Antidot für Phenprocoumon.",
    "id": 624
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine oberflächliche Thrombophlebitis der Unterschenkelvene ist 8 Zentimeter lang. Was ist zu empfehlen?",
    "options": {
      "A": "Operative Entfernung des betroffenen Venenabschnitts am Folgetag",
      "B": "Kühlung und ein Antibiotikum über zwei Tage, ohne Bildgebung",
      "C": "Duplexsonografie und prophylaktische Antikoagulation über mehrere Wochen",
      "D": "Kompression und Kühlung ohne Antikoagulation, Kontrolle nach vier Wochen im Verlauf"
    },
    "answer": "C",
    "explanation": "Ab einer Ausdehnung von etwa 5 Zentimetern oder Nähe zur Einmündung in das tiefe System ist ein Thromboserisiko gegeben. Man klärt per Duplex ab und antikoaguliert, zusätzlich Kompression und Bewegung.",
    "id": 625
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Nach einer tiefen Beinvenenthrombose klagt ein Patient Monate später über Schweregefühl, Ödem und Hautveränderungen am Unterschenkel. Welche Maßnahme ist die Basistherapie?",
    "options": {
      "A": "Bettruhe mit Hochlagerung der Beine über viele Wochen",
      "B": "Konsequente Kompressionstherapie und Bewegung im Alltag",
      "C": "Hochdosierte Cortisoncreme als Langzeitbehandlung der Haut",
      "D": "Amputation der betroffenen Extremität zur Beschwerdelinderung"
    },
    "answer": "B",
    "explanation": "Das postthrombotische Syndrom entsteht durch Klappenzerstörung und Abflussstörung. Kompression, Gehen und Hochlagern im Wechsel verbessern den venösen Rückfluss und beugen Ulzera vor.",
    "id": 626
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei einem 59-Jährigen zeigt die Angiografie eine kurzstreckige, 4 Zentimeter lange Stenose der A. iliaca communis mit Claudicatio. Welches Verfahren ist typischerweise bevorzugt?",
    "options": {
      "A": "Oberschenkelamputation wegen drohender Ischämie",
      "B": "Endovaskuläre Therapie mit Ballondilatation und gegebenenfalls Stent",
      "C": "Konservative Therapie ohne Möglichkeit eines Eingriffs",
      "D": "Aortobifemoraler Bypass mit Kunststoffprothese in Vollnarkose und Intensivüberwachung"
    },
    "answer": "B",
    "explanation": "Kurzstreckige Stenosen und Verschlüsse der Beckenarterien sind gut für Ballondilatation und Stent geeignet, mit niedriger Komplikationsrate. Lange, komplexe Verschlüsse werden eher operativ überbrückt.",
    "id": 627
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Ein Patient mit Beinvenenthrombose erhält Rivaroxaban. Welches Schema gilt für die Initialtherapie?",
    "options": {
      "A": "40 mg einmal täglich subkutan über 21 Tage mit Nachkontrolle",
      "B": "20 mg zweimal täglich über 21 Tage, danach 10 mg einmal täglich zu den Mahlzeiten",
      "C": "5 mg einmal täglich über sechs Wochen, danach eine Pause",
      "D": "15 mg zweimal täglich über 21 Tage, danach 20 mg einmal täglich zu einer Mahlzeit"
    },
    "answer": "D",
    "explanation": "Rivaroxaban wird bei venöser Thromboembolie anfangs höher dosiert, dann reduziert, und soll zur Resorption mit Nahrung eingenommen werden. Das subkutane Schema gehört zu niedermolekularem Heparin.",
    "id": 628
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Bei welchem Befund ist eine Sklerosierungstherapie von Besenreisern oder Krampfadern kontraindiziert?",
    "options": {
      "A": "Wunsch der Patientin nach einer Behandlung im Sommer",
      "B": "Kosmetisch störende Besenreiser an den Oberschenkeln und Unterschenkeln",
      "C": "Kosmetisch störende Besenreiser nach einer Pause von mehreren Wochen im Winter",
      "D": "Eine akute tiefe Beinvenenthrombose im betroffenen Bein"
    },
    "answer": "D",
    "explanation": "Das Sklerosierungsmittel schädigt die Venenwand und könnte eine bestehende Thrombose in das tiefe System verlagern oder ausdehnen. Besenreiser und kleine Varizen gehören dagegen zu den klassischen Indikationen.",
    "id": 629
  },
  {
    "domain": "gefaesschirurgie",
    "question": "Eine 52-Jährige hat nach einem langen Flug eine plötzliche Atemnot und Brustschmerz, einen Tag zuvor war das Bein geschwollen. Welche Verdachtsdiagnose muss zuerst abgeklärt werden?",
    "options": {
      "A": "Akute Bronchitis, die mit Hustensaft und Inhalation behandelt werden kann",
      "B": "Refluxkrankheit mit Sodbrennen und Reizhusten nach dem Essen",
      "C": "Interkostalneuralgie, die sich mit Wärme und Ruhe bessert",
      "D": "Lungenembolie als Komplikation einer tiefen Beinvenenthrombose"
    },
    "answer": "D",
    "explanation": "Akute Dyspnoe nach Beinschwellung spricht für Embolie aus einer Beinvenenthrombose. Sie ist lebensgefährlich, und die Abklärung mit CT-Angiografie und Beginn der Antikoagulation haben Vorrang.",
    "id": 630
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine 68-jährige Patientin mit Kolonkarzinom hat Schmerzen (NRS 5) unter Paracetamol und Metamizol. Welches Präparat passt im WHO-Stufenschema zur Stufe II?",
    "options": {
      "A": "Oxycodon als retardierte Tablette in niedriger Dosis",
      "B": "Ibuprofen in der Höchstdosis als Stufe-II-Präparat",
      "C": "Tilidin in Kombination mit Naloxon als schwaches Opioid",
      "D": "Fentanyl als transdermales Pflaster in kleinster Stärke"
    },
    "answer": "C",
    "explanation": "Stufe II umfasst schwache Opioide wie Tilidin/Naloxon und Tramadol. Oxycodon und Fentanyl gehören zu den starken Opioiden der Stufe III, Ibuprofen ist ein Nichtopioid der Stufe I.",
    "id": 631
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient nimmt 60 mg orales Morphin pro Tag. Er soll auf intravenöses Morphin umgestellt werden (Faustregel oral zu intravenös 3:1). Welche Tagesdosis ist ungefähr gleichwertig?",
    "options": {
      "A": "Etwa 30 mg intravenöses Morphin täglich",
      "B": "Etwa 60 mg intravenöses Morphin pro Tag",
      "C": "Etwa 20 mg intravenöses Morphin pro Tag",
      "D": "Etwa 180 mg intravenöses Morphin pro Tag"
    },
    "answer": "C",
    "explanation": "Die parenterale Gabe wird nicht so stark verstoffwechselt, daher wird bei 3:1 durch drei geteilt: 60 mg geteilt durch 3 ergibt 20 mg. Eine Multiplikation oder die unveränderte Dosis würde zu einer gefährlichen Überdosierung führen.",
    "id": 632
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient erhält 120 mg orales Morphin pro Tag und soll auf orales Hydromorphon wechseln (Näherung 5:1). Welche Tagesdosis Hydromorphon wird rechnerisch angesetzt?",
    "options": {
      "A": "Rechnerisch 24 mg Hydromorphon oral pro Tag",
      "B": "Rechnerisch 60 mg Hydromorphon oral pro Tag",
      "C": "Rechnerisch 12 mg Hydromorphon oral pro Tag",
      "D": "Rechnerisch 600 mg Hydromorphon oral pro Tag"
    },
    "answer": "A",
    "explanation": "Hydromorphon ist etwa fünfmal stärker wirksam als Morphin, deshalb gilt 120 geteilt durch 5 gleich 24 mg. Bei einer Opioidrotation wird die errechnete Dosis zusätzlich meist vorsichtig reduziert.",
    "id": 633
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Faustregel: Orales Morphin zu oralem Oxycodon verhält sich wie 2:1. Ein Patient benötigt 80 mg orales Morphin pro Tag. Welche Oxycodon-Tagesdosis entspricht dem?",
    "options": {
      "A": "Rund 160 mg orales Oxycodon pro Tag",
      "B": "Rund 80 mg orales Oxycodon pro Tag",
      "C": "Rund 20 mg orales Oxycodon pro Tag",
      "D": "Rund 40 mg orales Oxycodon pro Tag"
    },
    "answer": "D",
    "explanation": "Oxycodon wirkt etwa doppelt so stark wie Morphin, sodass 80 mg Morphin ungefähr 40 mg Oxycodon entsprechen. Die Verdopplung wäre ein Rechenfehler in die falsche Richtung.",
    "id": 634
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient nimmt 200 mg Tramadol pro Tag ein und wird auf orales Morphin umgestellt (Faustregel Tramadol zu Morphin 10:1). Welche Dosis ist gleichwertig?",
    "options": {
      "A": "Ungefähr 20 mg orales Morphin pro Tag",
      "B": "Ungefähr 200 mg orales Morphin pro Tag",
      "C": "Ungefähr 100 mg orales Morphin je Tag",
      "D": "Ungefähr 2000 mg orales Morphin pro Tag"
    },
    "answer": "A",
    "explanation": "Tramadol ist nur etwa ein Zehntel so stark wie Morphin: 200 mg geteilt durch 10 ergibt 20 mg. Wer die Dosis gleich lässt, würde den Patienten um das Zehnfache überdosieren.",
    "id": 635
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Tumorpatient erhält 120 mg orales Morphin retard pro Tag. Für Durchbruchschmerzen wird Morphin ohne Retardierung gewählt. Welche Einzeldosis entspricht der Faustregel von einem Sechstel der Tagesdosis?",
    "options": {
      "A": "Eine Einzeldosis von 60 mg unretardiertem Morphin oral",
      "B": "Eine Einzeldosis von 20 mg unretardiertem Morphin oral",
      "C": "Eine Einzeldosis von 40 mg unretardiertem Morphin oral",
      "D": "Eine Einzeldosis von 5 mg unretardiertem Morphin oral"
    },
    "answer": "B",
    "explanation": "Ein Sechstel von 120 mg sind 20 mg. Die Bedarfsdosis orientiert sich an der Tagesdosis, damit sie wirksam, aber nicht überdosiert ist.",
    "id": 636
  },
  {
    "domain": "schmerz_palliativ",
    "question": "In welchem Intervall wird ein transdermales Fentanylpflaster üblicherweise gewechselt?",
    "options": {
      "A": "Täglich, jeweils zur gleichen Uhrzeit",
      "B": "Zweitägig, jeweils im Wechsel der Körperseite",
      "C": "Alle 72 Stunden, also dreimal pro Woche",
      "D": "Wöchentlich, jeweils am gleichen Wochentag"
    },
    "answer": "C",
    "explanation": "Fentanylpflaster setzen den Wirkstoff über drei Tage frei. Ein tägliches oder wöchentliches Wechseln entspricht nicht der Zulassung.",
    "id": 637
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin mit Fentanylpflaster bekommt eine Pneumonie mit Fieber von 39,5 °C. Welches Risiko ist hierbei zu bedenken?",
    "options": {
      "A": "Durch Fieber sinkt die Aufnahme, sodass der Schmerz unbehandelt bleibt",
      "B": "Durch Fieber wird Fentanyl in der Leber stärker abgebaut, es kommt zum Entzug",
      "C": "Fieber erhöht die Aufnahme, es droht eine Überdosierung",
      "D": "Durch Fieber löst sich das Pflaster, es kommt zum Wirkverlust"
    },
    "answer": "C",
    "explanation": "Wärme und Fieber erhöhen die Resorption aus dem Pflaster und können Atemdepression und Sedierung auslösen. Deshalb sind Wärmflaschen und Heizkissen auf dem Pflaster ebenfalls tabu.",
    "id": 638
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein 72-jähriger Patient beginnt eine Therapie mit retardiertem Morphin. Welche Begleitmaßnahme ist zu Beginn angezeigt?",
    "options": {
      "A": "Ein Abführmittel wird erst nach dem dritten Tag ohne Stuhlgang angesetzt",
      "B": "Ballaststoffreiche Kost wird als Ersatz für ein Abführmittel empfohlen",
      "C": "Ein Abführmittel wie Macrogol wird vorsorglich mitverordnet",
      "D": "Eine Obstipation wird erst nach Gewöhnung an das Opioid erwartet"
    },
    "answer": "C",
    "explanation": "Opioide verursachen fast bei allen Patienten eine Obstipation, an die keine Toleranz entsteht. Daher wird prophylaktisch ein Laxans gegeben, zum Beispiel Macrogol.",
    "id": 639
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin unter Morphin ist schwer erweckbar, hat Stecknadelpupillen und eine Atemfrequenz von 6 pro Minute. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Flumazenil als Bolus intravenös in voller Standarddosis geben",
      "B": "Physostigmin intravenös langsam injizieren und die Atmung abwarten",
      "C": "Atropin intravenös geben, um die Pupillen zu erweitern",
      "D": "Naloxon in kleinen Schritten intravenös titrieren, bis die Atmung ausreicht"
    },
    "answer": "D",
    "explanation": "Das Bild zeigt eine Opioidintoxikation, Antidot ist Naloxon. Es wird fraktioniert gegeben, damit kein akutes Entzugssyndrom mit Schmerzkrise ausgelöst wird; Flumazenil wirkt nur gegen Benzodiazepine.",
    "id": 640
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein 80-jähriger Patient mit Pankreaskarzinom hat eine GFR von 15 ml/min. Welches Opioid ist wegen seines aktiven Metaboliten zu meiden?",
    "options": {
      "A": "Morphin, weil sich Morphin-6-glucuronid ansammelt",
      "B": "Fentanyl, weil sich ein aktiver Metabolit im Fettgewebe ansammelt",
      "C": "Buprenorphin, weil es renal als Ganzes unverändert ausgeschieden wird",
      "D": "Hydromorphon, weil es in der Niere zu Morphin umgebaut wird"
    },
    "answer": "A",
    "explanation": "Morphin-6-glucuronid wird renal ausgeschieden und kumuliert bei Niereninsuffizienz mit Sedierung und Atemdepression. Fentanyl, Buprenorphin und Hydromorphon sind besser geeignet.",
    "id": 641
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche schwere unerwünschte Wirkung ist für Metamizol typisch und erfordert Aufklärung?",
    "options": {
      "A": "Nephrokalzinose nach mehrmonatiger Einnahme",
      "B": "Ototoxizität mit bleibendem Hörverlust",
      "C": "Hyperkaliämie mit Herzrhythmusstörungen",
      "D": "Agranulozytose, die plötzlich auftreten kann"
    },
    "answer": "D",
    "explanation": "Metamizol kann selten eine Agranulozytose auslösen, deshalb werden Patienten bei Fieber oder Halsschmerzen zum Arzt geschickt. Die anderen Wirkungen sind nicht typisch für Metamizol.",
    "id": 642
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Warum wird Metamizol intravenös langsam als Kurzinfusion und nicht als schneller Bolus gegeben?",
    "options": {
      "A": "Ein schneller Bolus kann einen starken Blutdruckabfall bis zum Schock auslösen",
      "B": "Ein schneller Bolus kann eine akute Hyperglykämie mit Ketose auslösen",
      "C": "Ein schneller Bolus führt zu einer lokalen Venenentzündung mit Thrombose",
      "D": "Ein schneller Bolus bewirkt eine rasche Atemdepression"
    },
    "answer": "A",
    "explanation": "Bei rascher Injektion kann es zu Hypotonie und Kreislaufschock kommen. Daher wird Metamizol verdünnt über mindestens 15 Minuten infundiert.",
    "id": 643
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein 52 kg schwerer, kachektischer Patient mit chronischem Alkoholkonsum soll Paracetamol erhalten. Was ist zu beachten?",
    "options": {
      "A": "Die Dosis wird erhöht, weil Alkohol die Wirkung abschwächt",
      "B": "Die Dosis bleibt gleich, weil der Körper schnell Toleranz entwickelt",
      "C": "Die Tageshöchstdosis wird gesenkt, da das Risiko für einen Leberschaden erhöht ist",
      "D": "Paracetamol wird durch Acetylsalicylsäure ersetzt, um Leberbelastung zu sparen"
    },
    "answer": "C",
    "explanation": "Bei Mangelernährung, Alkoholkrankheit und Lebervorschädigung sind die Glutathionspeicher klein, der toxische Metabolit NAPQI wird schlechter entgiftet. Antidot bei Überdosis ist Acetylcystein.",
    "id": 644
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein 74-jähriger Patient mit früherem Magenulkus soll wegen Knochenschmerzen Ibuprofen erhalten. Welche Aussage ist richtig?",
    "options": {
      "A": "Ein NSAR ist unbedenklich, da Ibuprofen als magenschonend gilt",
      "B": "Ein NSAR nur mit Protonenpumpenhemmer oder gar nicht geben",
      "C": "Ein NSAR wird mit einem Antazidum gleichzeitig eingenommen und gilt dann als verträglich",
      "D": "Ein NSAR wird mit Kortison kombiniert, um die Schleimhaut zu schützen"
    },
    "answer": "B",
    "explanation": "Ulkusanamnese, höheres Alter und Kortison erhöhen das Blutungsrisiko deutlich. Ein Protonenpumpenhemmer senkt das Risiko, die Kombination mit Kortison erhöht es dagegen.",
    "id": 645
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient hat nach einem Herpes zoster seit drei Monaten brennende Schmerzen im Thorax. Welche Substanz gehört zur Erstlinientherapie dieser Neuralgie?",
    "options": {
      "A": "Gabapentin oder Pregabalin",
      "B": "Ibuprofen in hoher Dosis",
      "C": "Metamizol als Dauertherapie",
      "D": "Paracetamol als Monotherapie"
    },
    "answer": "A",
    "explanation": "Bei neuropathischen Schmerzen wirken Gabapentinoide und trizyklische Antidepressiva, klassische Analgetika wie Ibuprofen, Metamizol und Paracetamol helfen kaum.",
    "id": 646
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein 63-jähriger Patient klagt über blitzartige einschießende Gesichtsschmerzen im Bereich der Wange, ausgelöst durch Kauen. Welches Medikament ist Mittel der ersten Wahl?",
    "options": {
      "A": "Amitriptylin",
      "B": "Carbamazepin",
      "C": "Sumatriptan",
      "D": "Tilidin"
    },
    "answer": "B",
    "explanation": "Das Bild entspricht einer Trigeminusneuralgie, für die Carbamazepin am besten belegt ist. Sumatriptan wirkt bei Migräne, Opioide helfen bei dieser Form kaum.",
    "id": 647
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Nebenwirkung ist unter Gabapentinoiden besonders häufig, vor allem zu Beginn der Therapie?",
    "options": {
      "A": "Bradykardie mit AV-Block ersten Grades",
      "B": "Agranulozytose mit Fieber und Halsschmerzen",
      "C": "Hypoglykämie mit Schweißausbruch",
      "D": "Schwindel, Sedierung und periphere Ödeme"
    },
    "answer": "D",
    "explanation": "Schwindel, Müdigkeit und Ödeme sind die typischen Effekte. Deshalb wird langsam aufdosiert und bei Niereninsuffizienz die Dosis angepasst.",
    "id": 648
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Bei welcher Begleiterkrankung ist Amitriptylin als Koanalgetikum problematisch?",
    "options": {
      "A": "Prostatahyperplasie mit Restharnbildung",
      "B": "Hypothyreose mit erniedrigtem Stoffwechsel",
      "C": "Leichtes Asthma bronchiale ohne Dauermedikation",
      "D": "Gastroösophageale Refluxkrankheit ohne Komplikation"
    },
    "answer": "A",
    "explanation": "Trizyklika wirken anticholinerg und können Harnverhalt, Obstipation, Mundtrockenheit und Tachykardie auslösen. Auch Glaukom und Rhythmusstörungen sind Gegenanzeigen.",
    "id": 649
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Bei Knochenmetastasen eines Mammakarzinoms bestehen belastungsabhängige Schmerzen. Welche Substanzgruppe senkt zusätzlich das Risiko für Skelettkomplikationen?",
    "options": {
      "A": "Statine in niedriger Dosis",
      "B": "Vitamin-K-Antagonisten",
      "C": "Protonenpumpenhemmer",
      "D": "Bisphosphonate"
    },
    "answer": "D",
    "explanation": "Bisphosphonate und Denosumab hemmen den Knochenabbau, lindern Schmerzen und mindern pathologische Frakturen. Die lokale Bestrahlung ist ein weiterer wichtiger Baustein.",
    "id": 650
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin mit Hirnmetastasen hat morgendlichen Kopfschmerz mit Erbrechen. Welche Substanz lindert die Beschwerden durch Rückbildung des Ödems?",
    "options": {
      "A": "Pregabalin",
      "B": "Metamizol",
      "C": "Lorazepam",
      "D": "Dexamethason"
    },
    "answer": "D",
    "explanation": "Glukokortikoide verringern das perifokale Ödem und senken den Hirndruck. Die genannten Alternativen beeinflussen das Ödem nicht.",
    "id": 651
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Bei einer Patientin mit maligner Darmobstruktion durch ein Ovarialkarzinom ist die Obstruktion komplett. Welches Medikament ist bei diesem Befund kontraindiziert?",
    "options": {
      "A": "Butylscopolamin als Spasmolytikum",
      "B": "Metoclopramid als Prokinetikum",
      "C": "Octreotid als Sekretionshemmer",
      "D": "Haloperidol als Antiemetikum"
    },
    "answer": "B",
    "explanation": "Ein Prokinetikum steigert die Peristaltik gegen einen mechanischen Widerstand und kann Koliken und Perforation auslösen. Die drei anderen Substanzen werden in dieser Situation eingesetzt.",
    "id": 652
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Sterbender hat eine laute Rasselatmung und die Angehörigen sind beunruhigt. Welche Maßnahme ist angemessen?",
    "options": {
      "A": "Bronchiales Absaugen in halbstündigem Abstand mit tiefem Sog",
      "B": "Ein Antibiotikum intravenös gegen eine vermutete Pneumonie",
      "C": "Hochdosierter Sauerstoff über Maske zur Verbesserung der Sättigung",
      "D": "Butylscopolamin subkutan geben und den Angehörigen die Ursache erklären"
    },
    "answer": "D",
    "explanation": "Rasselatmung entsteht durch Sekret im Rachen, das der Sterbende nicht mehr abhusten kann. Anticholinergika reduzieren die Sekretion, Absaugen und Antibiotika belasten den Patienten ohne Nutzen.",
    "id": 653
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient mit fortgeschrittenem Bronchialkarzinom leidet unter Atemnot trotz normaler Sättigung. Was ist zur symptomatischen Therapie am besten belegt?",
    "options": {
      "A": "Routinemäßige Gabe von Sauerstoff bei normaler Sättigung",
      "B": "Niedrig dosiertes orales Morphin",
      "C": "Regelmäßige Gabe von Theophyllin",
      "D": "Antibiotika nach festem Schema"
    },
    "answer": "B",
    "explanation": "Opioide verringern die Atemnot als Symptom, auch bei normaler Sauerstoffsättigung. Sauerstoff hilft nur bei Hypoxämie.",
    "id": 654
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Sterbender ist unruhig, verwirrt und sieht Gestalten im Zimmer. Welche Therapie ist zuerst sinnvoll?",
    "options": {
      "A": "Diazepam als Monotherapie in hoher Dosis",
      "B": "Haloperidol in niedriger Dosis",
      "C": "Amitriptylin zur Nacht",
      "D": "Metamizol intravenös"
    },
    "answer": "B",
    "explanation": "Es handelt sich um ein terminales Delir, bei dem Antipsychotika wie Haloperidol erste Wahl sind. Benzodiazepine können das Delir verstärken und werden nur bei Bedarf zusätzlich gegeben.",
    "id": 655
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient im Sterben bleibt trotz Haloperidol sehr unruhig und ängstlich. Welches Medikament kommt als Nächstes in Betracht?",
    "options": {
      "A": "Midazolam subkutan in niedriger Anfangsdosis",
      "B": "Ibuprofen als Kurzinfusion",
      "C": "Loperamid in Tropfenform",
      "D": "Prednisolon als Stoßtherapie über mehrere Tage"
    },
    "answer": "A",
    "explanation": "Bei therapierefraktärer Unruhe wird ein Benzodiazepin wie Midazolam ergänzt. Es lindert Angst und Unruhe, Ibuprofen, Loperamid und Prednisolon haben darauf keinen Effekt.",
    "id": 656
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin unter Morphin klagt in der ersten Woche über Übelkeit. Welche Wirkstoffgruppe wirkt gezielt auf die Chemorezeptortriggerzone?",
    "options": {
      "A": "Anticholinergika wie Butylscopolamin",
      "B": "Laxanzien wie Lactulose",
      "C": "Antidiarrhoika wie Loperamid",
      "D": "Dopaminantagonisten wie Haloperidol"
    },
    "answer": "D",
    "explanation": "Opioide stimulieren die Chemorezeptortriggerzone über Dopaminrezeptoren. Haloperidol blockiert diese Rezeptoren.",
    "id": 657
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Was beschreibt eine palliative Sedierung am treffendsten?",
    "options": {
      "A": "Gabe hoher Opioiddosen, um den Todeseintritt gezielt zu beschleunigen",
      "B": "Gabe von Beruhigungsmitteln auf Wunsch der Angehörigen, um Ruhe zu erreichen",
      "C": "Gabe einer Narkose im Operationssaal zur Vorbereitung der Beatmung",
      "D": "Gabe sedierender Medikamente zur Linderung nicht kontrollierbarer Leiden"
    },
    "answer": "D",
    "explanation": "Ziel der palliativen Sedierung ist die Symptomlinderung, die Dosis wird am Symptom ausgerichtet. Sie ist keine Tötung und braucht eine Indikation, Einwilligung und Dokumentation.",
    "id": 658
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient mit unheilbarem Krebs bittet ausdrücklich darum, dass der Arzt ihm eine tödliche Spritze gibt. Wie ist die Rechtslage?",
    "options": {
      "A": "Die Tötung ist straffrei, wenn der Patient den Wunsch schriftlich notiert",
      "B": "Die Tötung ist erlaubt, wenn zwei Ärzte die Prognose bestätigen",
      "C": "Die Tötung auf Verlangen bleibt trotz des Wunsches nach § 216 StGB strafbar",
      "D": "Die Tötung ist zulässig, wenn die Ethikkommission zustimmt"
    },
    "answer": "C",
    "explanation": "Die aktive Tötung auf Verlangen ist strafbar. Davon zu unterscheiden sind der Verzicht auf lebenserhaltende Maßnahmen und die Symptomlinderung.",
    "id": 659
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Was entschied das Bundesverfassungsgericht 2020 zum Thema Suizidhilfe?",
    "options": {
      "A": "Das Verbot der Tötung auf Verlangen (§ 216 StGB) wurde für nichtig erklärt",
      "B": "Die ärztliche Suizidhilfe wurde zur Pflicht der Krankenhäuser erklärt",
      "C": "Der § 217 StGB wurde für nichtig erklärt",
      "D": "Die Patientenverfügung wurde für unwirksam bei Suizidwunsch erklärt"
    },
    "answer": "C",
    "explanation": "Das Gericht sah im Recht auf selbstbestimmtes Sterben ein Grundrecht und hob § 217 StGB auf. § 216 StGB bleibt bestehen, eine Pflicht zur Suizidhilfe gibt es nicht.",
    "id": 660
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein einwilligungsfähiger Patient mit fortgeschrittener Lungenerkrankung lehnt eine Beatmung ab. Wie ist dies zu bewerten?",
    "options": {
      "A": "Der Verzicht ist eine strafbare Unterlassung, weil Leben Vorrang hat",
      "B": "Der Verzicht gilt erst, wenn die Familie einstimmig zustimmt",
      "C": "Der Verzicht auf die Maßnahme entspricht dem Patientenwillen und ist zulässig",
      "D": "Der Verzicht muss von einem Gericht genehmigt werden"
    },
    "answer": "C",
    "explanation": "Jede ärztliche Maßnahme braucht die Einwilligung des Patienten. Wird sie verweigert, ist das Beenden oder Unterlassen der Behandlung rechtmäßig.",
    "id": 661
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Voraussetzung muss eine Patientenverfügung erfüllen, damit sie nach § 1827 BGB bindet?",
    "options": {
      "A": "Sie muss notariell beglaubigt und in zweijährigem Abstand erneuert sein",
      "B": "Sie muss von zwei Ärzten gegengezeichnet und archiviert sein",
      "C": "Sie muss vom Betreuungsgericht für gültig erklärt worden sein",
      "D": "Sie ist schriftlich und passt auf die aktuelle Situation"
    },
    "answer": "D",
    "explanation": "Die Verfügung wird von einem Volljährigen schriftlich verfasst und ist bindend, wenn sie die konkrete Situation beschreibt. Notar, Erneuerung oder Gericht sind nicht vorgeschrieben.",
    "id": 662
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Worin unterscheidet sich eine Vorsorgevollmacht von einer Patientenverfügung?",
    "options": {
      "A": "Die Vollmacht legt Behandlungswünsche fest, die Verfügung benennt eine Person",
      "B": "Die Vollmacht benennt eine Person, die Verfügung regelt Wünsche",
      "C": "Die Vollmacht gilt für Ärzte, die Verfügung gilt für Angehörige",
      "D": "Die Vollmacht wird vom Gericht erteilt, die Verfügung vom Hausarzt"
    },
    "answer": "B",
    "explanation": "Der Bevollmächtigte setzt den Willen des Patienten durch und ist Ansprechpartner des Arztes. Beide Dokumente ergänzen sich sinnvoll.",
    "id": 663
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein bewusstloser Patient hat keine Patientenverfügung. Wie wird über eine neue Behandlung entschieden?",
    "options": {
      "A": "Der Arzt entscheidet ohne Rücksprache nach der medizinischen Indikation",
      "B": "Die ältesten Angehörigen entscheiden per Abstimmung",
      "C": "Die Klinikleitung entscheidet nach Kosten und Nutzen",
      "D": "Der mutmaßliche Wille wird mit dem Betreuer ermittelt"
    },
    "answer": "D",
    "explanation": "Fehlt eine verbindliche Verfügung, zählen frühere Äußerungen, Wertvorstellungen und Überzeugungen des Patienten. Dies wird im Dialog festgestellt und dokumentiert.",
    "id": 664
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Bei einem Patienten mit weit fortgeschrittener Leberzirrhose wird über eine Therapiezieländerung nachgedacht. Welche Reihenfolge der Schritte ist richtig?",
    "options": {
      "A": "Zuerst die Wünsche der Angehörigen erfragen, dann die Indikation festlegen und dokumentieren",
      "B": "Zuerst die Therapie beenden, dann den Patientenwillen im Nachhinein klären",
      "C": "Zuerst die Kosten der Maßnahmen berechnen, dann den Willen berücksichtigen",
      "D": "Zuerst die ärztliche Indikation prüfen, dann den Patientenwillen klären und beides dokumentieren"
    },
    "answer": "D",
    "explanation": "Eine Maßnahme muss medizinisch indiziert sein, erst dann entscheidet der Patientenwille über Durchführung oder Verzicht. Die Entscheidung wird nachvollziehbar dokumentiert.",
    "id": 665
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Aussage zur Ernährung und Flüssigkeitszufuhr in der Sterbephase trifft zu?",
    "options": {
      "A": "Eine Sondenernährung verlängert das Leben und lindert den Hunger zuverlässig",
      "B": "Hohe Infusionsmengen verhindern das Rasseln und senken den Hirndruck",
      "C": "Parenterale Ernährung ist in der Sterbephase die Regelmaßnahme",
      "D": "Mundpflege lindert den Durst besser als Infusionen"
    },
    "answer": "D",
    "explanation": "Sterbende haben meist kein Hunger- und kaum Durstgefühl. Mundtrockenheit wird durch Mundpflege behandelt, große Flüssigkeitsmengen erhöhen eher Ödeme und Rasselatmung.",
    "id": 666
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin mit fortgeschrittener Demenz stöhnt bei der Pflege und verzieht das Gesicht. Wie wird ihr Schmerz am besten erfasst?",
    "options": {
      "A": "Mit der numerischen Ratingskala von 0 bis 10 durch die Patientin selbst",
      "B": "Mit der Messung des Blutdrucks, da der Wert Schmerz zuverlässig anzeigt",
      "C": "Mit einer Fremdeinschätzung wie der BESD-Skala",
      "D": "Mit der Befragung der Angehörigen, die den Schmerz an seiner Stelle bewerten"
    },
    "answer": "C",
    "explanation": "Wer sich nicht äußern kann, wird über Verhaltensbeobachtung eingeschätzt, zum Beispiel mit BESD oder Doloplus-2. Vitalwerte sind unspezifisch.",
    "id": 667
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Wie ist die numerische Ratingskala (NRS) zur Schmerzmessung aufgebaut?",
    "options": {
      "A": "Der Arzt trägt eine Zahl von 0 bis 100 nach der Pulsfrequenz ein",
      "B": "Der Patient nennt eine Zahl von 0 bis 10 für die Schmerzstärke",
      "C": "Der Patient markiert Gesichter, die der Arzt später in Prozent umrechnet",
      "D": "Der Arzt vergibt für das betroffene Organ einen Punkt von 1 bis 5"
    },
    "answer": "B",
    "explanation": "Die NRS ist ein einfaches Selbstbeurteilungsinstrument. Sie eignet sich für Verlaufskontrollen unter Therapie.",
    "id": 668
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welcher Beginn der Therapie ist bei einem opioidnaiven Tumorpatienten mit mäßigen Schmerzen üblich?",
    "options": {
      "A": "Retardmorphin 100 mg im Zwölfstundenabstand zur raschen Schmerzfreiheit",
      "B": "Fentanylpflaster mit der höchsten Stärke zur raschen Aufsättigung",
      "C": "Morphin 5 bis 10 mg alle vier Stunden unretardiert",
      "D": "Hydromorphon 32 mg einmal täglich ohne Titration"
    },
    "answer": "C",
    "explanation": "Gestartet wird niedrig und anhand von Wirkung und Nebenwirkungen titriert. Hohe Anfangsdosen gefährden den opioidnaiven Patienten.",
    "id": 669
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Warum dürfen Retardtabletten mit Morphin nicht zerteilt oder zerkaut werden?",
    "options": {
      "A": "Die Retardierung geht verloren, die ganze Dosis wirkt auf einmal",
      "B": "Der Wirkstoff wird im Magensaft weitgehend zerstört und wirkt nicht mehr",
      "C": "Die Tablette wird zu langsam resorbiert und zeigt keine Wirkung",
      "D": "Das Opioid bindet an das Zahnschmelz und schädigt die Zähne"
    },
    "answer": "A",
    "explanation": "Zerkleinern führt zum Dosisdumping mit Gefahr von Atemdepression. Retardformen werden unzerkaut geschluckt.",
    "id": 670
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Warum wird Oxycodon teilweise mit Naloxon kombiniert?",
    "options": {
      "A": "Naloxon verstärkt die zentrale Schmerzhemmung des Oxycodons",
      "B": "Naloxon verhindert eine Überdosierung durch Atemdepression",
      "C": "Naloxon wirkt vor allem im Darm und verringert die opioidbedingte Obstipation",
      "D": "Naloxon senkt den Blutdruck und erleichtert die Dosisanpassung"
    },
    "answer": "C",
    "explanation": "Oral gegebenes Naloxon wird in der Leber größtenteils abgebaut und blockiert vor allem die Opioidrezeptoren im Darm. Eine systemische Wirkung bleibt gering.",
    "id": 671
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Besonderheit hat Buprenorphin im Vergleich zu reinen Agonisten wie Morphin?",
    "options": {
      "A": "Als Partialagonist kann es reine Agonisten abschwächen",
      "B": "Als reiner Antagonist hebt es die Wirkung von Morphin weitgehend auf",
      "C": "Als Agonist am Kappa-Rezeptor erzeugt es starke Dysphorie",
      "D": "Als Prodrug wird es in der Leber aktiviert und wirkt langsam"
    },
    "answer": "A",
    "explanation": "Buprenorphin bindet stark am µ-Rezeptor, aktiviert ihn aber nur teilweise. Es eignet sich auch bei Niereninsuffizienz, hat aber eine Dosisobergrenze für die Analgesie.",
    "id": 672
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient unter Sertralin erhält zusätzlich Tramadol und entwickelt Unruhe, Schwitzen, Tremor und Hyperreflexie. Was liegt vor?",
    "options": {
      "A": "Ein Serotoninsyndrom durch Tramadol und SSRI",
      "B": "Ein malignes neuroleptisches Syndrom durch Tramadol",
      "C": "Ein Alkoholentzug mit Delir tremens",
      "D": "Eine Opioidintoxikation mit Atemdepression"
    },
    "answer": "A",
    "explanation": "Tramadol hemmt zusätzlich die Wiederaufnahme von Serotonin und Noradrenalin. Mit SSRI kommt es zum Serotoninsyndrom, die Opioidintoxikation zeigt dagegen Miosis und Bradypnoe.",
    "id": 673
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Warum wird beim Wechsel von einem Opioid auf ein anderes die errechnete Äquivalenzdosis meist um 25 bis 50 Prozent gesenkt?",
    "options": {
      "A": "Wegen verlängerter Halbwertszeit wirkt das neue Opioid nach drei Tagen stärker",
      "B": "Wegen der Zulassung dürfen neue Opioide erst in halber Dosis verordnet werden",
      "C": "Wegen unvollständiger Kreuztoleranz kann die volle errechnete Dosis überdosieren",
      "D": "Wegen der Umrechnungstabellen sind die Werte um die Hälfte zu hoch angesetzt"
    },
    "answer": "C",
    "explanation": "Die Toleranz ist zwischen zwei Opioiden nicht gleich ausgeprägt. Daher wird vorsichtig mit reduzierter Dosis begonnen und nach Wirkung gesteigert.",
    "id": 674
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient unter hochdosiertem Morphin hat zunehmende diffuse Schmerzen und eine berührungsempfindliche Haut, obwohl die Dosis gesteigert wurde. Woran ist zu denken?",
    "options": {
      "A": "An eine Toleranzentwicklung, die durch weitere Dosissteigerung zu beheben ist",
      "B": "An eine opioidinduzierte Hyperalgesie",
      "C": "An eine Psychose, die mit Haloperidol zu behandeln ist",
      "D": "An eine Allergie, die ein Antihistaminikum behebt"
    },
    "answer": "B",
    "explanation": "Paradoxerweise nehmen Schmerzen unter steigender Opioiddosis zu. Dann wird die Dosis gesenkt oder das Opioid gewechselt.",
    "id": 675
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Besonderheit gilt für Tapentadol?",
    "options": {
      "A": "Es wirkt als reiner Antagonist und blockiert zusätzlich Serotoninrezeptoren",
      "B": "Es wirkt als Cyclooxygenasehemmer und senkt zusätzlich die Körpertemperatur",
      "C": "µ-Agonist plus Hemmung der Noradrenalinwiederaufnahme",
      "D": "Es wirkt als Muskelrelaxans und blockiert zusätzlich Calciumkanäle"
    },
    "answer": "C",
    "explanation": "Der duale Mechanismus macht Tapentadol bei gemischten Schmerzen interessant. Es ist ein starkes Opioid und fällt unter das Betäubungsmittelgesetz.",
    "id": 676
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient hat lokal begrenzte brennende Schmerzen nach einer Zosterinfektion im Bereich des Rückens. Welche lokale Therapie ist möglich?",
    "options": {
      "A": "Ein Morphinpflaster auf die schmerzhafte Hautstelle",
      "B": "Ein Lidocainpflaster auf die schmerzhafte Hautstelle",
      "C": "Eine Salbe mit Hydrokortison auf die Narbe",
      "D": "Ein Wärmepflaster mit Capsaicin im Gesicht"
    },
    "answer": "B",
    "explanation": "Lidocainpflaster wirken lokal auf übererregte Nervenendigungen und haben kaum systemische Wirkung. Opioidpflaster wirken systemisch.",
    "id": 677
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welcher Wirkmechanismus gehört zu Ketamin in der Schmerztherapie?",
    "options": {
      "A": "Blockade des NMDA-Rezeptors bei therapierefraktären Schmerzen",
      "B": "Blockade der Cyclooxygenase, eingesetzt bei Entzündung, mit Magenblutung",
      "C": "Blockade des GABA-Rezeptors, eingesetzt bei Angst, mit Atemdepression",
      "D": "Blockade der Natriumkanäle, eingesetzt bei Rhythmusstörungen, mit Krampfanfall"
    },
    "answer": "A",
    "explanation": "Ketamin wird in niedriger Dosis bei refraktären neuropathischen oder Tumorschmerzen eingesetzt. Halluzinationen und Verwirrtheit sind typische Nebenwirkungen.",
    "id": 678
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin mit nicht operablem Pankreaskarzinom hat therapieresistente Oberbauchschmerzen. Welches interventionelle Verfahren ist möglich?",
    "options": {
      "A": "Die Blockade oder Neurolyse des Plexus coeliacus",
      "B": "Die Blockade des Ganglion stellatum",
      "C": "Die Periduralanästhesie auf Höhe der Halswirbelsäule",
      "D": "Die Infiltration des Trigeminusastes"
    },
    "answer": "A",
    "explanation": "Die Oberbauchorgane werden vom Plexus coeliacus versorgt, dessen Blockade Schmerzen oft deutlich lindert. Die anderen Verfahren betreffen Kopf, Hals und Arm.",
    "id": 679
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient mit Leberzirrhose Child-Pugh C benötigt ein starkes Opioid. Was ist zu beachten?",
    "options": {
      "A": "Dosis senken und Intervall verlängern wegen verlangsamten Abbaus",
      "B": "Die Dosis wird gesteigert, da die Leber das Opioid schneller abbaut",
      "C": "Die Dosis bleibt gleich, weil die Niere den Abbau übernimmt",
      "D": "Das Opioid wird mit einem Barbiturat kombiniert, um den Abbau zu beschleunigen"
    },
    "answer": "A",
    "explanation": "Bei Leberfunktionsstörung kumulieren viele Opioide, zusätzlich droht eine hepatische Enzephalopathie. Daher gilt: niedrig beginnen, langsam steigern.",
    "id": 680
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Kombination im WHO-Stufenschema ist nicht sinnvoll?",
    "options": {
      "A": "Ein Nichtopioid der Stufe I zusammen mit einem starken Opioid der Stufe III",
      "B": "Ein schwaches Opioid der Stufe II zusammen mit einem starken Opioid der Stufe III",
      "C": "Ein Nichtopioid der Stufe I zusammen mit einem schwachen Opioid der Stufe II",
      "D": "Ein Koanalgetikum zusammen mit einem starken Opioid der Stufe III"
    },
    "answer": "B",
    "explanation": "Zwei Opioide am selben Rezeptor bringen keinen Zusatznutzen und erhöhen die Nebenwirkungen. Nichtopioide und Koanalgetika werden dagegen mit Opioiden kombiniert.",
    "id": 681
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin hat zu viel Paracetamol eingenommen. Welches Antidot wird eingesetzt?",
    "options": {
      "A": "Acetylcystein, das Glutathion auffüllt",
      "B": "Naloxon, das die Wirkung am Opioidrezeptor aufhebt",
      "C": "Fomepizol, das die Alkoholdehydrogenase hemmt",
      "D": "Vitamin K, das die Gerinnungsfaktoren ersetzt"
    },
    "answer": "A",
    "explanation": "Acetylcystein bindet toxische Metaboliten und schützt die Leber. Es sollte früh gegeben werden, die Therapie richtet sich nach Einnahmezeitpunkt und Spiegel.",
    "id": 682
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Besonderheit zeigt unretardiertes Morphin bezüglich der Wirkdauer?",
    "options": {
      "A": "Die Wirkdauer beträgt etwa zwölf Stunden, sodass es zweimal täglich reicht",
      "B": "Die Wirkdauer beträgt etwa 72 Stunden, sodass es als Pflaster wirkt",
      "C": "Die Wirkdauer beträgt etwa vier Stunden, sodass es für Bedarfsgaben geeignet ist",
      "D": "Die Wirkdauer beträgt etwa 20 Minuten, sodass es als Infusion verabreicht wird"
    },
    "answer": "C",
    "explanation": "Unretardiertes Morphin wirkt rasch und kurz und eignet sich für die Titration und Durchbruchschmerzen. Retardformen wirken etwa acht bis zwölf Stunden.",
    "id": 683
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient mit multiplem Myelom und Polyurie zeigt Verwirrtheit, Obstipation und Übelkeit. Das Serumcalcium liegt bei 3,4 mmol/l. Was ist die erste Maßnahme?",
    "options": {
      "A": "Forcierte Diurese mit Furosemid ohne vorherige Rehydrierung bei Verwirrtheit",
      "B": "Eine Gabe von Thiazid mit Vitamin D",
      "C": "Abwarten und die orale Calciumzufuhr einschränken, bis die Beschwerden abklingen",
      "D": "Eine Rehydrierung mit Infusionen und eine Gabe von Bisphosphonat"
    },
    "answer": "D",
    "explanation": "Es liegt eine tumorbedingte Hyperkalzämie vor. Rehydrierung und Bisphosphonate senken den Calciumspiegel, Thiazide und Vitamin D würden ihn erhöhen.",
    "id": 684
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient mit Tumorschmerz erhält Dexamethason zusätzlich zu Ibuprofen. Was ist zur Prophylaxe sinnvoll?",
    "options": {
      "A": "Ein Calciumpräparat zum Schutz vor Hypokalzämie und Knochenbrüchen",
      "B": "Ein Protonenpumpenhemmer zum Schutz vor Magenulkus und Blutung",
      "C": "Ein Betablocker zum Schutz vor Tachykardie",
      "D": "Ein Antibiotikum zum Schutz vor Harnwegsinfekt"
    },
    "answer": "B",
    "explanation": "Die Kombination von Glukokortikoid und NSAR erhöht das Risiko für gastrointestinale Blutungen deutlich. Der Protonenpumpenhemmer senkt dieses Risiko.",
    "id": 685
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient mit einer Schmerzkrise (NRS 9) wird im Krankenhaus mit intravenösem Morphin behandelt. Welches Vorgehen ist üblich?",
    "options": {
      "A": "Eine große Einzeldosis intravenös geben und mehrere Stunden abwarten",
      "B": "Kleine Einzeldosen intravenös in kurzen Abständen geben, bis der Schmerz erträglich ist",
      "C": "Ein Fentanylpflaster aufkleben und die Wirkung erst am Folgetag beurteilen",
      "D": "Retardmorphin oral geben und die Therapie nach einem Tag anpassen"
    },
    "answer": "B",
    "explanation": "Die intravenöse Titration erlaubt eine rasche Dosisfindung mit engmaschiger Kontrolle von Atmung und Sedierung. Pflaster und Retardformen wirken zu langsam.",
    "id": 686
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Was versteht man unter dem Konzept des Total Pain nach Cicely Saunders?",
    "options": {
      "A": "Schmerz ist ein körperliches Symptom, das mit Medikamenten behandelt wird",
      "B": "Schmerz hat körperliche, seelische, soziale und spirituelle Anteile",
      "C": "Schmerz ist die Summe aller Schmerzstärken, die an einem Tag gemessen werden",
      "D": "Schmerz ist dann relevant, wenn er stärker als NRS 7 ist"
    },
    "answer": "B",
    "explanation": "Das Konzept geht auf die Begründerin der modernen Hospizbewegung zurück. Es erklärt, warum Analgetika allein bei manchen Patienten nicht genügen.",
    "id": 687
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Wie lange ist ein Betäubungsmittelrezept nach Ausstellung gültig?",
    "options": {
      "A": "Vierzehn Tage ab dem Ausstellungstag, danach nur noch mit Erneuerung",
      "B": "Drei Tage, bei Wochenenden entsprechend länger",
      "C": "Dreißig Tage, wenn der Patient Tumorpatient ist",
      "D": "Sieben Tage nach dem Ausstellungstag, der Ausstellungstag zählt nicht mit"
    },
    "answer": "D",
    "explanation": "Das BtM-Rezept ist sieben Tage nach dem Tag der Ausstellung gültig, der Ausstellungstag wird nicht mitgezählt. Es ist ein dreiteiliges Formular mit eigener Nummer und muss vollständig ausgefüllt sein.",
    "id": 688
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Substanz zeigt bei viszeralen Koliken zusätzlich eine spasmolytische Wirkung?",
    "options": {
      "A": "Paracetamol",
      "B": "Ibuprofen",
      "C": "Metamizol",
      "D": "Tramadol"
    },
    "answer": "C",
    "explanation": "Metamizol senkt den Tonus der glatten Muskulatur und ist deshalb bei Kolikschmerzen beliebt. Butylscopolamin ist ein reines Spasmolytikum ohne analgetische Wirkung.",
    "id": 689
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine 70-jährige Patientin im Hospiz hat Cheyne-Stokes-Atmung, marmorierte Haut an den Knien und kaum noch Reaktion. Was ist die wahrscheinlichste Einschätzung?",
    "options": {
      "A": "Die Patientin hat eine akute Lungenembolie und braucht eine Lyse",
      "B": "Die Patientin befindet sich in der Sterbephase",
      "C": "Die Patientin hat eine akute Anämie und braucht Bluttransfusionen",
      "D": "Die Patientin hat einen hypoglykämischen Schock und braucht Glukose"
    },
    "answer": "B",
    "explanation": "Unregelmäßige Atmung, marmorierte Haut und zunehmende Bewusstseinsminderung sind typische Zeichen der Sterbephase. Angehörige werden einbezogen und das Therapieziel wird angepasst.",
    "id": 690
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient fürchtet, dass Morphin sein Leben verkürzt. Was ist die zutreffende Antwort?",
    "options": {
      "A": "Opioidgaben verkürzen das Leben im Maße der Dosis",
      "B": "Opioide verkürzen das Leben, weil sie die Atmung bei jeder Dosis dämpfen",
      "C": "Bei symptomorientierter Dosierung ist keine Lebensverkürzung durch Opioide belegt",
      "D": "Eine Verkürzung ist durch Retardformen zu erwarten"
    },
    "answer": "C",
    "explanation": "Wird die Dosis nach Symptom titriert, bleibt die Überlebenszeit nach Studien unverändert. Ziel ist Linderung, nicht Lebensverkürzung.",
    "id": 691
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Was beschreibt die spezialisierte ambulante Palliativversorgung (SAPV) nach § 37b SGB V?",
    "options": {
      "A": "Bei nicht heilbarer Erkrankung und aufwendigem Bedarf, auf Verordnung",
      "B": "Anspruch bei einer akuten Erkrankung mit Krankenhausaufenthalt über eine Woche",
      "C": "Anspruch bei Pflegegrad 1 ohne ärztliche Verordnung durch Selbstantrag",
      "D": "Anspruch für Hospizaufnahme bei einer Lebenserwartung über fünf Jahre"
    },
    "answer": "A",
    "explanation": "Die SAPV ist ein Team aus Ärzten und Pflegekräften, das zu Hause betreut. Sie ergänzt die allgemeine ambulante Palliativversorgung durch Hausarzt und Pflegedienst.",
    "id": 692
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Worin unterscheiden sich Palliativstation und stationäres Hospiz?",
    "options": {
      "A": "Die Palliativstation begleitet am Lebensende ohne Therapie, das Hospiz behandelt Krisen im Krankenhaus",
      "B": "Palliativstation: Krisenbehandlung, Hospiz: Begleitung am Lebensende",
      "C": "Die Palliativstation ist für Kinder, das Hospiz für Erwachsene",
      "D": "Die Palliativstation ist privat, das Hospiz ist staatlich"
    },
    "answer": "B",
    "explanation": "Auf der Palliativstation sind Diagnostik und Therapie möglich mit dem Ziel der Entlassung oder Verlegung. Das Hospiz ist ein Ort zum Leben und Sterben mit pflegerischem Schwerpunkt.",
    "id": 693
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Wie wird Gabapentin bei einem neuropathischen Schmerzsyndrom üblicherweise begonnen?",
    "options": {
      "A": "Mit niedriger Dosis, langsam gesteigert nach Nierenfunktion",
      "B": "Mit der Höchstdosis am ersten Tag, um die Wirkung schnell zu prüfen",
      "C": "Mit einer Einzeldosis am Abend und Beendigung nach drei Tagen",
      "D": "Mit einer Dosis nach Körperfläche wie bei einer Chemotherapie"
    },
    "answer": "A",
    "explanation": "Eine langsame Steigerung mindert Schwindel und Sedierung. Da Gabapentin renal ausgeschieden wird, ist bei Niereninsuffizienz weniger Wirkstoff nötig.",
    "id": 694
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Aussage zu Paracetamol ist richtig?",
    "options": {
      "A": "Es wirkt stark entzündungshemmend und hemmt die Thrombozyten",
      "B": "Es wirkt schmerz- und fiebersenkend, aber kaum entzündungshemmend",
      "C": "Es wirkt krampflösend und ist bei Koliken Mittel der Wahl",
      "D": "Es wirkt stark antidepressiv und hemmt die Serotoninwiederaufnahme"
    },
    "answer": "B",
    "explanation": "Paracetamol hemmt zentral die Prostaglandinsynthese und hat nur eine schwache periphere Wirkung. Entzündung wird besser mit NSAR behandelt.",
    "id": 695
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Bei welchem Patienten sind NSAR als Schmerzmittel besonders ungünstig?",
    "options": {
      "A": "Bei einem Patienten mit Gelenkschmerzen und normaler Nierenfunktion",
      "B": "Bei einem Patienten mit Rückenschmerzen und normaler Blutgerinnung",
      "C": "Bei einem Patienten mit Muskelkater nach Sport und gutem Zustand",
      "D": "Bei chronischer Niereninsuffizienz wegen der Nierenbelastung"
    },
    "answer": "D",
    "explanation": "NSAR senken die Nierendurchblutung und können Wasserretention und Hypertonie verstärken. Bei Niereninsuffizienz drohen akute Verschlechterungen.",
    "id": 696
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Eine Patientin mit Tumorschmerz bekommt ein Opioid und fragt, ob sie davon süchtig wird. Welche Antwort ist fachlich richtig?",
    "options": {
      "A": "Sie wird abhängig und muss die Therapie nach einer Woche beenden",
      "B": "Sie wird abhängig, wenn sie das Opioid als Pflaster erhält",
      "C": "Sie wird rasch abhängig und muss ein Suchtprogramm beginnen",
      "D": "Abhängigkeit ist selten, körperliche Gewöhnung ist möglich"
    },
    "answer": "D",
    "explanation": "Bei medizinischer Indikation mit angepasster Dosis ist eine Sucht selten. Körperliche Gewöhnung und Entzug nach plötzlichem Absetzen sind möglich, deshalb wird ausgeschlichen.",
    "id": 697
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Maßnahme gehört zur guten Schmerztherapie bei Tumorpatienten nach der Leitlinie?",
    "options": {
      "A": "Feste Zeiten plus Bedarfsmedikation bei Durchbruchschmerz",
      "B": "Gabe bei Bedarf, sobald der Schmerz unerträglich ist",
      "C": "Gabe nach Rücksprache mit Angehörigen am Wochenende",
      "D": "Gabe in Form von Spritzen, da Tabletten unzuverlässig wirken"
    },
    "answer": "A",
    "explanation": "Dauerschmerz braucht eine kontinuierliche Basistherapie, damit Schmerz nicht erst entsteht. Zusätzlich steht eine schnell wirksame Bedarfsmedikation bereit.",
    "id": 698
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Ein Patient im Endstadium eines Magenkarzinoms kann nicht mehr schlucken. Wie lassen sich seine Opioide weitergeben?",
    "options": {
      "A": "Per subkutaner Dauerinfusion oder als transdermales Pflaster",
      "B": "Per rektaler Gabe von Retardtabletten in zerkleinerter Form",
      "C": "Per intramuskulärer Injektion im Zweistundenabstand in den Oberschenkel",
      "D": "Per Sonde, indem die Retardtabletten zerrieben werden"
    },
    "answer": "A",
    "explanation": "Bei Schluckstörung wird auf die subkutane Gabe oder ein Pflaster gewechselt. Retardtabletten dürfen nicht zerkleinert werden, die intramuskuläre Gabe ist schmerzhaft.",
    "id": 699
  },
  {
    "domain": "schmerz_palliativ",
    "question": "Welche Beschwerde ist am ehesten durch eine medikamentenbedingte Mundtrockenheit unter Opioiden und Anticholinergika zu erwarten?",
    "options": {
      "A": "Durchfall mit Gewichtsverlust, daher Verzicht auf Medikamente",
      "B": "Schmerzen beim Kauen und Schlucken mit Soorgefahr, daher regelmäßige Mundpflege",
      "C": "Schwindel beim Aufstehen, daher Verzicht auf Flüssigkeit",
      "D": "Hautjucken am ganzen Körper, daher Beginn einer Kortisontherapie"
    },
    "answer": "B",
    "explanation": "Trockener Mund erhöht das Risiko für Pilzbefall und Schmerzen. Gute Mundpflege, Speichelersatz und gegebenenfalls antimykotische Therapie helfen.",
    "id": 700
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein 62-jähriger Mann mit alkoholischer Leberzirrhose erbricht frisches Blut, Puls 124/min, Blutdruck 90/55 mmHg. Was steht in der Akutphase an erster Stelle?",
    "options": {
      "A": "Gastroskopie im Schockraum ohne vorherige Kreislaufstabilisierung",
      "B": "Magensonde legen und mit Eiswasser spülen, bis die Blutung steht",
      "C": "Oralen Betablocker beginnen, um den Puls zu senken, und abwarten",
      "D": "Zwei großlumige Zugänge, Volumengabe und Terlipressin"
    },
    "answer": "D",
    "explanation": "Bei Varizenblutung mit Schock wird zuerst der Kreislauf stabilisiert, Terlipressin senkt den Pfortaderdruck. Die Endoskopie folgt nach Stabilisierung innerhalb von 12 Stunden. Eiswasserspülung bringt nichts, ein Betablocker verschlechtert den Schock.",
    "id": 701
  },
  {
    "domain": "notfallmedizin",
    "question": "Warum erhält ein Patient mit Zirrhose und akuter Varizenblutung routinemäßig ein Antibiotikum wie Ceftriaxon 1 g täglich?",
    "options": {
      "A": "Es senkt das Risiko bakterieller Infektionen und verbessert das Überleben",
      "B": "Es stillt die Blutung, weil es die Durchblutung der Pfortader mindert",
      "C": "Es verhindert die Neubildung weiterer Varizen im Ösophagus im Verlauf",
      "D": "Es ersetzt die endoskopische Ligatur bei kleinen Varizen mit Blutungszeichen"
    },
    "answer": "A",
    "explanation": "Bei Zirrhose und Blutung drohen bakterielle Infektionen wie die spontan bakterielle Peritonitis, die Prophylaxe senkt Infektionen und Sterblichkeit. Das Antibiotikum hat keinen Einfluss auf Pfortaderdruck oder Varizenbildung und ersetzt die Ligatur nicht.",
    "id": 702
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei der Notfallgastroskopie zeigt sich ein Ulcus duodeni mit spritzender arterieller Blutung (Forrest Ia). Was ist richtig?",
    "options": {
      "A": "Eine alleinige PPI-Gabe ohne endoskopische Maßnahme reicht zur Blutstillung aus",
      "B": "Wegen der Rezidivrate wird primär eine Notfalloperation ohne Endoskopie gewählt",
      "C": "Die Blutung wird beobachtet, da Forrest Ia meist spontan zum Stillstand kommt",
      "D": "Eine endoskopische Blutstillung ist indiziert"
    },
    "answer": "D",
    "explanation": "Aktive Blutungen (Forrest Ia und Ib) und sichtbare Gefäßstümpfe (IIa) werden endoskopisch behandelt, anschließend wird ein PPI hochdosiert gegeben. Ein Fibrinbelag mit sauberem Ulkusgrund (Forrest III) braucht keine Intervention. Eine Operation kommt erst nach Versagen der Endoskopie in Betracht.",
    "id": 703
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine 35-jährige Patientin mit Teerstuhl hat Hb 14 g/dl, Blutdruck 125/80 mmHg, Puls 72/min und normalen Harnstoff. Der Glasgow-Blatchford-Score beträgt 0. Welches Vorgehen ist vertretbar?",
    "options": {
      "A": "Intensivstationäre Überwachung mit Notfallendoskopie in der Nacht",
      "B": "Ambulante Weiterbehandlung mit zeitnaher elektiver Endoskopie",
      "C": "Gabe von zwei Erythrozytenkonzentraten zur Vorbeugung einer Anämie",
      "D": "Chirurgische Exploration des Oberbauchs zur Suche nach der Blutungsquelle"
    },
    "answer": "B",
    "explanation": "Ein Glasgow-Blatchford-Score von 0 kennzeichnet ein sehr niedriges Risiko, sodass eine ambulante Betreuung möglich ist. Transfusion ist bei Hb 14 g/dl nicht indiziert. Intensivüberwachung und Operation wären bei dieser Konstellation unverhältnismäßig.",
    "id": 704
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einem hämodynamisch stabilen Patienten mit oberer GI-Blutung ohne koronare Herzkrankheit gilt welche Transfusionsstrategie als Standard?",
    "options": {
      "A": "Restriktiv: Erythrozyten bei Hb unter 7 g/dl, Zielbereich 7 bis 9 g/dl",
      "B": "Liberal: Erythrozyten bei Hb unter 10 g/dl, Zielbereich 12 bis 14 g/dl",
      "C": "Prophylaktisch: Erythrozyten bei einem Hb unter 12 g/dl, Zielwert 14 g/dl",
      "D": "Zurückhaltend: Erythrozyten erst bei Hb unter 5 g/dl, Zielwert 6 g/dl"
    },
    "answer": "A",
    "explanation": "Studien zeigen für die obere GI-Blutung einen Überlebensvorteil der restriktiven Strategie, besonders bei Zirrhose, bei der eine Überinfusion den Pfortaderdruck steigert. Ein Hb von 5 g/dl wäre gefährlich niedrig.",
    "id": 705
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine Ösophagusvarizenblutung lässt sich endoskopisch nicht stillen. Welche Maßnahme dient als Überbrückung?",
    "options": {
      "A": "Dauerspülung des Magens mit kalter Kochsalzlösung bis zum Stillstand",
      "B": "Ballontamponade mit der Sengstaken-Blakemore-Sonde, danach TIPS erwägen",
      "C": "Hochdosierte Betablocker-Gabe intravenös zur Senkung der Herzfrequenz",
      "D": "Gabe von Tranexamsäure als alleinige Therapie über 24 Stunden"
    },
    "answer": "B",
    "explanation": "Bei therapierefraktärer Varizenblutung wird die Blutung zeitlich begrenzt mit einer Ballonsonde komprimiert, danach folgt ein TIPS oder eine Stent-Therapie. Betablocker und Tranexamsäure beherrschen eine akute portale Blutung nicht.",
    "id": 706
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein 70-jähriger Patient hat eine Hemiparese rechts und Aphasie seit 2 Stunden, der Blutzucker beträgt 110 mg/dl. Was muss vor einer Thrombolyse zwingend erfolgen?",
    "options": {
      "A": "Abwarten aller Laborergebnisse einschließlich Troponin und Procalcitonin",
      "B": "Native Schädel-CT oder MRT zum Ausschluss einer intrazerebralen Blutung",
      "C": "Lumbalpunktion zum Ausschluss einer Subarachnoidalblutung im Liquor",
      "D": "Echokardiografie zum Nachweis oder Ausschluss eines Vorhofthrombus"
    },
    "answer": "B",
    "explanation": "Die Lyseentscheidung stützt sich auf die Bildgebung, die eine Blutung ausschließen muss. Der Blutzucker wird sofort gemessen, übrige Labortests dürfen die Therapie nicht verzögern. Lumbalpunktion und Echokardiografie gehören nicht zur Akutentscheidung.",
    "id": 707
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie wird Alteplase beim ischämischen Schlaganfall dosiert?",
    "options": {
      "A": "0,6 mg pro kg Körpergewicht, höchstens 60 mg, davon 50 Prozent als Bolus",
      "B": "1,5 mg pro kg Körpergewicht, höchstens 150 mg, als Kurzinfusion über 10 Minuten",
      "C": "100 mg als feste Dosis, davon 15 mg als Bolus und der Rest über 2 Stunden",
      "D": "0,9 mg pro kg Körpergewicht, höchstens 90 mg, davon 10 Prozent als Bolus"
    },
    "answer": "D",
    "explanation": "Die zugelassene Schlaganfalldosis beträgt 0,9 mg pro kg bis 90 mg, 10 Prozent als Bolus, der Rest über 60 Minuten. Die feste Dosis von 100 mg gehört zu anderen Indikationen wie der Lungenembolie.",
    "id": 708
  },
  {
    "domain": "notfallmedizin",
    "question": "Auf welchen Wert muss der Blutdruck vor einer systemischen Lyse beim Schlaganfall gesenkt werden?",
    "options": {
      "A": "Auf unter 220/120 mmHg, ein engerer Zielwert ist nicht erforderlich",
      "B": "Auf unter 185/110 mmHg, danach unter der Lyse unter 180/105 mmHg halten",
      "C": "Auf unter 140/90 mmHg, erst dann darf die Lyse beginnen",
      "D": "Auf unter 120/80 mmHg, um das Einblutungsrisiko gering zu halten"
    },
    "answer": "B",
    "explanation": "Vor der Lyse sind Werte unter 185/110 mmHg gefordert, während und nach der Lyse unter 180/105 mmHg. Eine zu starke Senkung kann die Penumbra schädigen.",
    "id": 709
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Aussage zur mechanischen Thrombektomie beim Schlaganfall trifft zu?",
    "options": {
      "A": "Sie ersetzt die Lyse und darf bei gleichzeitiger Lysegabe nicht durchgeführt werden, auch nicht als Brückentherapie",
      "B": "Sie ist auf Verschlüsse der hinteren Hirnarterie und kleine Äste beschränkt",
      "C": "Sie ist bei Großgefäßverschluss auch nach sechs Stunden bei passender Bildgebung möglich",
      "D": "Sie wird bei Hirnblutung zur Entlastung des Hämatoms im Notfall eingesetzt"
    },
    "answer": "C",
    "explanation": "Die Thrombektomie wird bei Verschlüssen großer Gefäße eingesetzt und kann bei Mismatch in der Perfusionsbildgebung bis zu 24 Stunden nach Beginn helfen. Eine Lyse wird, wenn indiziert, vorher gegeben. Bei Hirnblutung ist sie nicht indiziert.",
    "id": 710
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient unter Phenprocoumon (INR 3,8) hat eine akute intrazerebrale Blutung. Welche Therapie ist richtig?",
    "options": {
      "A": "Tranexamsäure als alleinige Therapie ohne Gerinnungsfaktoren",
      "B": "PPSB in INR-adaptierter Dosis plus Vitamin K intravenös",
      "C": "Protamin 1 mg pro 100 IE zur Aufhebung der Wirkung",
      "D": "Desmopressin und Thrombozytenkonzentrat nach Blutungsbeginn"
    },
    "answer": "B",
    "explanation": "Das Cumarin wird durch PPSB sofort ausgeglichen, Vitamin K sichert die Wirkung über Stunden. Protamin wirkt nur gegen Heparin, Desmopressin und Thrombozyten helfen bei Cumarinwirkung nicht.",
    "id": 711
  },
  {
    "domain": "notfallmedizin",
    "question": "Welches Antidot hebt die Wirkung des Thrombinhemmers Dabigatran bei einer lebensbedrohlichen Blutung auf?",
    "options": {
      "A": "Protaminsulfat in einer Dosis nach der zuletzt gegebenen Menge",
      "B": "Vitamin K1 als Phytomenadion intravenös in hoher Dosis",
      "C": "Idarucizumab als spezifisches Antikörperfragment gegen Dabigatran",
      "D": "Flumazenil als Gegenspieler an den Rezeptoren der Gerinnung"
    },
    "answer": "C",
    "explanation": "Idarucizumab bindet Dabigatran und neutralisiert es innerhalb von Minuten. Vitamin K wirkt nur gegen Cumarine, Protamin nur gegen Heparin, Flumazenil gegen Benzodiazepine.",
    "id": 712
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient krampft seit 8 Minuten tonisch-klonisch, ein intravenöser Zugang liegt. Welches Medikament ist Mittel der ersten Wahl?",
    "options": {
      "A": "Phenytoin 20 mg pro kg als Kurzinfusion über zehn Minuten",
      "B": "Propofol als Bolus zur Narkoseeinleitung auf der Station",
      "C": "Levetiracetam 500 mg oral als Beginn der Dauertherapie",
      "D": "Lorazepam 0,1 mg pro kg, höchstens 4 mg, langsam intravenös"
    },
    "answer": "D",
    "explanation": "Benzodiazepine sind in der ersten Stufe des Status epilepticus wirksam. Phenytoin und Levetiracetam gehören zur zweiten Stufe. Propofol wird erst bei Therapieresistenz erwogen.",
    "id": 713
  },
  {
    "domain": "notfallmedizin",
    "question": "Ab welcher Dauer eines generalisierten tonisch-klonischen Anfalls wird operativ von einem Status epilepticus gesprochen?",
    "options": {
      "A": "Ab etwa 15 Minuten, vorher wird beobachtet und dokumentiert",
      "B": "Ab etwa 30 Minuten, da erst dann Hirnschäden auftreten können",
      "C": "Ab etwa 5 Minuten anhaltender Anfallsaktivität",
      "D": "Ab etwa 60 Minuten, erst dann ist eine Therapie sinnvoll"
    },
    "answer": "C",
    "explanation": "Die operative Definition setzt nach 5 Minuten an, weil Anfälle, die so lange dauern, selten von allein enden und die Behandlung die Prognose verbessert. Wartezeiten von 30 oder 60 Minuten sind zu lang.",
    "id": 714
  },
  {
    "domain": "notfallmedizin",
    "question": "Was sollte bei der ersten Abklärung eines generalisierten Krampfanfalls unmittelbar kontrolliert werden?",
    "options": {
      "A": "Das Eiweiß im Urin, da eine Nephropathie Anfälle auslöst",
      "B": "Die Lipase im Serum, da eine Pankreatitis Anfälle verursacht",
      "C": "Die Tumormarker, da Hirnmetastasen die häufigste Ursache sind",
      "D": "Der Blutzucker, da eine Hypoglykämie rasch behandelbar ist"
    },
    "answer": "D",
    "explanation": "Hypoglykämie ist eine schnell behebbare Ursache und wird sofort gemessen und ausgeglichen. Urinbefunde, Lipase und Tumormarker spielen in der Akutsituation keine Rolle.",
    "id": 715
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient mit Pneumonie hat 39,2 Grad Fieber, Blutdruck 85/50 mmHg und Laktat 4,5 mmol/l. Was gehört zum Maßnahmenbündel der ersten Stunde?",
    "options": {
      "A": "Auf die Kulturergebnisse warten und danach gezielt nach Antibiogramm behandeln",
      "B": "Hochdosiertes Kortison vor dem ersten Antibiotikum zur Fiebersenkung geben",
      "C": "Blutkulturen, Antibiotikum und 30 ml pro kg Kristalloide in der ersten Stunde",
      "D": "5 ml pro kg Volumen infundieren und die Antibiose nach 6 Stunden beginnen"
    },
    "answer": "C",
    "explanation": "Bei Sepsis mit Hypotonie oder Laktat von 4 mmol/l und mehr zählen Kulturen, Antibiotika innerhalb einer Stunde und eine Volumengabe von 30 ml pro kg. Verzögerte Antibiose erhöht die Sterblichkeit.",
    "id": 716
  },
  {
    "domain": "notfallmedizin",
    "question": "Nach Volumengabe bleibt bei septischem Schock ein mittlerer arterieller Druck von 55 mmHg. Welches Vorgehen gilt?",
    "options": {
      "A": "Dobutamin als Vasopressor mit Ziel MAP von mindestens 90 mmHg",
      "B": "Dopamin in niedriger Dosis zum Schutz der Nierenfunktion",
      "C": "Adrenalin als Einzelbolus zur Normalisierung des systolischen Drucks auf 140 mmHg",
      "D": "Noradrenalin als Vasopressor der ersten Wahl mit Ziel MAP von mindestens 65 mmHg"
    },
    "answer": "D",
    "explanation": "Noradrenalin ist erster Vasopressor beim septischen Schock, Ziel ist ein MAP von mindestens 65 mmHg. Dobutamin ist ein Inotropikum, Dopamin bringt keinen Nierenschutz.",
    "id": 717
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Kombination erfüllt zwei qSOFA-Kriterien?",
    "options": {
      "A": "Herzfrequenz 115 pro Minute und Temperatur 38,9 Grad bei einem fieberhaften Infekt",
      "B": "Atemfrequenz 24 pro Minute und systolischer Blutdruck 95 mmHg",
      "C": "Leukozyten 15.000 pro µl und Laktat 2 mmol/l",
      "D": "Temperatur 39 Grad und Atemfrequenz 18 pro Minute ohne Bewusstseinsänderung"
    },
    "answer": "B",
    "explanation": "qSOFA zählt Atemfrequenz von 22 und mehr, systolischen Blutdruck von 100 mmHg und weniger sowie veränderte Bewusstseinslage. Herzfrequenz, Temperatur, Leukozyten und Laktat gehören nicht dazu.",
    "id": 718
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine Patientin hat 9 Tage nach Chemotherapie 38,6 Grad Fieber und 300 Neutrophile pro µl. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Paracetamol geben und nach 24 Stunden den Verlauf und die Temperatur kontrollieren",
      "B": "Nach Blutkulturen binnen einer Stunde Piperacillin/Tazobactam intravenös geben",
      "C": "Orales Amoxicillin ambulant geben, da der Kreislauf stabil ist",
      "D": "Antibiotika erst bei Erregernachweis in der Blutkultur beginnen"
    },
    "answer": "B",
    "explanation": "Fieber bei Neutropenie ist ein Notfall, die empirische Breitspektrumtherapie wird ohne Warten auf Kulturen begonnen. Eine orale Monotherapie oder Abwarten gefährdet die Patientin.",
    "id": 719
  },
  {
    "domain": "notfallmedizin",
    "question": "Nach Beginn der Chemotherapie bei einem Burkitt-Lymphom entwickelt sich ein Tumorlysesyndrom. Welche Laborkonstellation ist typisch?",
    "options": {
      "A": "Hyperkaliämie, Hyperphosphatämie, Hyperurikämie und Hypokalzämie",
      "B": "Hypokaliämie, Hypophosphatämie, Hypourikämie und Hyperkalzämie",
      "C": "Hyperkaliämie, Hypophosphatämie, Hyperurikämie und Hyperkalzämie",
      "D": "Hyponatriämie, Hyperphosphatämie, Hypourikämie und Hypokalzämie"
    },
    "answer": "A",
    "explanation": "Beim Zellzerfall werden Kalium, Phosphat und Nukleinsäuren freigesetzt, Phosphat bindet Calcium, daher sinkt es. Die anderen Muster passen nicht zur Pathophysiologie.",
    "id": 720
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Maßnahme senkt bei hohem Risiko eines Tumorlysesyndroms die Harnsäure rasch, und worauf ist vorab zu achten?",
    "options": {
      "A": "Allopurinol intravenös, vorher eine Penicillinallergie wegen Kreuzreaktion ausschließen",
      "B": "Rasburicase, vorher eine Hypokaliämie wegen Rhythmusstörungen ausgleichen",
      "C": "Rasburicase, vorher einen G6PD-Mangel wegen Hämolysegefahr ausschließen",
      "D": "Natriumbikarbonat, vorher die Leberwerte wegen Cholestase kontrollieren"
    },
    "answer": "C",
    "explanation": "Rasburicase baut Harnsäure schnell ab und ist bei G6PD-Mangel wegen Hämolyse und Methämoglobinbildung kontraindiziert. Allopurinol wirkt nur vorbeugend, Alkalisierung wird nicht mehr empfohlen.",
    "id": 721
  },
  {
    "domain": "notfallmedizin",
    "question": "Welches klinische Zeichen spricht am ehesten für eine Peritonitis?",
    "options": {
      "A": "Kontralateraler Loslassschmerz mit bretthartem Abdomen",
      "B": "Hochgestellte, klingende Darmgeräusche mit wellenförmigen Koliken",
      "C": "Druckschmerz bei tiefer Palpation ohne Abwehrspannung der Bauchdecke",
      "D": "Schmerzlinderung bei Bewegung und Lagewechsel mit weichem Abdomen"
    },
    "answer": "A",
    "explanation": "Loslassschmerz und Abwehrspannung bis zur brettharten Bauchdecke zeigen Peritonealreizung. Klingende Darmgeräusche mit Koliken sprechen für einen mechanischen Ileus. Wer sich bei Peritonitis bewegt, hat mehr Schmerzen.",
    "id": 722
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei Verdacht auf Hohlorganperforation wird eine Röntgenaufnahme veranlasst. Welcher Befund ist typisch?",
    "options": {
      "A": "Spiegelbildungen in erweiterten Dünndarmschlingen im Stehen",
      "B": "Kalkdichter Schatten im rechten Oberbauch als Hinweis auf Gallensteine",
      "C": "Sichelförmige freie Luft unter dem Zwerchfell im Röntgenbild des Thorax",
      "D": "Verdickte Darmwand mit Kokardenzeichen im Querschnitt der Sonografie"
    },
    "answer": "C",
    "explanation": "Freie Luft unter dem Zwerchfell weist auf eine Perforation hin. Spiegel sprechen für Ileus, Kokarde für Invagination, Gallensteine sind nicht der Perforationsbefund.",
    "id": 723
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein 62-Jähriger mit Vorhofflimmern hat plötzlich einen kalten, blassen, schmerzhaften linken Fuß ohne tastbare Pulse. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Kompressionsverband und Hochlagerung bis zur Besserung",
      "B": "Orale Gabe von ASS und Kontrolle am nächsten Morgen",
      "C": "Heparin als Bolus, Analgesie und umgehende Revaskularisation",
      "D": "Wärmflasche zur Verbesserung der Durchblutung und Beobachtung"
    },
    "answer": "C",
    "explanation": "Es handelt sich um einen akuten embolischen Arterienverschluss, bei dem Heparin eine Thrombusausdehnung verhindert und rasch revaskularisiert werden muss. Hochlagerung und Wärme verschlechtern die Ischämie.",
    "id": 724
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie lange beträgt die Ischämietoleranz der Skelettmuskulatur beim akuten Arterienverschluss ungefähr?",
    "options": {
      "A": "Etwa 30 Minuten, danach ist der Muskel unwiderruflich nekrotisch",
      "B": "Etwa 6 Stunden, danach drohen Reperfusionsschaden und Kompartmentsyndrom",
      "C": "Etwa 24 Stunden, ein früher Zeitdruck besteht daher nicht",
      "D": "Etwa 48 Stunden, danach beginnt erst die irreversible Schädigung"
    },
    "answer": "B",
    "explanation": "Bei komplettem Verschluss ohne Kollateralen beträgt die Toleranz etwa 6 Stunden. Je später die Revaskularisation, desto höher die Rate an Amputation und Reperfusionsschäden.",
    "id": 725
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein 72-jähriger Raucher hat plötzlich Rücken- und Flankenschmerz, Blutdruck 80/50 mmHg und eine pulsierende Resistenz im Abdomen. Wie ist vorzugehen?",
    "options": {
      "A": "Permissive Hypotonie, großlumige Zugänge und umgehender Transport in den OP",
      "B": "Blutdruck rasch normalisieren und CT im Verlauf ohne Eile durchführen",
      "C": "Stationäre Aufnahme und Kontrolle des Befunds nach 48 Stunden",
      "D": "Endoskopie des oberen Verdauungstrakts zur Klärung der Ursache"
    },
    "answer": "A",
    "explanation": "Das Bild spricht für ein rupturiertes Bauchaortenaneurysma. Der Blutdruck wird niedrig gehalten, damit die Blutung nicht zunimmt, die Therapie ist die sofortige Operation oder endovaskuläre Versorgung.",
    "id": 726
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Zirrhosepatient hat Fieber und Bauchschmerz, im Aszitespunktat finden sich 400 Neutrophile pro µl. Welche Therapie ist richtig?",
    "options": {
      "A": "Erhöhung der Diuretikadosis und deutliche Flüssigkeitsrestriktion ohne weitere Medikamente",
      "B": "Ceftriaxon intravenös plus Albumin zum Schutz der Nierenfunktion",
      "C": "Orale Lactulose-Gabe und Verzicht auf Antibiotika",
      "D": "Therapeutische Parazentese von 10 Litern ohne Antibiose"
    },
    "answer": "B",
    "explanation": "Ab 250 Neutrophilen pro µl liegt eine spontan bakterielle Peritonitis vor. Behandelt wird mit Cephalosporin der dritten Generation und Albumin, das die Nierenfunktion schützt.",
    "id": 727
  },
  {
    "domain": "notfallmedizin",
    "question": "Fieber, Ikterus und Schmerz im rechten Oberbauch bei einem 70-Jährigen. Welche Therapie ist richtig?",
    "options": {
      "A": "Schmerztherapie mit Spasmolytika und Beobachtung zu Hause",
      "B": "Offene Cholezystektomie ohne vorherige Bildgebung",
      "C": "Antibiotikatherapie und zeitnahe Gallengangsdrainage per ERCP",
      "D": "Orale Ursodeoxycholsäure mit ambulanter Kontrolle in einer Woche"
    },
    "answer": "C",
    "explanation": "Die Charcot-Trias spricht für eine akute Cholangitis, die ohne Gallengangsdrainage septisch verläuft. Ursodeoxycholsäure löst keinen Verschluss auf.",
    "id": 728
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine 28-Jährige hat Fieber, Nackensteife und Somnolenz. Welches Vorgehen ist in der Klinik richtig?",
    "options": {
      "A": "Zuerst Lumbalpunktion und Liquorbefund abwarten, danach Antibiose beginnen",
      "B": "Aciclovir als alleinige Therapie bei vermuteter viraler Ursache",
      "C": "Orale Antibiose, Isolation und Bildgebung am Folgetag",
      "D": "Nach Blutkulturen unverzüglich Antibiotika plus Dexamethason"
    },
    "answer": "D",
    "explanation": "Bei Verdacht auf bakterielle Meningitis zählt jede Minute, Antibiotika und Dexamethason werden ohne Verzögerung gegeben. Eine Lumbalpunktion darf die Antibiose nicht verzögern.",
    "id": 729
  },
  {
    "domain": "notfallmedizin",
    "question": "Nach einer Varizenblutung wird ein Zirrhosepatient verwirrt, es zeigt sich ein Flapping Tremor. Was ist angezeigt?",
    "options": {
      "A": "Hochdosierte Benzodiazepine zur Beruhigung der Unruhe",
      "B": "Lactulose, auch als Einlauf, und die Suche nach dem Auslöser",
      "C": "Proteinreiche Kost und Verzicht auf Abführmittel",
      "D": "Spironolacton zur Senkung des Ammoniaks im Blut"
    },
    "answer": "B",
    "explanation": "Eine hepatische Enzephalopathie wird durch Ammoniak begünstigt, GI-Blutung ist ein typischer Auslöser. Lactulose senkt die Ammoniakaufnahme. Benzodiazepine verschlechtern die Enzephalopathie.",
    "id": 730
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Gesamtpunktzahl der Glasgow Coma Scale hat ein Patient, der nur auf Schmerzreiz die Augen öffnet, unverständliche Laute äußert und gezielt abwehrt?",
    "options": {
      "A": "7 Punkte (Augen 2, verbal 2, motorisch 3)",
      "B": "11 Punkte (Augen 3, verbal 3, motorisch 5)",
      "C": "6 Punkte (Augen 1, verbal 2, motorisch 3)",
      "D": "9 Punkte (Augen 2, verbal 2, motorisch 5)"
    },
    "answer": "D",
    "explanation": "Augenöffnen auf Schmerz zählt 2, unverständliche Laute zählen 2, gezieltes Abwehren zählt 5, zusammen 9 Punkte. Die anderen Werte ergeben sich aus falsch zugeordneten Teilpunkten.",
    "id": 731
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Reihenfolge entspricht dem ABCDE-Schema der Notfallversorgung?",
    "options": {
      "A": "Atemweg, Kreislauf, Atmung, Entkleiden, Neurologie",
      "B": "Atmung, Atemweg, Neurologie, Kreislauf, Untersuchen",
      "C": "Kreislauf, Atemweg, Atmung, Neurologie, Entkleiden",
      "D": "Atemweg, Atmung, Kreislauf, Neurologie, Entkleiden"
    },
    "answer": "D",
    "explanation": "Das Schema folgt der Lebensbedrohung: Airway, Breathing, Circulation, Disability, Exposure. Probleme werden in dieser Reihenfolge erkannt und sofort behoben.",
    "id": 732
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient hat seit 2 Stunden einen plötzlichen Vernichtungskopfschmerz und Nackensteife. Welche erste Bildgebung ist richtig?",
    "options": {
      "A": "MRT der Wirbelsäule ohne Kontrastmittel zur Beurteilung des Spinalkanals",
      "B": "Duplexsonografie der Halsgefäße zur Beurteilung der Karotiden",
      "C": "Native Schädel-CT, bei unauffälligem Befund eventuell Lumbalpunktion",
      "D": "EEG zur Abklärung epileptischer Aktivität im Hirnstrom"
    },
    "answer": "C",
    "explanation": "Bei Verdacht auf Subarachnoidalblutung ist das Nativ-CT in den ersten Stunden sehr sensitiv. Bei negativem Befund folgt die Lumbalpunktion mit Suche nach Xanthochromie.",
    "id": 733
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient hatte eine TIA mit ABCD2-Score von 5. Wie ist vorzugehen?",
    "options": {
      "A": "Stationäre Aufnahme mit Bildgebung und Rhythmusmonitoring",
      "B": "Entlassung mit einem Hausarzttermin in drei Monaten",
      "C": "Beobachtung zu Hause, da sich die Symptome zurückgebildet haben",
      "D": "Vorsorgliche Lyse, da ein Infarkt in den nächsten Tagen droht"
    },
    "answer": "A",
    "explanation": "Ein Score von 4 und mehr bedeutet hohes Frührisiko für einen Schlaganfall, deshalb wird stationär abgeklärt. Eine Lyse ohne anhaltende Symptome ist nicht indiziert.",
    "id": 734
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einem Patienten mit Guillain-Barré-Syndrom soll die Atemfunktion überwacht werden. Welcher Parameter kündigt eine drohende Intubationspflicht an?",
    "options": {
      "A": "Ein Kreatininanstieg über 1,5 mg/dl im Serum",
      "B": "Ein Blutzucker unter 70 mg/dl im Tagesprofil",
      "C": "Eine einseitige Pupillenerweiterung im Seitenvergleich",
      "D": "Eine Vitalkapazität unter 20 ml pro kg Körpergewicht"
    },
    "answer": "D",
    "explanation": "Die Atemmuskulatur wird beim Guillain-Barré-Syndrom schwach, ein Abfall der Vitalkapazität unter 20 ml pro kg gilt als Intubationszeichen. Kreatinin, Blutzucker und Pupillen zeigen dies nicht an.",
    "id": 735
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient unter Morphin-Pumpe ist somnolent, die Atemfrequenz beträgt 6 pro Minute, die Pupillen sind eng. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Atemweg sichern, Sauerstoff geben und Naloxon in kleinen Schritten titrieren",
      "B": "Flumazenil 0,5 mg intravenös als Antidot der Opioide geben",
      "C": "Naloxon 2 mg als Bolus, damit die Wirkung länger anhält",
      "D": "Beobachtung ohne Eingriff, bis die Atemfrequenz von allein ansteigt"
    },
    "answer": "A",
    "explanation": "Naloxon wird titriert, um die Atmung zu bessern ohne eine akute Schmerzkrise oder einen Entzug auszulösen. Seine Wirkdauer ist kürzer als die vieler Opioide, deshalb ist Überwachung nötig.",
    "id": 736
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient hat vor 30 Minuten 5000 IE unfraktioniertes Heparin erhalten und blutet. Welches Antidot ist richtig?",
    "options": {
      "A": "Vitamin K1 5 mg intravenös zur Aufhebung der Heparinwirkung",
      "B": "Protamin, etwa 1 mg pro 100 IE des kürzlich gegebenen Heparins",
      "C": "Idarucizumab 5 g als Kurzinfusion über 20 Minuten",
      "D": "Tranexamsäure als spezifisches Antidot des Heparins"
    },
    "answer": "B",
    "explanation": "Protamin bindet Heparin im Verhältnis von etwa 1 mg auf 100 IE. Vitamin K wirkt gegen Cumarine, Idarucizumab gegen Dabigatran, Tranexamsäure hemmt die Fibrinolyse.",
    "id": 737
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einer großen Hirnblutung mit Hirndruckzeichen sollen allgemeine Maßnahmen ergriffen werden. Welche ist richtig?",
    "options": {
      "A": "Flachlagerung zur Verbesserung der Hirndurchblutung",
      "B": "Trendelenburg-Lagerung zur Senkung des intrakraniellen Drucks",
      "C": "Oberkörperhochlagerung um etwa 30 Grad und Vermeidung von Hypoxie",
      "D": "Flüssigkeitsrestriktion auf weniger als 500 ml pro Tag"
    },
    "answer": "C",
    "explanation": "Die Hochlagerung fördert den venösen Abfluss, Hypoxie und Hyperkapnie steigern den Hirndruck. Flach- oder Kopftieflage erhöhen den Druck.",
    "id": 738
  },
  {
    "domain": "notfallmedizin",
    "question": "Nach heftigem Erbrechen treten plötzlicher Thoraxschmerz und ein Hautemphysem am Hals auf. Was ist die Verdachtsdiagnose?",
    "options": {
      "A": "Ösophagusruptur (Boerhaave-Syndrom), Diagnostik mit CT und Kontrastmittel",
      "B": "Mallory-Weiss-Syndrom mit Blutung aus oberflächlichen Schleimhauteinrissen",
      "C": "Akute Cholezystitis mit Ausstrahlung des Schmerzes in die Schulter",
      "D": "Akute Pankreatitis mit gürtelförmigem Oberbauchschmerz"
    },
    "answer": "A",
    "explanation": "Erbrechen, Thoraxschmerz und Hautemphysem bilden die Mackler-Trias der Ösophagusruptur. Beim Mallory-Weiss-Syndrom steht die Blutung im Vordergrund, nicht die Luft im Gewebe.",
    "id": 739
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine Patientin mit biliärer Pankreatitis ist mäßig dehydriert. Welche Flüssigkeitstherapie ist richtig?",
    "options": {
      "A": "Balancierte kristalloide Lösung, zum Beispiel Ringer-Laktat, plus Analgesie",
      "B": "Karenz von Nahrung und Flüssigkeit ohne Infusion",
      "C": "Hochdosierte Gabe von Kolloiden und Albumin zur Volumensubstitution bei erhaltener Diurese",
      "D": "Prophylaktische Gabe von Meropenem für 14 Tage"
    },
    "answer": "A",
    "explanation": "Bei akuter Pankreatitis sind Volumengabe mit balancierten Kristalloiden, Schmerztherapie und früher Kostaufbau die Basis. Eine Antibiotikaprophylaxe ist nicht empfohlen.",
    "id": 740
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein älterer Patient mit Vorhofflimmern hat plötzlich stärkste Bauchschmerzen bei zunächst weichem Abdomen und erhöhtem Laktat. Was ist zu tun?",
    "options": {
      "A": "Gastroenteritis annehmen, Stuhlkultur abnehmen und Flüssigkeit geben, Verlaufskontrolle in 48 Stunden",
      "B": "Divertikulitis annehmen und die Koloskopie am nächsten Tag planen",
      "C": "Akute Mesenterialischämie vermuten und rasch eine CT-Angiografie veranlassen",
      "D": "Reizdarm annehmen, beruhigen und Ballaststoffe verordnen"
    },
    "answer": "C",
    "explanation": "Schmerz außer Verhältnis zum Tastbefund, Vorhofflimmern und Laktat sind typisch für Mesenterialembolie. Ohne rasche Revaskularisation stirbt der Darm ab.",
    "id": 741
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein mechanischer Dünndarmileus mit Erbrechen liegt vor. Welche Initialmaßnahme ist richtig?",
    "options": {
      "A": "Nahrungskarenz, Magensonde, Infusion und Chirurgie-Konsil",
      "B": "Metoclopramid hochdosiert intravenös zur Anregung der Darmbewegung",
      "C": "Lactulose-Einläufe und Beginn einer oralen Ernährung nach 48 Stunden",
      "D": "Orales Macrogol zur Entleerung des Darms"
    },
    "answer": "A",
    "explanation": "Beim mechanischen Ileus wird dekomprimiert, ausgeglichen und chirurgisch beurteilt. Prokinetika und orale Abführmittel sind bei Passagehindernis gefährlich.",
    "id": 742
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient hat eine schmerzhafte, nicht reponible Leistenhernie mit Erbrechen. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Wiederholte kräftige Repositionsversuche über mehrere Stunden",
      "B": "Elektiver Operationstermin in vier Wochen",
      "C": "Bruchband tragen lassen und das Befinden beobachten",
      "D": "Dringliche Operation wegen drohender Darmischämie bei Inkarzeration"
    },
    "answer": "D",
    "explanation": "Eine inkarzerierte Hernie kann die Darmdurchblutung abschnüren, deshalb wird dringlich operiert. Wiederholte Repositionsversuche können ischämischen Darm zurückschieben.",
    "id": 743
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient mit Colitis ulcerosa hat Fieber, Tachykardie und ein im Röntgenbild auf 7 cm erweitertes Kolon. Was liegt vor und was ist zu tun?",
    "options": {
      "A": "Harmloser Meteorismus, Loperamid zur Beruhigung der Darmtätigkeit mit Beobachtung am Folgetag",
      "B": "Pseudoobstruktion, Neostigmin als Therapie der Wahl",
      "C": "Divertikulose, Ballaststoffe und weitere Beobachtung",
      "D": "Toxisches Megakolon, intensivmedizinische Therapie und chirurgisches Konsil"
    },
    "answer": "D",
    "explanation": "Ein weites Kolon bei schwerem Schub und Systemzeichen kennzeichnet das toxische Megakolon mit Perforationsgefahr. Loperamid ist kontraindiziert.",
    "id": 744
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine schwere Clostridioides-difficile-Infektion mit Leukozyten von 22.000 pro µl wird behandelt. Was gilt?",
    "options": {
      "A": "Intravenöses Vancomycin als alleinige Therapie",
      "B": "Loperamid zur Stuhlregulierung zusammen mit Rehydrierung",
      "C": "Orales Fidaxomicin oder Vancomycin, Auslöser beenden",
      "D": "Orales Metronidazol dreimal täglich als Standard bei schwerer Form"
    },
    "answer": "C",
    "explanation": "Vancomycin muss oral gegeben werden, damit es im Darm wirkt, intravenös erreicht es das Lumen kaum. Metronidazol ist bei schwerem Verlauf nicht mehr erste Wahl. Loperamid ist riskant.",
    "id": 745
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einem Zirrhosepatienten mit Aszites steigt das Kreatinin unter Diuretika, ein hepatorenales Syndrom wird vermutet. Welche Therapie ist richtig?",
    "options": {
      "A": "Diuretika steigern und die Flüssigkeit streng restringieren",
      "B": "Diuretika pausieren, Albumin geben und Terlipressin einsetzen",
      "C": "Nierenersatzverfahren als ursächliche Therapie ansetzen",
      "D": "NSAR zur Senkung des portalen Drucks verordnen"
    },
    "answer": "B",
    "explanation": "Beim hepatorenalen Syndrom führt die Vasodilatation im Splanchnikusgebiet zur Nierenminderdurchblutung. Albumin und Terlipressin heben den renalen Blutfluss, NSAR verschlechtern die Nierenfunktion.",
    "id": 746
  },
  {
    "domain": "notfallmedizin",
    "question": "Nach der Gabe von intravenösem Ceftriaxon treten Urtikaria, Stridor und ein Blutdruck von 70/40 mmHg auf. Welches Medikament kommt zuerst?",
    "options": {
      "A": "Dimetinden intravenös als Mittel der ersten Wahl bei ausgeprägter Atemnot",
      "B": "Adrenalin 0,5 mg intramuskulär in den seitlichen Oberschenkel",
      "C": "Prednisolon 250 mg intravenös als Notfallmaßnahme",
      "D": "Salbutamol-Inhalation als alleinige Therapie bei Bronchospasmus"
    },
    "answer": "B",
    "explanation": "Bei Anaphylaxie mit Kreislauf- und Atemwegsbeteiligung ist Adrenalin intramuskulär das lebensrettende Medikament. Antihistaminika und Steroide wirken zu langsam und sind nur Ergänzung.",
    "id": 747
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie wird Morphin bei starken Schmerzen in der Notfallsituation intravenös gegeben?",
    "options": {
      "A": "In Einzeldosen von 2 bis 3 mg alle paar Minuten bis zur Wirkung titrieren",
      "B": "Als einmaliger Bolus von 20 mg, um verlässlich zu wirken",
      "C": "Als Dauerinfusion mit 10 mg pro Stunde von Beginn an",
      "D": "Als orale retardierte Gabe von 30 mg mit Wirkung erst nach Stunden"
    },
    "answer": "A",
    "explanation": "Die intravenöse Titration erlaubt, die wirksame Dosis zu finden und eine Atemdepression zu vermeiden. Große Boli sind gefährlich, retardierte Zubereitungen helfen akut nicht.",
    "id": 748
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einem Kalium von 7,2 mmol/l zeigt das EKG hohe, spitze T-Wellen. Welche Maßnahme dient der Membranstabilisierung?",
    "options": {
      "A": "Kaliumchlorid zum Ausgleich der Zellmembran",
      "B": "Calciumgluconat 10 Prozent langsam intravenös",
      "C": "Magnesiumsulfat als Kurzinfusion über 24 Stunden",
      "D": "Furosemid oral zur Senkung des Kaliums"
    },
    "answer": "B",
    "explanation": "Calcium schützt das Myokard vor den Folgen der Hyperkaliämie, senkt aber das Kalium nicht. Danach folgen Insulin mit Glukose und Salbutamol, Ausscheidung durch Diuretika oder Dialyse.",
    "id": 749
  },
  {
    "domain": "notfallmedizin",
    "question": "Nach suizidaler Einnahme von 20 g Paracetamol vor 6 Stunden stellt sich die Frage nach dem Antidot. Was ist richtig?",
    "options": {
      "A": "N-Acetylcystein intravenös, der Beginn wird nicht verzögert",
      "B": "Aktivkohle ohne zusätzliches Antidot, da die Einnahme länger als eine Stunde zurückliegt",
      "C": "Naloxon intravenös als spezifischer Gegenspieler bei Leberversagen",
      "D": "Vitamin K als Substitution der Gerinnungsfaktoren"
    },
    "answer": "A",
    "explanation": "N-Acetylcystein füllt Glutathion auf und verhindert die Leberschädigung durch den toxischen Metaboliten NAPQI. Aktivkohle ist nur früh nach Einnahme sinnvoll, Naloxon wirkt nur bei Opioiden.",
    "id": 750
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein 24-Jähriger hat Peritonitiszeichen bei bekannter perforierter Appendizitis. Welche Therapie ist richtig?",
    "options": {
      "A": "Konservative Behandlung mit oralen Antibiotika und Flüssigkeit",
      "B": "Abwarten und Kontrolle nach 24 Stunden mit Ultraschall",
      "C": "Koloskopie zur Beurteilung der Schleimhaut im Notfall",
      "D": "Notfallmäßige Appendektomie mit perioperativer Antibiotikagabe"
    },
    "answer": "D",
    "explanation": "Eine perforierte Appendizitis mit Peritonitis erfordert Fokussanierung durch Operation und Antibiotika. Koloskopie ist bei Perforation riskant.",
    "id": 751
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Patient unter Rivaroxaban hat eine lebensbedrohliche Blutung. Was ist richtig?",
    "options": {
      "A": "Protamin als spezifisches Antidot geben gegen den Gerinnungshemmer",
      "B": "Kompression, Absetzen des Medikaments und die Gabe von PPSB erwägen",
      "C": "Vitamin K intravenös in hoher Dosis als Standard ohne weitere Faktoren",
      "D": "Idarucizumab als spezifisches Antidot geben gegen den Faktor-Xa-Hemmer"
    },
    "answer": "B",
    "explanation": "Bei Faktor-Xa-Hemmern ist die Blutung durch Blutstillung, Absetzen und Gerinnungsfaktoren behandelbar. Idarucizumab wirkt nur bei Dabigatran, Protamin bei Heparin, Vitamin K bei Cumarinen.",
    "id": 752
  },
  {
    "domain": "notfallmedizin",
    "question": "Ein Bein ist stark geschwollen, bläulich verfärbt und schmerzhaft, die Pulse sind schwach. Welche Diagnose und welche Maßnahme passen?",
    "options": {
      "A": "Erysipel, orale Penicillintherapie und Kompression",
      "B": "Rupturierte Baker-Zyste, Ruhigstellung und NSAR",
      "C": "Phlegmasia coerulea dolens, Heparin und rasche Gefäßchirurgie",
      "D": "Muskelfaserriss, Kühlung und Schonung des Beins mit Kontrolle bei Verschlechterung"
    },
    "answer": "C",
    "explanation": "Eine massive Beinvenenthrombose kann den Abfluss blockieren und die arterielle Versorgung gefährden, dann drohen Venengangrän und Kompartmentsyndrom. Es besteht Operationsbereitschaft.",
    "id": 753
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Maßnahme gehört bei Sepsis neben der Antibiose zwingend zur Therapie?",
    "options": {
      "A": "Abwarten der Fieberentwicklung bis zur Fokussuche und erst dann Antibiotika",
      "B": "Immunglobuline als Standard bei Sepsis",
      "C": "Frühzeitige Sanierung des Infektionsfokus, etwa Drainage eines Abszesses",
      "D": "Hochdosierte Steroidgabe zur Abschwächung der Immunantwort"
    },
    "answer": "C",
    "explanation": "Ohne Fokussanierung bleibt die Infektionsquelle bestehen, Antibiotika erreichen Abszesse und Nekrosen schlecht. Immunglobuline und hochdosiertes Kortison sind nicht Standard.",
    "id": 754
  },
  {
    "domain": "notfallmedizin",
    "question": "Welcher Befund ist eine Kontraindikation für eine systemische Lyse beim ischämischen Schlaganfall?",
    "options": {
      "A": "Intrakranielle Blutung in der Bildgebung",
      "B": "Alter über 70 Jahre",
      "C": "Leichte arterielle Hypertonie von 160/95 mmHg",
      "D": "Vorhofflimmern in der Anamnese"
    },
    "answer": "A",
    "explanation": "Eine Blutung im CT schließt die Lyse aus. Hohes Alter und Vorhofflimmern sind keine Gegenanzeigen, ein Blutdruck von 160/95 mmHg liegt unter dem Grenzwert von 185/110 mmHg.",
    "id": 755
  },
  {
    "domain": "notfallmedizin",
    "question": "Lorazepam hat einen Status epilepticus nach 10 Minuten nicht beendet. Was ist die zweite Stufe?",
    "options": {
      "A": "Wiederholte Paracetamolgabe und Beobachtung",
      "B": "Carbamazepin über eine Magensonde",
      "C": "Haloperidol zur Beruhigung des Patienten",
      "D": "Levetiracetam, Valproat oder Phenytoin intravenös"
    },
    "answer": "D",
    "explanation": "Wenn die erste Stufe versagt, folgt eine intravenöse Aufsättigung mit einem Antiepileptikum. Carbamazepin gibt es nicht intravenös, Haloperidol wirkt nicht antikonvulsiv.",
    "id": 756
  },
  {
    "domain": "notfallmedizin",
    "question": "Wie ist neutropenes Fieber definiert?",
    "options": {
      "A": "Neutrophile unter 1500 pro µl und Temperatur von mindestens 37,5 Grad und Fieber seit mindestens drei Tagen",
      "B": "Leukozyten unter 4000 pro µl und Temperatur über 38,0 Grad über 24 Stunden",
      "C": "Neutrophile unter 500 pro µl und ein CRP über 100 mg/l über mehrere Tage",
      "D": "Neutrophile unter 500 pro µl und Fieber von 38,3 Grad einmalig oder 38,0 Grad über eine Stunde"
    },
    "answer": "D",
    "explanation": "Die Definition verbindet eine ausgeprägte Neutropenie mit einer bestimmten Temperaturschwelle. Ein erhöhtes CRP ist kein definierendes Kriterium.",
    "id": 757
  },
  {
    "domain": "notfallmedizin",
    "question": "Eine starke untere GI-Blutung mit Schock lässt eine Koloskopie nicht zu. Welche Methode lokalisiert die Blutungsquelle?",
    "options": {
      "A": "CT-Angiografie, gegebenenfalls mit Embolisation",
      "B": "Röntgen-Abdomenübersicht im Stehen oder in Linksseitenlage",
      "C": "Stuhlkultur zur Erregerdiagnostik",
      "D": "Kapselendoskopie als Notfallverfahren"
    },
    "answer": "A",
    "explanation": "Die CT-Angiografie zeigt Kontrastaustritt und erlaubt eine Embolisation. Abdomenübersicht und Stuhlkultur finden die Quelle nicht, die Kapselendoskopie ist keine Notfallmethode.",
    "id": 758
  },
  {
    "domain": "notfallmedizin",
    "question": "Welche Medikation dient nach Subarachnoidalblutung der Vorbeugung eines Vasospasmus?",
    "options": {
      "A": "Clopidogrel als Thrombozytenaggregationshemmer über 21 Tage",
      "B": "Dexamethason zur Hirnödemprophylaxe über 21 Tage",
      "C": "Nimodipin, ein Calciumantagonist, über etwa 21 Tage",
      "D": "Mannitol als Dauerinfusion über 21 Tage"
    },
    "answer": "C",
    "explanation": "Nimodipin senkt die Rate ischämischer Folgeschäden nach Subarachnoidalblutung. Thrombozytenhemmer würden das Blutungsrisiko erhöhen.",
    "id": 759
  },
  {
    "domain": "notfallmedizin",
    "question": "Bei einer Meningokokken-Meningitis wird die Prophylaxe für enge Kontaktpersonen besprochen. Was ist richtig?",
    "options": {
      "A": "Chemoprophylaxe mit Rifampicin oder einmalig Ciprofloxacin für enge Kontakte",
      "B": "Impfung am gleichen Tag ohne Antibiotikum für Kontaktpersonen oder Penicillin als Alternative",
      "C": "Penicillin V über zwei Wochen für die Kontaktpersonen",
      "D": "Keine Maßnahme, da die Erkrankung nicht übertragbar ist"
    },
    "answer": "A",
    "explanation": "Enge Kontaktpersonen erhalten eine Chemoprophylaxe, weil sie durch Tröpfchen angesteckt werden können. Die Impfung allein schützt nicht rasch genug.",
    "id": 760
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient nimmt 60 mg orales Morphin pro Tag. Welche äquianalgetische orale Oxycodon-Dosis ist ungefähr richtig?",
    "options": {
      "A": "Etwa 60 mg pro Tag, da beide Opioide gleich stark wirken",
      "B": "Etwa 30 mg pro Tag, also ein Umrechnungsverhältnis von 2 zu 1",
      "C": "Etwa 15 mg pro Tag, entsprechend einem Verhältnis von 4 zu 1",
      "D": "Etwa 90 mg pro Tag, entsprechend einem Verhältnis von 1 zu 1,5"
    },
    "answer": "B",
    "explanation": "Oxycodon oral ist etwa doppelt so potent wie orales Morphin, daher werden 60 mg Morphin durch etwa 30 mg Oxycodon ersetzt. Bei Opioidwechsel wird zusätzlich wegen unvollständiger Kreuztoleranz vorsichtig dosiert.",
    "id": 761
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Fentanylpflaster mit 25 µg pro Stunde entspricht ungefähr welcher oralen Morphin-Tagesdosis?",
    "options": {
      "A": "Etwa 10 mg orales Morphin in 24 Stunden",
      "B": "Etwa 15 mg orales Morphin täglich",
      "C": "Etwa 200 mg orales Morphin pro Tag",
      "D": "Etwa 60 mg orales Morphin pro Tag"
    },
    "answer": "D",
    "explanation": "Als Faustregel entspricht 25 µg pro Stunde etwa 60 mg oralem Morphin täglich, mit Spannbreite je nach Tabelle. Beim Pflasterwechsel dauert es bis zur vollen Wirkung 12 bis 24 Stunden, daher ist eine Überbrückung nötig.",
    "id": 762
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient nimmt retardiertes Morphin 120 mg pro Tag. Welche orale Bedarfsdosis ist bei Durchbruchschmerz üblich?",
    "options": {
      "A": "Die gesamte Tagesdosis von 120 mg als Einzelgabe schnell freisetzend",
      "B": "Ein Sechstel bis ein Zehntel der Tagesdosis",
      "C": "Ein Drittel der Tagesdosis, hier 40 mg schnell freisetzend",
      "D": "Ein Zwanzigstel der Tagesdosis, hier 6 mg schnell freisetzend"
    },
    "answer": "B",
    "explanation": "Die Bedarfsmedikation beträgt etwa ein Zehntel bis ein Sechstel der Tagesdosis. Zu kleine Dosen wirken nicht, zu große erhöhen das Risiko einer Atemdepression.",
    "id": 763
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient beginnt eine Opioidtherapie. Welche Begleitmaßnahme ist richtig?",
    "options": {
      "A": "Laxanzien erst bei Beschwerden, da sich der Darm an das Opioid gewöhnt",
      "B": "Gleichzeitig ein Laxans wie Macrogol",
      "C": "Ballaststoffe in hohen Mengen ohne zusätzliche Flüssigkeit anbieten",
      "D": "Auf Laxanzien verzichten, damit der Schmerzeffekt nicht abgeschwächt wird"
    },
    "answer": "B",
    "explanation": "Die opioidinduzierte Obstipation bildet sich nicht zurück, daher wird von Beginn an vorgebeugt. Ballaststoffe ohne Flüssigkeit verschlimmern die Verstopfung.",
    "id": 764
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Bei einer eGFR von 20 ml/min soll ein starkes Opioid gewählt werden. Welche Aussage ist richtig?",
    "options": {
      "A": "Morphin in unveränderter Dosis ist geeignet, da die Elimination hepatisch erfolgt",
      "B": "Codein ist geeignet wegen guter renaler Clearance",
      "C": "Pethidin ist geeignet, da keine aktiven Metabolite entstehen",
      "D": "Hydromorphon oder Fentanyl sind geeigneter"
    },
    "answer": "D",
    "explanation": "Morphin-6-Glucuronid wird renal ausgeschieden und kumuliert, das verlängert Sedierung und Atemdepression. Pethidin bildet toxisches Norpethidin und ist ungeeignet.",
    "id": 765
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Tageshöchstdosis Paracetamol gilt für einen normalgewichtigen Erwachsenen, und wie ändert sie sich bei Zirrhose?",
    "options": {
      "A": "6 g, da toxische Wirkungen erst darüber auftreten",
      "B": "4 g, bei Zirrhose deutlich weniger, etwa 2 g",
      "C": "1 g, ohne Anpassung bei Leberkrankheit",
      "D": "8 g, bei Zirrhose um ein Drittel gekürzt"
    },
    "answer": "B",
    "explanation": "Die Obergrenze liegt bei 4 g pro Tag, bei Leberschäden, Alkoholkrankheit und Mangelernährung wird auf etwa 2 g reduziert. Eine Dosis von 6 g oder mehr ist hepatotoxisch.",
    "id": 766
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Auf welche seltene, aber gefährliche Nebenwirkung von Metamizol müssen Patienten hingewiesen werden?",
    "options": {
      "A": "Hepatotoxizität durch Bildung des Metaboliten NAPQI und Ikterus im Verlauf",
      "B": "Ulkusbildung durch ausgeprägte Hemmung von COX-1 im Magen bei längerer Anwendung",
      "C": "Agranulozytose, bei Fieber oder Halsschmerzen sofort abklären lassen",
      "D": "Hyperkaliämie durch Hemmung der Aldosteronwirkung und Muskelschwäche"
    },
    "answer": "C",
    "explanation": "Metamizol kann eine Agranulozytose auslösen, Warnzeichen sind Fieber, Halsschmerz und Schleimhautläsionen. NAPQI entsteht bei Paracetamol, Ulzera sind Folge von NSAR.",
    "id": 767
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Eine Patientin mit Leberzirrhose und Aszites braucht ein Schmerzmittel. Was gilt für NSAR?",
    "options": {
      "A": "Sie werden gemieden, weil Nierenversagen und Varizenblutung drohen",
      "B": "Sie sind bevorzugt, da sie leberschonender als Paracetamol sind",
      "C": "Sie sind in voller Dosis erlaubt, wenn ein PPI dazu gegeben wird",
      "D": "Sie sind kurzzeitig ohne Einschränkung erlaubt"
    },
    "answer": "A",
    "explanation": "NSAR senken die renale Prostaglandinsynthese, bei Zirrhose mit Aszites droht ein Nierenversagen. Zudem erhöhen sie das Blutungsrisiko.",
    "id": 768
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient mit eGFR von 25 ml/min und neuropathischem Schmerz erhält Pregabalin. Was ist richtig?",
    "options": {
      "A": "Die Dosis wird reduziert, da Pregabalin renal ausgeschieden wird",
      "B": "Die Dosis wird erhöht, da die Clearance gesteigert ist",
      "C": "Die Dosis bleibt gleich, da es über die Leber abgebaut wird",
      "D": "Es ist bei Leberzirrhose kontraindiziert"
    },
    "answer": "A",
    "explanation": "Pregabalin und Gabapentin werden unverändert über die Nieren eliminiert, bei Niereninsuffizienz drohen Sedierung und Verwirrtheit. Eine Anpassung ist deshalb nötig.",
    "id": 769
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Arzneimittelgruppen werden als Koanalgetika bei neuropathischen Schmerzen eingesetzt?",
    "options": {
      "A": "Protonenpumpenhemmer und Antazida",
      "B": "Schleifendiuretika und Aldosteronantagonisten",
      "C": "Trizyklische Antidepressiva und Gabapentinoide",
      "D": "Betablocker und ACE-Hemmer"
    },
    "answer": "C",
    "explanation": "Trizyklika und Gabapentinoide wirken auf die gestörte Schmerzleitung und die zentrale Sensibilisierung. Die anderen Gruppen haben keine analgetische Wirkung.",
    "id": 770
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient mit Hirnmetastasen erhält Dexamethason 16 mg täglich. Welche Begleitmaßnahme ist richtig?",
    "options": {
      "A": "Zusätzliche Gabe eines NSAR zur Schmerzstillung bei Knochenschmerzen und Gelenkbeschwerden",
      "B": "Natriumzufuhr erhöhen und Kalium meiden wegen Elektrolytstörungen",
      "C": "Absetzen aller Antibiotika wegen Interaktion und Umstellung auf Chinolone",
      "D": "Magenschutz mit einem PPI und Kontrolle des Blutzuckers"
    },
    "answer": "D",
    "explanation": "Glukokortikoide in hoher Dosis führen zu Gastritis und Hyperglykämie. Die Kombination mit NSAR erhöht das Ulkusrisiko erheblich.",
    "id": 771
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Bei Niereninsuffizienz soll ein Cephalosporin ohne wesentliche Dosisanpassung gegeben werden. Was trifft zu?",
    "options": {
      "A": "Cefazolin wird über die Leber abgebaut und braucht keine Anpassung",
      "B": "Ceftazidim wird über den Stuhl ausgeschieden",
      "C": "Ceftriaxon wird auch biliär ausgeschieden",
      "D": "Cefuroxim ist wegen der Leberelimination unbedenklich"
    },
    "answer": "C",
    "explanation": "Ceftriaxon hat einen doppelten Eliminationsweg, deshalb ist die Dosis bei Niereninsuffizienz meist unverändert. Die anderen Cephalosporine werden renal ausgeschieden.",
    "id": 772
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche typischen Nebenwirkungen haben Aminoglykoside wie Gentamicin?",
    "options": {
      "A": "Sehnenentzündung und Verlängerung der QT-Zeit",
      "B": "Cholestase und Leberzellschaden",
      "C": "Knochenmarksuppression und Agranulozytose",
      "D": "Nephrotoxizität und Ototoxizität"
    },
    "answer": "D",
    "explanation": "Aminoglykoside schädigen Tubuluszellen und das Innenohr, die Spiegelkontrolle und kurze Therapiedauer begrenzen das Risiko. Sehnenrupturen betreffen Fluorchinolone.",
    "id": 773
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welches Risiko ist bei Fluorchinolonen wie Ciprofloxacin besonders zu beachten?",
    "options": {
      "A": "Zahnverfärbung und Wachstumsstörung bei Erwachsenen und Gelenkschmerz",
      "B": "Sehnenruptur und QT-Verlängerung im Alter",
      "C": "Irreversible Hörminderung durch Schädigung der Haarzellen",
      "D": "Red-Man-Syndrom bei zu rascher Infusion"
    },
    "answer": "B",
    "explanation": "Fluorchinolone schädigen Sehnen, vor allem zusammen mit Kortikosteroiden und im Alter, und verlängern die QT-Zeit. Das Red-Man-Syndrom gehört zum Vancomycin.",
    "id": 774
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Wie wird das Red-Man-Syndrom unter Vancomycin vermieden?",
    "options": {
      "A": "Durch langsame Infusion über mindestens 60 Minuten",
      "B": "Durch eine Bolusgabe zur schnellen Spiegelerhöhung",
      "C": "Durch gleichzeitige Gabe von Alkohol zur Gefäßweitstellung",
      "D": "Durch Umstellung auf orale Gabe bei Sepsis"
    },
    "answer": "A",
    "explanation": "Das Red-Man-Syndrom ist eine infusionsgeschwindigkeitsabhängige Histaminfreisetzung. Eine langsame Gabe verhindert es, Boli begünstigen es.",
    "id": 775
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Eine Patientin berichtet über Urtikaria nach Amoxicillin vor 5 Jahren und hat eine ambulant erworbene Pneumonie. Wie wird vorgegangen?",
    "options": {
      "A": "Allergie klären, bei Unsicherheit ein Cephalosporin der dritten Generation",
      "B": "Penicillin ohne Bedenken geben, da Allergien nach Jahren verschwinden",
      "C": "Aminopenicilline mit einem Antihistaminikum kombinieren und weitergeben",
      "D": "Betalaktame ausschließen und ein Chinolon wählen"
    },
    "answer": "A",
    "explanation": "Bei anamnestischer Allergie wird die Schwere geklärt, die Kreuzreaktion mit Cephalosporinen ist gering. Antihistaminika schützen nicht vor einer Anaphylaxie.",
    "id": 776
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient unter Metronidazol trinkt ein Bier. Was droht?",
    "options": {
      "A": "Eine verlängerte Blutungszeit mit Hämatomneigung",
      "B": "Ein Serotoninsyndrom mit Hyperthermie und Klonus",
      "C": "Disulfiram-ähnliche Reaktion mit Flush und Übelkeit",
      "D": "Eine Hyperkaliämie mit EKG-Veränderungen"
    },
    "answer": "C",
    "explanation": "Metronidazol hemmt den Alkoholabbau, es kommt zur Acetaldehydanreicherung. Auf Alkohol wird deshalb während und kurz nach der Therapie verzichtet.",
    "id": 777
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient erhält Linezolid und nimmt dauerhaft einen SSRI ein. Welches Risiko besteht?",
    "options": {
      "A": "Agranulozytose durch verstärkte Immunsuppression",
      "B": "Hypoglykämie durch verlängerte Wirkung",
      "C": "Nephrotoxizität durch gemeinsame Ausscheidung",
      "D": "Serotoninsyndrom durch zusätzliche MAO-Hemmung"
    },
    "answer": "D",
    "explanation": "Linezolid hemmt schwach die Monoaminooxidase, in Kombination mit serotonergen Substanzen kann ein Serotoninsyndrom entstehen.",
    "id": 778
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient unter Phenprocoumon bekommt Cotrimoxazol wegen eines Harnwegsinfekts. Was ist zu erwarten?",
    "options": {
      "A": "Ein Abfall des INR mit Thromboserisiko bei längerer Therapie",
      "B": "Keine Wechselwirkung, da beide renal ausgeschieden werden und eine Dosisanpassung unnötig ist",
      "C": "Ein Anstieg des INR mit Blutungsrisiko, daher engmaschige Kontrolle",
      "D": "Eine verstärkte Heparinwirkung ohne INR-Änderung"
    },
    "answer": "C",
    "explanation": "Cotrimoxazol hemmt CYP2C9 und verdrängt Cumarine aus der Eiweißbindung, der INR steigt. Zusätzlich kann es eine Hyperkaliämie auslösen.",
    "id": 779
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Zu einer Tuberkulosetherapie gehört Rifampicin. Welche Folge hat das für Phenprocoumon?",
    "options": {
      "A": "Wirkverlust durch Enzyminduktion, der INR sinkt",
      "B": "Wirkverstärkung durch Enzymhemmung, der INR steigt",
      "C": "Keine Änderung, da Phenprocoumon nicht metabolisiert wird",
      "D": "Verstärkte Blutung durch Hemmung der Thrombozyten"
    },
    "answer": "A",
    "explanation": "Rifampicin induziert CYP-Enzyme und beschleunigt den Abbau von Cumarinen, der INR fällt. Nach Therapieende kehrt die Wirkung zurück, die Dosis muss wieder angepasst werden.",
    "id": 780
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient erhält Clarithromycin, Ondansetron und Haloperidol. Welches Risiko besteht?",
    "options": {
      "A": "Hyperglykämie durch additive Insulinresistenz",
      "B": "Additive Verlängerung der QT-Zeit mit EKG-Kontrolle",
      "C": "Vermehrte Blutungsneigung durch Thrombozytenhemmung",
      "D": "Lithiumtoxizität durch verminderte Ausscheidung"
    },
    "answer": "B",
    "explanation": "Alle drei Substanzen können die QT-Zeit verlängern, zusammen steigt das Risiko für Torsade-de-pointes-Tachykardien. Kalium und Magnesium werden im Normbereich gehalten.",
    "id": 781
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Nebenwirkungen kommen bei Langzeitgabe von Protonenpumpenhemmern in Betracht?",
    "options": {
      "A": "Hyperkaliämie und Hypercalcämie mit Nierensteinen bei Dauertherapie",
      "B": "Agranulozytose und aplastische Anämie unter Langzeitgabe",
      "C": "Gewichtsverlust und Hyperthyreose bei Langzeitanwendung",
      "D": "Hypomagnesiämie, C.-difficile-Infektionen und Vitamin-B12-Mangel"
    },
    "answer": "D",
    "explanation": "Die verminderte Säure begünstigt Darminfektionen und reduziert die Aufnahme von Magnesium und Vitamin B12. Die genannten Blutbildveränderungen sind nicht typisch.",
    "id": 782
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient nimmt Clopidogrel und soll einen PPI erhalten. Was ist zu beachten?",
    "options": {
      "A": "Omeprazol hemmt CYP2C19, Pantoprazol ist vorzuziehen",
      "B": "Pantoprazol blockiert die Aktivierung stark, Omeprazol ist vorzuziehen",
      "C": "Beide Wirkstoffe beeinflussen Clopidogrel nicht",
      "D": "PPI sind bei Clopidogrel kontraindiziert"
    },
    "answer": "A",
    "explanation": "Clopidogrel ist eine Prodrug, die über CYP2C19 aktiviert wird, Omeprazol und Esomeprazol hemmen dieses Enzym. Pantoprazol hat geringe Interaktion.",
    "id": 783
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Trotz Macrogol besteht bei opioidtherapierten Palliativpatienten eine Obstipation. Welche Substanz kommt in Betracht?",
    "options": {
      "A": "Naloxon intravenös in analgetischer Dosis",
      "B": "Methylnaltrexon, da es nicht zentral wirkt",
      "C": "Loperamid zur Stuhlregulierung bei Opioidtherapie",
      "D": "Neostigmin als Dauertherapie bei Obstipation"
    },
    "answer": "B",
    "explanation": "Methylnaltrexon blockiert Opioidrezeptoren im Darm, ohne den zentralen Schmerzeffekt aufzuheben. Loperamid verschlimmert die Obstipation.",
    "id": 784
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Aussage zu Metoclopramid ist richtig?",
    "options": {
      "A": "Es ist als Dauertherapie der Gastroparese zugelassen",
      "B": "Es wirkt vor allem über Serotoninantagonismus und ist QT-neutral",
      "C": "Es ist bei Morbus Parkinson Mittel der ersten Wahl",
      "D": "Die Anwendungsdauer ist auf wenige Tage begrenzt"
    },
    "answer": "D",
    "explanation": "Metoclopramid blockiert zentrale Dopaminrezeptoren, Langzeitgabe kann Dyskinesien auslösen. Bei Parkinson ist es kontraindiziert.",
    "id": 785
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welches Antiemetikum wird bei Übelkeit zu Beginn einer Opioidtherapie bevorzugt?",
    "options": {
      "A": "Haloperidol niedrig dosiert an der Triggerzone",
      "B": "Butylscopolamin, da es die Triggerzone blockiert",
      "C": "Pantoprazol zur Senkung der Magensäure",
      "D": "Lactulose zur Anregung der Darmtätigkeit"
    },
    "answer": "A",
    "explanation": "Opioide aktivieren die Triggerzone über Dopaminrezeptoren, niedrige Haloperidoldosen sind wirksam. Butylscopolamin und PPI behandeln diese Ursache nicht.",
    "id": 786
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Eine Benzodiazepinüberdosierung führt zu Atemdepression. Welches Antidot ist richtig?",
    "options": {
      "A": "Naloxon, da es sedierende Substanzen aufhebt",
      "B": "Physostigmin als Standardantidot",
      "C": "Flumazenil, das kürzer wirkt als Benzodiazepine",
      "D": "Acetylcystein zur Entgiftung der Leber"
    },
    "answer": "C",
    "explanation": "Flumazenil ist der kompetitive Antagonist am Benzodiazepinrezeptor. Wegen kurzer Wirkdauer drohen Rebound und Krampfanfälle, besonders bei Dauertherapie.",
    "id": 787
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient hat unter Phenprocoumon einen INR von 6,0 ohne Blutung. Was ist angemessen?",
    "options": {
      "A": "Phenprocoumon pausieren, niedrig dosiert Vitamin K oral",
      "B": "PPSB intravenös und Aufnahme auf die Intensivstation",
      "C": "Protamin 1 mg pro 100 IE zur Aufhebung",
      "D": "Dosis verdoppeln, um den Zielbereich zu erreichen"
    },
    "answer": "A",
    "explanation": "Ohne Blutung genügt Pausieren, Vitamin K wird in niedriger Dosis erwogen. PPSB ist für Blutungen oder Notoperationen vorgesehen.",
    "id": 788
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Für Apixaban gilt bei Vorhofflimmern eine reduzierte Dosis von 2,5 mg zweimal täglich. Wann?",
    "options": {
      "A": "Bei Patienten über 65 Jahren",
      "B": "Bei Körpergewicht unter 90 kg und Kreatinin unter 1,0 mg/dl",
      "C": "Bei zwei von drei Kriterien: Alter, Gewicht und Kreatinin",
      "D": "Bei Einnahme von Protonenpumpenhemmern"
    },
    "answer": "C",
    "explanation": "Die Dosisreduktion erfordert mindestens zwei von drei Kriterien: Alter, Gewicht und Serumkreatinin. Ein höheres Alter allein genügt nicht.",
    "id": 789
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient mit eGFR von 25 ml/min soll wegen Vorhofflimmerns antikoaguliert werden. Was gilt für Dabigatran?",
    "options": {
      "A": "Die Dosis wird halbiert, die Therapie wird fortgeführt",
      "B": "Es ist erlaubt, da es überwiegend hepatisch eliminiert wird",
      "C": "Es ist unter 30 ml/min kontraindiziert",
      "D": "Es kann bei Leberzirrhose nicht gegeben werden"
    },
    "answer": "C",
    "explanation": "Dabigatran wird zu etwa 80 Prozent über die Nieren ausgeschieden und kumuliert bei Niereninsuffizienz. Unter 30 ml/min ist es kontraindiziert.",
    "id": 790
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Bei einem Patienten fällt die Thrombozytenzahl am Tag 7 unter Heparin von 220 auf 80 Giga/l. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Heparin-Dosis steigern, um die Thrombenbildung zu bremsen",
      "B": "Thrombozytenkonzentrat transfundieren und Heparin fortführen",
      "C": "Auf niedermolekulares Heparin umstellen",
      "D": "Heparin absetzen und Argatroban als Alternative geben"
    },
    "answer": "D",
    "explanation": "Der Abfall nach 5 bis 14 Tagen spricht für eine HIT Typ II, die prothrombotisch wirkt. Alle Heparine müssen abgesetzt werden, auch niedermolekulare.",
    "id": 791
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welches Risiko ist bei der Verordnung von Valproat an eine Frau im gebärfähigen Alter besonders zu beachten?",
    "options": {
      "A": "Erhöhte Fruchtbarkeit durch Enzyminduktion",
      "B": "Teratogenität mit Neuralrohrdefekten",
      "C": "Hypoglykämie durch Hemmung der Glukoneogenese",
      "D": "Verfärbung des Zahnschmelzes beim Kind"
    },
    "answer": "B",
    "explanation": "Valproat ist stark teratogen und beeinträchtigt die kognitive Entwicklung der Kinder. Die Anwendung bei Frauen im gebärfähigen Alter unterliegt strengen Auflagen.",
    "id": 792
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Eine Patientin unter Carbamazepin entwickelt Müdigkeit, Natrium 122 mmol/l. Welche Nebenwirkung liegt nahe?",
    "options": {
      "A": "Hyponatriämie und Enzyminduktion",
      "B": "Hyperkaliämie durch Aldosteronhemmung",
      "C": "Hypoglykämie durch Insulinausschüttung",
      "D": "Hyperkalzämie durch Vitamin-D-Aktivierung"
    },
    "answer": "A",
    "explanation": "Carbamazepin kann ein SIADH-ähnliches Bild hervorrufen und induziert CYP-Enzyme, wodurch Wirkspiegel anderer Medikamente sinken.",
    "id": 793
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Wie schnell darf Phenytoin intravenös infundiert werden?",
    "options": {
      "A": "Bis zu 200 mg pro Minute, da keine Hypotonie auftritt",
      "B": "Höchstens 50 mg pro Minute",
      "C": "Als Bolus innerhalb von 10 Sekunden",
      "D": "Über 24 Stunden als Dauerinfusion"
    },
    "answer": "B",
    "explanation": "Zu schnelle Phenytoingabe löst wegen des Lösungsmittels Hypotonie und Arrhythmien aus, die Grenze von 50 mg pro Minute wird eingehalten.",
    "id": 794
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Warum wird Lamotrigin langsam aufdosiert?",
    "options": {
      "A": "Um eine Hyponatriämie zu verhindern und eine Hyperkaliämie bei gleichzeitiger Gabe von Valproat",
      "B": "Um schwere Hautreaktionen wie das Stevens-Johnson-Syndrom zu vermeiden",
      "C": "Um die Leberenzyme zu normalisieren im Verlauf der ersten Wochen",
      "D": "Um Gewichtszunahme zu begrenzen und die Compliance zu verbessern"
    },
    "answer": "B",
    "explanation": "Zu schnelles Aufdosieren erhöht das Risiko von Exanthem und Stevens-Johnson-Syndrom. Die Kombination mit Valproat verstärkt das Risiko.",
    "id": 795
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Wechselwirkung hat Johanniskraut mit Phenprocoumon?",
    "options": {
      "A": "Enzyminduktion, der INR sinkt",
      "B": "Enzymhemmung hebt den INR, das Blutungsrisiko steigt",
      "C": "Keine Wechselwirkung, da pflanzliche Mittel unwirksam sind",
      "D": "Verstärkung der Thrombozytenhemmung"
    },
    "answer": "A",
    "explanation": "Johanniskraut induziert CYP3A4 und andere Enzyme, die Wirkspiegel von Phenprocoumon, Immunsuppressiva und Antikonzeptiva fallen. Pflanzliche Mittel sind nicht automatisch harmlos.",
    "id": 796
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient nimmt Azathioprin und soll Allopurinol erhalten. Was ist zu beachten?",
    "options": {
      "A": "Beide Stoffe wirken synergistisch ohne Dosisanpassung",
      "B": "Allopurinol senkt die Wirkung von Azathioprin, die Dosis wird erhöht",
      "C": "Allopurinol hemmt den Abbau von Azathioprin",
      "D": "Die Kombination ist harmlos, die Nierenfunktion wird kontrolliert"
    },
    "answer": "C",
    "explanation": "Allopurinol hemmt die Xanthinoxidase und verstärkt dadurch 6-Mercaptopurin aus Azathioprin, es droht eine Knochenmarksuppression. Die Dosis wird auf etwa ein Viertel gesenkt.",
    "id": 797
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient unter Methotrexat nimmt wegen Rückenschmerzen regelmäßig Ibuprofen und erhält Cotrimoxazol. Welches Risiko besteht?",
    "options": {
      "A": "Verminderte Wirkung von Methotrexat und Krankheitsschub",
      "B": "Verstärkte Wirkung von Ibuprofen ohne Risiko",
      "C": "Methotrexat-Toxizität mit Knochenmarksuppression",
      "D": "Hypoglykämie mit Krampfanfall"
    },
    "answer": "C",
    "explanation": "NSAR und Cotrimoxazol verringern die renale Elimination und verdrängen Methotrexat aus der Bindung, es droht eine Panzytopenie.",
    "id": 798
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche typischen Nebenwirkungen hat Spironolacton bei Aszitestherapie?",
    "options": {
      "A": "Hyperkaliämie und Gynäkomastie",
      "B": "Hypokaliämie und Hypoglykämie",
      "C": "Hyperglykämie und Tachykardie",
      "D": "Hypernatriämie und Exanthem"
    },
    "answer": "A",
    "explanation": "Spironolacton hemmt den Aldosteronrezeptor, das Kalium steigt, die antiandrogene Wirkung führt zur Gynäkomastie. Kalium und Kreatinin werden kontrolliert.",
    "id": 799
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Bei einem Patienten mit Child-Pugh-C-Zirrhose soll ein Opioid verordnet werden. Was gilt?",
    "options": {
      "A": "Die Dosis wird verdoppelt, da die Leber schneller abbaut und die Infusion beschleunigt",
      "B": "Substanzen mit hohem First-Pass-Effekt wie Morphin niedriger dosieren",
      "C": "Das Intervall wird verkürzt, weil die Wirkung kürzer ist bei ansonsten normaler Dosis",
      "D": "Es gibt keine Besonderheiten bei Leberzirrhose bei der Opioidtherapie, Standarddosierung genügt"
    },
    "answer": "B",
    "explanation": "Bei Zirrhose sinkt der First-Pass-Effekt, die Bioverfügbarkeit steigt, daher erhöht sich die Wirkung bei gleicher Dosis. Die Gefahr einer Enzephalopathie ist zusätzlich erhöht.",
    "id": 800
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Wie lange ist ein Betäubungsmittelrezept gültig, wenn der Ausstellungstag mitgezählt wird?",
    "options": {
      "A": "Acht Tage",
      "B": "Sieben Tage",
      "C": "Vier Wochen",
      "D": "Drei Monate"
    },
    "answer": "A",
    "explanation": "Nach der Betäubungsmittel-Verschreibungsverordnung ist ein BtM-Rezept acht Tage gültig, einschließlich des Ausstellungstages. Danach darf es nicht mehr beliefert werden.",
    "id": 801
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Wie lange muss Teil III des BtM-Rezepts, der in der Praxis verbleibt, aufbewahrt werden?",
    "options": {
      "A": "Ein Jahr, danach darf er vernichtet werden",
      "B": "Zehn Jahre, wie die Patientenakte",
      "C": "Fünf Jahre, wie Abrechnungsunterlagen",
      "D": "Drei Jahre, gesichert aufbewahrt"
    },
    "answer": "D",
    "explanation": "Der Teil III verbleibt beim Arzt und wird drei Jahre gesichert aufbewahrt. Die Fristen der Patientenakte nach dem BGB sind davon unabhängig.",
    "id": 802
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Wie lautet die Regel der richtigen Medikamentengabe, die zur Vermeidung von Medikationsfehlern dient?",
    "options": {
      "A": "Richtiger Patient, richtiges Arzneimittel, richtige Dosis, richtiger Applikationsweg, richtiger Zeitpunkt",
      "B": "Richtige Station, richtige Dosis, richtige Packungsgröße, richtiger Zeitpunkt, richtiger Hersteller",
      "C": "Richtiger Arzt, richtiger Apotheker, richtiger Preis, richtiges Rezept, richtiges Datum",
      "D": "Richtiger Patient, richtige Diagnose, richtige Station, richtiges Bett, richtiges Gerät"
    },
    "answer": "A",
    "explanation": "Die 5-R-Regel prüft vor jeder Gabe Patient, Medikament, Dosis, Applikationsweg und Zeitpunkt. Sie bezieht sich nicht auf Preis oder Hersteller.",
    "id": 803
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Beinahefehler bei der Medikamentengabe wird bemerkt. Was ist angemessen?",
    "options": {
      "A": "Verschweigen, da kein Schaden entstanden ist",
      "B": "Meldung im Fehlerberichtssystem (CIRS), damit die Organisation lernt",
      "C": "Den Kollegen öffentlich vor dem Team zur Rede stellen",
      "D": "Die Meldung auf den Tag der nächsten Qualitätsprüfung verschieben"
    },
    "answer": "B",
    "explanation": "CIRS-Systeme erfassen kritische Ereignisse anonym und ohne Schuldzuweisung. Aus Beinahefehlern lassen sich Systemschwächen erkennen, bevor Schaden eintritt.",
    "id": 804
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ab wie vielen dauerhaft verordneten Arzneimitteln besteht für gesetzlich Versicherte Anspruch auf einen Medikationsplan?",
    "options": {
      "A": "Ab fünf gleichzeitig angewendeten Arzneimitteln",
      "B": "Ab einem verordneten Arzneimittel",
      "C": "Ab drei gleichzeitig verordneten Arzneimitteln",
      "D": "Ab zehn gleichzeitig angewendeten Arzneimitteln"
    },
    "answer": "C",
    "explanation": "Nach § 31a SGB V haben Patienten ab drei dauerhaft verordneten Arzneimitteln Anspruch auf einen Medikationsplan. Er soll Doppelverordnungen und Wechselwirkungen vermeiden.",
    "id": 805
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein älterer Patient nimmt acht Medikamente und vergisst häufig Einnahmen. Welche Maßnahme fördert die Adhärenz?",
    "options": {
      "A": "Dosis erhöhen, um vergessene Einnahmen auszugleichen",
      "B": "Medikamente gleichzeitig pausieren, bis Beschwerden auftreten",
      "C": "Auf Erklärungen verzichten, um den Patienten nicht zu verunsichern",
      "D": "Einnahmeschema vereinfachen und den Patienten einbeziehen"
    },
    "answer": "D",
    "explanation": "Weniger Einnahmezeitpunkte und verständliche Information erhöhen die Therapietreue. Eigenmächtiges Absetzen oder höhere Dosen sind gefährlich.",
    "id": 806
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Bei einer eGFR von 20 ml/min soll ein Patient mit Beinvenenthrombose antikoaguliert werden. Was ist bei Enoxaparin zu beachten?",
    "options": {
      "A": "Die Dosis wird verdoppelt, da die Elimination beschleunigt ist",
      "B": "Die Dosis wird reduziert oder unfraktioniertes Heparin gewählt",
      "C": "Die Dosis bleibt unverändert, da es über die Leber abgebaut wird",
      "D": "Es ist bei Zirrhose kontraindiziert, bei Niereninsuffizienz bevorzugt"
    },
    "answer": "B",
    "explanation": "Niedermolekulare Heparine werden renal ausgeschieden und akkumulieren bei niedriger eGFR. Unfraktioniertes Heparin ist dann besser steuerbar.",
    "id": 807
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Was gilt für die Therapie mit Vancomycin bei eingeschränkter Nierenfunktion?",
    "options": {
      "A": "Dosis unverändert lassen, da es hepatisch eliminiert wird",
      "B": "Dosis steigern, da die Wirkung vermindert ist",
      "C": "Talspiegel kontrollieren und die Dosis an die Nierenfunktion anpassen",
      "D": "Auf Spiegelkontrollen verzichten, da der Wirkstoff gut steuerbar ist"
    },
    "answer": "C",
    "explanation": "Vancomycin wird renal ausgeschieden und ist nephro- und ototoxisch, Spiegelkontrolle und Dosisanpassung sind erforderlich.",
    "id": 808
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient mit Epilepsie unter Valproat erhält Meropenem. Was ist zu erwarten?",
    "options": {
      "A": "Absinken des Valproat-Spiegels und erhöhtes Anfallsrisiko",
      "B": "Anstieg des Valproat-Spiegels und Intoxikation",
      "C": "Keine Wechselwirkung, da Carbapeneme neutral sind",
      "D": "Verstärkte antiepileptische Wirkung ohne Spiegelveränderung"
    },
    "answer": "A",
    "explanation": "Carbapeneme senken den Valproatspiegel stark, die Kombination wird vermieden oder durch ein anderes Antiepileptikum ersetzt.",
    "id": 809
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient nimmt Tramadol und einen SSRI. Welches Risiko besteht?",
    "options": {
      "A": "Verstärkte Obstipation ohne weitere Risiken",
      "B": "Hyponatriämie mit Krampfanfall durch ADH-Mangel",
      "C": "Wirkverlust beider Substanzen",
      "D": "Serotoninsyndrom und erhöhte Krampfneigung"
    },
    "answer": "D",
    "explanation": "Tramadol hemmt die Wiederaufnahme von Serotonin und Noradrenalin, mit SSRI sind Serotoninsyndrom und Krampfanfälle möglich.",
    "id": 810
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient wird von Morphin auf Hydromorphon umgestellt. Wie wird die Dosis gewählt?",
    "options": {
      "A": "Die errechnete Dosis wird verdoppelt, um Entzug zu verhindern",
      "B": "Die errechnete Dosis wird unverändert übernommen",
      "C": "Die Dosis wird wegen unvollständiger Kreuztoleranz um ein Viertel bis die Hälfte gesenkt",
      "D": "Die Dosis wird nach Gewicht neu festgelegt, ohne Berücksichtigung der Vortherapie"
    },
    "answer": "C",
    "explanation": "Umrechnungstabellen sind Näherungen, die Kreuztoleranz ist unvollständig. Deshalb wird vorsichtig reduziert und nach Wirkung titriert.",
    "id": 811
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Für welche Patientengruppe soll die PRISCUS-Liste herangezogen werden?",
    "options": {
      "A": "Schwangere, sie nennt teratogene Substanzen",
      "B": "Kinder, sie nennt Dosierungen nach Körpergewicht",
      "C": "Dialysepatienten, sie nennt Substanzen mit Nierenschäden",
      "D": "Ältere Menschen, sie nennt potenziell ungeeignete Arzneimittel"
    },
    "answer": "D",
    "explanation": "Die PRISCUS-Liste benennt Wirkstoffe, die bei älteren Menschen ein ungünstiges Nutzen-Risiko-Verhältnis haben, und schlägt Alternativen vor.",
    "id": 812
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Warum wird Gentamicin meist einmal täglich gegeben?",
    "options": {
      "A": "Wegen der zeitabhängigen Wirkung und der besseren Verträglichkeit bei Dauerinfusion",
      "B": "Wegen der kurzen Halbwertszeit von unter einer Stunde",
      "C": "Wegen der konzentrationsabhängigen Wirkung und der geringeren Toxizität",
      "D": "Wegen der fehlenden Nierenelimination"
    },
    "answer": "C",
    "explanation": "Aminoglykoside zeigen einen postantibiotischen Effekt, hohe Spitzenspiegel steigern die Wirkung, niedrige Talspiegel schützen Niere und Ohr.",
    "id": 813
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Penicilline und Cephalosporine wirken zeitabhängig. Welche Konsequenz ergibt sich daraus?",
    "options": {
      "A": "Hohe Einzeldosen einmal täglich sind am wirksamsten",
      "B": "Die Zeit über der Hemmkonzentration soll lang sein",
      "C": "Die Spitzenkonzentration ist der entscheidende Wert",
      "D": "Spiegelkontrollen sind bei allen Patienten vorgeschrieben"
    },
    "answer": "B",
    "explanation": "Bei Betalaktamen entscheidet die Zeit oberhalb der minimalen Hemmkonzentration über die Wirkung. Häufigere Gaben oder verlängerte Infusionen verbessern diesen Wert.",
    "id": 814
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient unter Phenprocoumon erhält Fluconazol. Was ist zu erwarten?",
    "options": {
      "A": "INR-Abfall durch Enzyminduktion mit erhöhtem Thromboserisiko im weiteren Verlauf",
      "B": "Keine Änderung, da Fluconazol lokal wirkt und eine Dosisänderung ist unnötig",
      "C": "Verstärkter Thrombozytenabfall ohne INR-Änderung bei unveränderter Gerinnung",
      "D": "INR-Anstieg durch Hemmung von CYP2C9 und erhöhtes Blutungsrisiko"
    },
    "answer": "D",
    "explanation": "Azole hemmen CYP2C9, der Abbau des Cumarins verlangsamt sich, der INR steigt. Engmaschige Kontrollen sind nötig.",
    "id": 815
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Substanz wird bei terminaler Rasselatmung durch Sekretansammlung eingesetzt?",
    "options": {
      "A": "Butylscopolamin subkutan, da es Sekret hemmt",
      "B": "Morphin in hoher Dosis zur Atemanregung",
      "C": "Furosemid zur Ausschwemmung bei Lungenödem",
      "D": "Acetylcystein zur Verflüssigung des Schleims"
    },
    "answer": "A",
    "explanation": "Butylscopolamin hemmt als Anticholinergikum die Schleimproduktion. Positionierung und Mundpflege ergänzen die Therapie.",
    "id": 816
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Antibiotika erhöhen besonders das Risiko einer Clostridioides-difficile-Infektion?",
    "options": {
      "A": "Doxycyclin und Tetrazykline ohne Wirkung auf die Darmflora",
      "B": "Clindamycin, Cephalosporine und Fluorchinolone",
      "C": "Fosfomycin und Nitrofurantoin bei Harnwegsinfektionen",
      "D": "Vancomycin und Fidaxomicin zur oralen Therapie"
    },
    "answer": "B",
    "explanation": "Clindamycin, Cephalosporine und Fluorchinolone stören die Darmflora und begünstigen die Vermehrung von C. difficile. Vancomycin oral und Fidaxomicin sind Therapie.",
    "id": 817
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Besonderheit gilt für die Anwendung eines Arzneimittels außerhalb der Zulassung (Off-Label-Use)?",
    "options": {
      "A": "Es ist verboten, auch bei fehlender Alternative",
      "B": "Eine Aufklärung ist nicht erforderlich, wenn die Leitlinie es empfiehlt",
      "C": "Die Haftung geht auf den Hersteller über",
      "D": "Der Patient muss besonders aufgeklärt werden, das Haftungsrisiko steigt"
    },
    "answer": "D",
    "explanation": "Beim Off-Label-Use gelten erhöhte Aufklärungs- und Dokumentationspflichten. Die Haftung verbleibt beim Behandelnden.",
    "id": 818
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Ein Patient mit Zirrhose hat Aszites und soll ein Antiemetikum erhalten. Welches Risiko ist bei Ondansetron zu beachten?",
    "options": {
      "A": "Hyperkaliämie durch Aldosteronhemmung",
      "B": "Agranulozytose durch Knochenmarksuppression",
      "C": "Verlängerung der QT-Zeit und Obstipation",
      "D": "Nierenversagen durch tubuläre Schädigung"
    },
    "answer": "C",
    "explanation": "Ondansetron blockiert 5-HT3-Rezeptoren, dabei kann die QT-Zeit verlängert werden, Obstipation ist häufig. Elektrolyte werden kontrolliert.",
    "id": 819
  },
  {
    "domain": "pharmakologie_therapiesicherheit",
    "question": "Welche Aussage zu Buprenorphin im Vergleich zu reinen Opioidagonisten ist richtig?",
    "options": {
      "A": "Als reiner Agonist hat es keine Wirkungsgrenze bei Dosissteigerung",
      "B": "Als Antagonist hebt es die Atemdepression von Morphin sicher auf",
      "C": "Als Prodrug wird es über CYP2D6 aktiviert wie Codein",
      "D": "Partieller Agonist mit Ceiling-Effekt, Entzug möglich"
    },
    "answer": "D",
    "explanation": "Buprenorphin ist ein partieller Agonist mit hoher Rezeptoraffinität, die Atemdepression erreicht ein Plateau, in Kombination mit reinen Agonisten kann es deren Wirkung verdrängen.",
    "id": 820
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welches sonografische Zeichen ist für Gallenblasensteine typisch?",
    "options": {
      "A": "Echofreie Struktur mit dorsaler Schallverstärkung ohne Beweglichkeit",
      "B": "Inhomogene Raumforderung mit zentralem Kokardenzeichen im Querschnitt",
      "C": "Wandverdickung mit dreischichtigem Aufbau ohne Reflexe im Lumen",
      "D": "Echoreicher Reflex mit dorsalem Schallschatten, der sich bei Lagewechsel bewegt"
    },
    "answer": "D",
    "explanation": "Steine reflektieren den Schall stark und werfen einen Schallschatten, bei Lagewechsel rollen sie. Eine echofreie Struktur mit Schallverstärkung ist eine Zyste. Ein Kokardenzeichen findet sich eher bei Darmwandprozessen.",
    "id": 821
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Befundkombination in der Sonografie spricht für eine akute Cholezystitis?",
    "options": {
      "A": "Kollabierte Gallenblase mit Wand unter 2 mm und ohne Steine",
      "B": "Echofreier Inhalt mit dorsaler Schallverstärkung und normal dünner Wand",
      "C": "Erweiterter Ductus choledochus ohne Veränderung der Gallenblasenwand",
      "D": "Wandverdickung über 3 mm, Steine und sonografisches Murphy-Zeichen"
    },
    "answer": "D",
    "explanation": "Entzündete Gallenblasen zeigen eine verdickte, oft geschichtete Wand, Steine und eine Schmerzauslösung unter dem Schallkopf. Eine gering gefüllte Gallenblase ist nach Nahrungsaufnahme normal.",
    "id": 822
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ab welchem Durchmesser gilt der Ductus hepatocholedochus beim Erwachsenen mit Gallenblase sonografisch als erweitert?",
    "options": {
      "A": "Ab etwa 7 mm",
      "B": "Ab etwa 3 mm",
      "C": "Ab etwa 12 mm",
      "D": "Ab etwa 20 mm"
    },
    "answer": "A",
    "explanation": "Normal sind bis etwa 6 bis 7 mm, nach Cholezystektomie auch etwas mehr. Eine Erweiterung deutet auf einen Abfluss behindernden Stein oder Tumor hin, etwa beim Pankreaskopfkarzinom.",
    "id": 823
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welcher Ultraschallbefund passt am besten zu einer Fettleber?",
    "options": {
      "A": "Hypoechogene Leber, dunkler als die Niere, mit betonter Gefäßzeichnung",
      "B": "Höckrige Oberfläche mit verplumpten Rändern und Aszites",
      "C": "Hyperechogene Leber, heller als die Niere, mit verwischter Gefäßzeichnung",
      "D": "Mehrere echofreie Areale mit dorsaler Schallverstärkung"
    },
    "answer": "C",
    "explanation": "Fett erhöht die Schallreflexion, die Leber wird heller und die Tiefe wird abgeschwächt. Eine höckrige Oberfläche mit Aszites spricht für eine Zirrhose, echofreie Areale für Zysten.",
    "id": 824
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Befunde sind bei einer fortgeschrittenen Leberzirrhose sonografisch zu erwarten?",
    "options": {
      "A": "Glatte Oberfläche, spitzer Rand, weite Lebervenen und kleine Milz",
      "B": "Echofreie Raumforderung mit dorsaler Schallverstärkung im rechten Leberlappen",
      "C": "Verkalkte Gallenblasenwand mit Schallschatten ohne Aszites oder Milzvergrößerung",
      "D": "Höckrige Oberfläche, verplumpter Rand, rarefizierte Lebervenen, Splenomegalie und Aszites"
    },
    "answer": "D",
    "explanation": "Durch Umbau und Portalhypertension verändert sich das Organ: knotige Kontur, Gefäßrarefizierung, Milzvergrößerung und freie Flüssigkeit. Das sind Zeichen für Verlaufsbeurteilung und für das HCC-Screening.",
    "id": 825
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wie stellt sich Aszites in der Sonografie dar?",
    "options": {
      "A": "Echoreiche Strukturen mit Schallschatten zwischen den Darmschlingen",
      "B": "Solide Raumforderung mit unscharfer Begrenzung im Mesenterium und Lymphknoten",
      "C": "Echofreie, frei bewegliche Flüssigkeit, zuerst im Morison-Raum und perihepatisch",
      "D": "Gasreflexe mit Wiederholungsechos im kleinen Becken"
    },
    "answer": "C",
    "explanation": "Freie Flüssigkeit ist echofrei und sammelt sich in tiefen Stellen wie dem hepatorenalen Recessus. Schon kleine Mengen lassen sich so erkennen.",
    "id": 826
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ab welcher Länge gilt die Milz sonografisch als vergrößert?",
    "options": {
      "A": "Längsdurchmesser über etwa 11 cm",
      "B": "Längsdurchmesser über etwa 6 cm",
      "C": "Längsdurchmesser über etwa 16 cm",
      "D": "Längsdurchmesser über etwa 25 cm"
    },
    "answer": "A",
    "explanation": "Die normale Milz ist bis etwa 11 cm lang. Splenomegalie findet sich bei Portalhypertension, Lymphomen und myeloproliferativen Erkrankungen.",
    "id": 827
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ab welchem Durchmesser spricht man von einem abdominellen Aortenaneurysma?",
    "options": {
      "A": "Über 1 cm",
      "B": "Über 5 cm",
      "C": "Über 8 cm",
      "D": "Über 3 cm"
    },
    "answer": "D",
    "explanation": "Normal ist die infrarenale Aorta bis etwa 2 cm, ein Aneurysma liegt ab 3 cm vor. Operiert wird meist ab 5,0 bis 5,5 cm oder bei raschem Wachstum und Symptomen.",
    "id": 828
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wie bereitet man einen Patienten auf eine Abdomensonografie vor?",
    "options": {
      "A": "Reichliche Mahlzeit direkt vorher, damit sich die Gallenblase entleert und besser darstellt",
      "B": "Nüchternheit von mindestens sechs Stunden, damit Gallenblase und Darm beurteilbar sind",
      "C": "Einlauf unmittelbar vor der Untersuchung zur Darmreinigung",
      "D": "Aktivkohle am Vortag in hoher Dosis zur Gasbindung im Darm"
    },
    "answer": "B",
    "explanation": "Nach Nahrungsaufnahme zieht sich die Gallenblase zusammen und Luft im Darm stört den Schall. Deshalb wird nüchtern untersucht.",
    "id": 829
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welcher Schallkopf ist für welche Aufgabe richtig gewählt?",
    "options": {
      "A": "Linearschallkopf mit 10 MHz für die tiefe Leber, Konvexschallkopf für Halsgefäße",
      "B": "Konvexschallkopf 3 bis 5 MHz für tiefe Organe, Linearschallkopf mit höherer Frequenz für Gefäße",
      "C": "Konvexschallkopf mit 12 MHz für tiefe Organe, da Frequenz die Eindringtiefe erhöht",
      "D": "Sektorschallkopf mit 1 MHz für die oberflächlichen Venen der Beine"
    },
    "answer": "B",
    "explanation": "Hohe Frequenz bedeutet gute Auflösung, aber geringe Eindringtiefe. Für die Leber nutzt man niedrige Frequenzen, für oberflächliche Gefäße höhere.",
    "id": 830
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welcher sonografische Befund spricht für eine akute Appendizitis?",
    "options": {
      "A": "Nicht komprimierbare, blind endende Struktur mit mehr als 6 mm Durchmesser",
      "B": "Komprimierbare Struktur mit weniger als 3 mm Durchmesser",
      "C": "Gasgefüllter Wurmfortsatz mit sichtbarer Peristaltik",
      "D": "Echofreie Struktur im Mesenterium mit dorsaler Schallverstärkung"
    },
    "answer": "A",
    "explanation": "Der entzündete Appendix ist geschwollen, schmerzhaft und starr. Ein gasgefüllter, komprimierbarer und dünner Wurmfortsatz spricht dagegen.",
    "id": 831
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wann ist eine kontrastverstärkte CT bei akuter Pankreatitis zur Darstellung von Nekrosen sinnvoll?",
    "options": {
      "A": "Frühestens nach etwa 72 Stunden, weil sich Nekrosen erst dann abgrenzen",
      "B": "Innerhalb der ersten Stunde, da Nekrosen sofort sichtbar sind",
      "C": "Erst nach zwei Wochen, weil vorher keine Veränderungen entstehen",
      "D": "Erst wenn die Temperatur 40 Grad überschreitet und Schüttelfrost auftritt"
    },
    "answer": "A",
    "explanation": "Die Perfusionsausfälle der Drüse entwickeln sich über Stunden bis Tage. Eine zu frühe CT kann Nekrosen unterschätzen und belastet die Nieren grundlos.",
    "id": 832
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welcher Befund passt zu einem mechanischen Dünndarmileus im Röntgen-Abdomen?",
    "options": {
      "A": "Sichelförmige Luft unter dem Zwerchfell beidseits",
      "B": "Verkalkte Wand der Gallenblase mit Porzellanaspekt und Wandverdickung",
      "C": "Gasblasen im Portalvenenast der Leber mit Pneumatosis",
      "D": "Mehrere Flüssigkeits-Luft-Spiegel in erweiterten Schlingen (Treppenleitermuster)"
    },
    "answer": "D",
    "explanation": "Beim Ileus staut sich Gas und Flüssigkeit vor dem Hindernis, im Stehen erscheinen Spiegel. Sichelförmige Luft zeigt eine Perforation, Portalvenengas eine Darmischämie.",
    "id": 833
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein bettlägeriger Patient mit Verdacht auf Hohlorganperforation kann nicht stehen. Welche Röntgenaufnahme ist geeignet?",
    "options": {
      "A": "Abdomen in Rechtsseitenlage mit vertikalem Strahlengang von oben",
      "B": "Abdomen in Linksseitenlage mit horizontalem Strahlengang",
      "C": "Abdomen in Rückenlage mit senkrechtem Strahlengang",
      "D": "Abdomen in Bauchlage mit Kopftieflage"
    },
    "answer": "B",
    "explanation": "Freie Luft steigt nach oben und sammelt sich in Linksseitenlage über der Leber. Der horizontale Strahlengang bildet die Luft-Flüssigkeits-Grenze ab. Die CT ist empfindlicher und bei verfügbarer Möglichkeit das Verfahren der Wahl.",
    "id": 834
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welches Kontrastmittel ist bei Perforationsverdacht im Magen-Darm-Trakt vorzuziehen?",
    "options": {
      "A": "Wasserlösliches jodhaltiges Kontrastmittel",
      "B": "Bariumsulfat als Suspension zum Trinken",
      "C": "Gadolinium als intravenöse Gabe",
      "D": "Luft als negatives Kontrastmittel im Magen"
    },
    "answer": "A",
    "explanation": "Barium löst in der Bauchhöhle eine schwere Peritonitis aus. Wasserlösliche jodhaltige Mittel werden resorbiert und sind weniger gefährlich.",
    "id": 835
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Bei einem Patienten mit Vorhofflimmern und plötzlichem, starkem Bauchschmerz ohne Peritonitis besteht Verdacht auf akute Mesenterialischämie. Welche Untersuchung ist am besten?",
    "options": {
      "A": "Abdomensonografie als einzige Untersuchung zum Ausschluss",
      "B": "Röntgen-Abdomen im Stehen zum Ausschluss der Ischämie",
      "C": "Koloskopie am Tag der Aufnahme zur Beurteilung der Schleimhaut",
      "D": "CT-Angiografie mit arterieller und portalvenöser Phase"
    },
    "answer": "D",
    "explanation": "Die CT-Angiografie zeigt den Gefäßverschluss und die Darmwand. Das Röntgenbild ist spät und die Sonografie unzuverlässig. Eine Koloskopie ist nicht sinnvoll.",
    "id": 836
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wann ist nach einer Divertikulitis eine Koloskopie sinnvoll?",
    "options": {
      "A": "Sofort in der akuten Phase zur Therapie der Entzündung und zur Blutstillung",
      "B": "Erst bei einer erneuten Perforation mit freier Luft im Abdomen",
      "C": "Etwa vier bis sechs Wochen nach Abklingen, nach komplizierter Verlaufsform zum Karzinomausschluss",
      "D": "Bei Patienten unter 40 Jahren schon am Aufnahmetag der Entzündung, vor Beginn der Antibiotika"
    },
    "answer": "C",
    "explanation": "In der akuten Entzündung droht eine Perforation. Später muss ein Karzinom ausgeschlossen werden, das einer Divertikulitis gleichen kann.",
    "id": 837
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Warum wird bei Verdacht auf Schlaganfall zuerst ein natives CT des Schädels gemacht?",
    "options": {
      "A": "Um einen frischen Infarkt in der ersten Stunde zu beweisen",
      "B": "Um die Gefäße mit Kontrastmittel darzustellen und Engstellen zu messen",
      "C": "Um eine Hirnblutung vor einer Lysetherapie auszuschließen",
      "D": "Um die Penumbra mit Perfusionsmessung zu quantifizieren und abzugrenzen"
    },
    "answer": "C",
    "explanation": "Die Lyse ist bei Blutung gefährlich. Das native CT zeigt Blut schnell und sicher, einen frischen Infarkt dagegen oft nur gering.",
    "id": 838
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wie stellt sich eine frische intrazerebrale Blutung im nativen CT dar?",
    "options": {
      "A": "Hypodens (dunkel) wie Liquor",
      "B": "Isodens und nicht sichtbar",
      "C": "Signalfrei wie Luft",
      "D": "Hyperdens (hell)"
    },
    "answer": "D",
    "explanation": "Frisches geronnenes Blut hat eine hohe Dichte von etwa 50 bis 70 Hounsfield-Einheiten. Später wird die Blutung iso- und dann hypodens.",
    "id": 839
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche MRT-Sequenz zeigt einen frischen Hirninfarkt bereits nach Minuten?",
    "options": {
      "A": "Diffusionsgewichtete Sequenz (DWI) mit Signalanhebung",
      "B": "T1-Sequenz ohne Kontrastmittel, die erst nach Stunden verändert ist",
      "C": "T2*-Gradientenecho mit Anhebung der Diffusion",
      "D": "FLAIR-Sequenz mit sofortiger Signalanhebung"
    },
    "answer": "A",
    "explanation": "Beim Zellödem sinkt die Diffusion der Wassermoleküle, DWI wird hell. FLAIR zeigt die Veränderung erst nach einigen Stunden.",
    "id": 840
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient wird mit Schlaganfall beim Erwachen gefunden, der Beginn ist unbekannt. Welcher MRT-Befund spricht für eine mögliche Lyse?",
    "options": {
      "A": "FLAIR-Hyperintensität ohne DWI-Läsion im selben Gebiet",
      "B": "DWI-Läsion ohne passende FLAIR-Hyperintensität (DWI-FLAIR-Mismatch)",
      "C": "Hyperdenses Mediazeichen im CT als einziger Befund",
      "D": "Normales CT ohne Gefäßdarstellung und ohne weitere Sequenzen"
    },
    "answer": "B",
    "explanation": "Ein Mismatch zeigt, dass der Infarkt jünger als etwa 4,5 Stunden sein dürfte. Dann kann auch bei unbekanntem Beginn behandelt werden.",
    "id": 841
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Bildgebung zeigt den Verschluss eines großen hirnversorgenden Gefäßes vor einer Thrombektomie?",
    "options": {
      "A": "Nativ-CT des Schädels, in dem der Gefäßverschluss direkt sichtbar ist",
      "B": "CT-Angiografie der hirnversorgenden Arterien",
      "C": "FLAIR-MRT, das Gefäße direkt abbildet",
      "D": "SPECT mit radioaktiv markiertem Technetium"
    },
    "answer": "B",
    "explanation": "Die CT-Angiografie zeigt Stenose und Verschluss etwa der Arteria cerebri media. Das ist Voraussetzung für die mechanische Thrombektomie.",
    "id": 842
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Was bewertet der ASPECTS-Score?",
    "options": {
      "A": "Frühe ischämische Veränderungen im Mediastromgebiet, maximal 10 Punkte",
      "B": "Schwere neurologischer Ausfälle auf einer Skala mit maximal 42 Punkten",
      "C": "Blutvolumen einer intrazerebralen Blutung in Millilitern",
      "D": "Gerinnungsstatus vor Lyse mit Quick und aPTT"
    },
    "answer": "A",
    "explanation": "ASPECTS startet bei 10 Punkten, für jede frühe Ischämieregion im Mediastromgebiet wird ein Punkt abgezogen. Die Schwere der Ausfälle misst die NIHSS.",
    "id": 843
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient hat einen Vernichtungskopfschmerz seit 24 Stunden, das CT ist unauffällig. Wie gehen Sie vor?",
    "options": {
      "A": "Subarachnoidalblutung ist ausgeschlossen, keine weitere Diagnostik nötig",
      "B": "Wiederholung des CT nach vier Wochen zur Verlaufskontrolle",
      "C": "Lumbalpunktion frühestens zwölf Stunden nach Beginn, Suche nach Xanthochromie",
      "D": "Entlassung mit Schmerzmitteln ohne ärztliche Kontrolle"
    },
    "answer": "C",
    "explanation": "Die CT-Empfindlichkeit für SAB nimmt über die Zeit ab. Nach 6 Stunden und vor allem später schließt ein negatives CT sie nicht sicher aus, dann folgt die Lumbalpunktion.",
    "id": 844
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Reihenfolge der Dichte im CT von niedrig nach hoch ist richtig?",
    "options": {
      "A": "Fett, Luft, Wasser, Knochen, frisches Blut",
      "B": "Wasser, Luft, Fett, Knochen, frisches Blut",
      "C": "Luft, Wasser, Fett, frisches Blut, Knochen",
      "D": "Luft, Fett, Wasser, frisches Blut, Knochen"
    },
    "answer": "D",
    "explanation": "Hounsfield-Einheiten: Luft etwa minus 1.000, Fett etwa minus 100, Wasser 0, frisches Blut etwa 50 bis 70, Knochen mehrere hundert.",
    "id": 845
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welches Zeichen sichert in der Kompressionssonografie eine tiefe Beinvenenthrombose am sichersten?",
    "options": {
      "A": "Die Vene ist leicht komprimierbar und echoarm im Querschnitt",
      "B": "Die Arterie pulsiert und füllt sich im Farbduplex mit Fluss",
      "C": "Die Vene lässt sich mit dem Schallkopf nicht komprimieren",
      "D": "Die Venenklappen sind sichtbar und bewegen sich mit Atmung"
    },
    "answer": "C",
    "explanation": "Normale Venen lassen sich mit leichtem Druck zusammendrücken. Ein Thrombus verhindert das. Das ist das wichtigste Duplexkriterium.",
    "id": 846
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welcher Knöchel-Arm-Index weist auf eine periphere arterielle Verschlusskrankheit hin?",
    "options": {
      "A": "Zwischen 0,9 und 1,3",
      "B": "Unter 0,9",
      "C": "Über 1,3 bei Mediasklerose",
      "D": "Genau 1,0"
    },
    "answer": "B",
    "explanation": "Der Index vergleicht den systolischen Knöcheldruck mit dem höheren Armdruck. Unter 0,9 liegt eine Durchblutungsstörung vor. Über 1,3 spricht für verhärtete Gefäße und ist unzuverlässig.",
    "id": 847
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Worauf bezieht sich die Stenosegradbestimmung nach NASCET bei der Karotisstenose?",
    "options": {
      "A": "Auf den geschätzten ursprünglichen Durchmesser im Bereich des Bulbus",
      "B": "Auf den Durchmesser der Arteria carotis communis vor der Teilung",
      "C": "Auf den distalen, nicht stenosierten Durchmesser der Arteria carotis interna",
      "D": "Auf den Durchmesser der kontralateralen Arteria carotis interna"
    },
    "answer": "C",
    "explanation": "NASCET misst gegen das normale Gefäß hinter der Engstelle. Die ECST-Methode bezieht sich auf den Bulbus und ergibt bei gleicher Enge höhere Prozentwerte.",
    "id": 848
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Bildgebung ist vor einer endovaskulären Aneurysmaversorgung der Aorta unentbehrlich?",
    "options": {
      "A": "CT-Angiografie zur Planung von Landezonen und Zugangswegen",
      "B": "Sonografie des Abdomens zur Planung der Prothesengröße und Länge",
      "C": "Röntgen-Abdomen im Stehen mit Messkatheter",
      "D": "Skelettszintigrafie mit Tracerpassage der Aorta"
    },
    "answer": "A",
    "explanation": "Die Prothese muss gesunde Aorta in ausreichender Länge abdichten. Die CT-Angiografie misst Durchmesser, Winkel und Zugangsgefäße.",
    "id": 849
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient mit bekanntem Bauchaortenaneurysma hat plötzlich starke Rücken- und Bauchschmerzen und ist hypoton. Was ist richtig?",
    "options": {
      "A": "MRT mit Kontrastmittel vor weiteren Maßnahmen zur Planung",
      "B": "Koloskopie zum Ausschluss einer Divertikulitis als Schmerzursache, danach Entscheidung über das weitere Vorgehen",
      "C": "Rupturverdacht: sofort in den OP, bei Instabilität Bedside-Sonografie, sonst CT-Angiografie",
      "D": "Röntgen-Abdomen im Stehen und Abwarten des Verlaufs"
    },
    "answer": "C",
    "explanation": "Die Ruptur ist ein Notfall, bei dem Zeit entscheidet. Bildgebung darf die Operation nicht verzögern. Eine MRT ist zu langsam.",
    "id": 850
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wofür wird die konventionelle Angiografie (DSA) heute vor allem eingesetzt?",
    "options": {
      "A": "Als Screening bei Verdacht auf pAVK in der Hausarztpraxis",
      "B": "Als invasives Verfahren, wenn zugleich eine Intervention möglich ist",
      "C": "Als Ersatz der Duplexsonografie bei Verdacht auf Beinvenenthrombose",
      "D": "Als Routineuntersuchung vor einer Cholezystektomie bei Gallensteinen"
    },
    "answer": "B",
    "explanation": "Weil die DSA invasiv ist und Kontrastmittel braucht, nutzt man zuerst Duplex, CT- oder MR-Angiografie. Sie bietet die Möglichkeit der gleichzeitigen Behandlung.",
    "id": 851
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Bei einem Patienten mit eGFR 25 ml/min ist eine kontrastverstärkte CT dringend erforderlich. Was ist richtig?",
    "options": {
      "A": "Indikation prüfen, hydrieren, nephrotoxische Medikamente pausieren, Nierenwerte kontrollieren",
      "B": "Vorab Furosemid geben, um das Kontrastmittel schneller auszuscheiden und die Nierenwerte nicht zu kontrollieren",
      "C": "Doppelte Kontrastmitteldosis geben, damit das Bild trotzdem gut wird",
      "D": "Keine besonderen Maßnahmen, da Kontrastmittel die Nieren nicht schädigen"
    },
    "answer": "A",
    "explanation": "Jodhaltiges Kontrastmittel kann das Nierenversagen verschlechtern. Bei dringender Indikation überwiegt der Nutzen, mit Hydratation und Kontrolle.",
    "id": 852
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient hatte vor Jahren nach jodhaltigem Kontrastmittel eine Urtikaria. Eine CT mit Kontrastmittel ist notwendig. Wie gehen Sie vor?",
    "options": {
      "A": "Nutzen abwägen, anderes Kontrastmittel wählen, Notfallausrüstung bereithalten",
      "B": "Kontrastmittel ohne Vorkehrungen geben, weil sich Reaktionen nicht wiederholen",
      "C": "Die Bildgebung beim Patienten für die Zukunft untersagen",
      "D": "Gadolinium geben, weil es ein jodhaltiges Kontrastmittel ist"
    },
    "answer": "A",
    "explanation": "Eine frühere Reaktion erhöht das Risiko einer erneuten. Sie ist kein absolutes Verbot, aber verlangt Planung. Gadolinium enthält kein Jod.",
    "id": 853
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welches Risiko besteht bei Gadolinium-Kontrastmitteln und schwerer Niereninsuffizienz?",
    "options": {
      "A": "Strahlenschäden der Haut wegen hoher Dosis",
      "B": "Anaphylaxie wegen einer Jodüberempfindlichkeit bei Gadoliniumpräparaten im Allgemeinen",
      "C": "Hämolyse mit Bildung von Methämoglobin im Blut",
      "D": "Nephrogene systemische Fibrose, daher makrozyklische Präparate"
    },
    "answer": "D",
    "explanation": "Bei schwer eingeschränkter Nierenfunktion kann sich Gadolinium im Gewebe ablagern und Hautverhärtung verursachen. Moderne makrozyklische Chelate sind sicherer.",
    "id": 854
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Aussage zur MRT-Sicherheit stimmt?",
    "options": {
      "A": "Metallimplantate sind unabhängig vom Modell unbedenklich für Magnetfelder bis drei Tesla",
      "B": "Implantate müssen auf MR-Tauglichkeit geprüft werden, Fremdkörper im Auge verbieten die MRT",
      "C": "In der Schwangerschaft ist eine MRT verboten, auch ohne Kontrastmittel",
      "D": "Gadolinium darf Schwangeren bedenkenlos gegeben werden"
    },
    "answer": "B",
    "explanation": "Das Magnetfeld kann Metall bewegen oder erhitzen. Eine MRT ohne Kontrastmittel ist in der Schwangerschaft möglich, Gadolinium wird vermieden.",
    "id": 855
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Eine Schwangere in der 20. Woche hat Schmerzen im rechten Unterbauch, die Sonografie ist unklar. Welche weitere Bildgebung ist zu bevorzugen?",
    "options": {
      "A": "CT des Abdomens mit Kontrastmittel ohne Alternativen",
      "B": "MRT mit Gadolinium zur besseren Darstellung",
      "C": "Röntgen-Abdomen im Stehen",
      "D": "MRT des Abdomens ohne Gadolinium"
    },
    "answer": "D",
    "explanation": "Strahlenfreie Verfahren haben Vorrang, daher Sonografie, dann MRT ohne Kontrastmittel. Eine CT bleibt Ausnahmesituationen vorbehalten.",
    "id": 856
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Worauf beruht die FDG-PET?",
    "options": {
      "A": "Absorption von Röntgenstrahlen durch Gewebe unterschiedlicher Dichte mit zusätzlicher Tracergabe",
      "B": "Messung von Wasserstoffkernen im starken Magnetfeld",
      "C": "Erhöhte Glukoseaufnahme stoffwechselaktiver Zellen, falsch positiv bei Entzündungen",
      "D": "Darstellung von Gefäßen über den Dopplereffekt bewegter Blutzellen"
    },
    "answer": "C",
    "explanation": "Das radioaktiv markierte Zuckeranalogon reichert sich in Tumorzellen an, aber auch in Entzündungsherden. Eine Abgrenzung erfordert Klinik und Verlauf.",
    "id": 857
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wofür wird die PET-CT in der Onkologie besonders eingesetzt?",
    "options": {
      "A": "Primärer Nachweis einer Cholezystolithiasis bei Oberbauchschmerz nach Nahrungsaufnahme",
      "B": "Staging und Ansprechbeurteilung beim Hodgkin- und aggressiven Non-Hodgkin-Lymphom",
      "C": "Quantifizierung der Knochendichte bei Verdacht auf Osteoporose",
      "D": "Messung der Leberverfettung bei Verdacht auf Fettleber"
    },
    "answer": "B",
    "explanation": "Lymphome sind FDG-avid. Die PET-CT zeigt das Ausmaß der Erkrankung und entscheidet, ob eine Therapie ausreichend gewirkt hat.",
    "id": 858
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Warum ist die Skelettszintigrafie beim multiplen Myelom wenig geeignet?",
    "options": {
      "A": "Osteolytische Herde ohne Osteoblastenreaktion reichern kaum Tracer an",
      "B": "Das Myelom befällt keine Knochen, sondern das Blut und das Knochenmark im Beckenbereich",
      "C": "Die Strahlenbelastung ist bei Tumorpatienten zu hoch",
      "D": "Der Tracer wird von Plasmazellen schnell abgebaut"
    },
    "answer": "A",
    "explanation": "Die Szintigrafie zeigt Knochenumbau. Beim Myelom wird der Knochen abgebaut, ohne dass angebaut wird, sodass viele Herde unentdeckt bleiben.",
    "id": 859
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Das Abstandsquadratgesetz besagt: Bei verdoppeltem Abstand zur punktförmigen Strahlenquelle beträgt die Dosisleistung",
    "options": {
      "A": "die Hälfte",
      "B": "ein Viertel",
      "C": "ein Achtel",
      "D": "den unveränderten Wert"
    },
    "answer": "B",
    "explanation": "Die Dosisleistung nimmt mit dem Quadrat des Abstands ab. Doppelter Abstand bedeutet ein Viertel. Abstand ist die einfachste und wirksamste Schutzmaßnahme.",
    "id": 860
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wer darf nach dem Strahlenschutzgesetz die rechtfertigende Indikation stellen?",
    "options": {
      "A": "Die medizinisch-technische Radiologieassistenz nach der Anforderung des Klinikers",
      "B": "Ein Strahlenschutzbeauftragter ohne ärztliche Qualifikation und ohne Fachkunde",
      "C": "Der Patient durch seine schriftliche Einwilligung nach der Aufklärung",
      "D": "Ein Arzt mit Fachkunde im Strahlenschutz, nach Abwägung von Nutzen und Risiko"
    },
    "answer": "D",
    "explanation": "Jede Anwendung ionisierender Strahlung braucht eine individuelle Prüfung durch einen fachkundigen Arzt. Die Einwilligung des Patienten ersetzt sie nicht.",
    "id": 861
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wie hoch ist der Grenzwert der effektiven Dosis für beruflich strahlenexponierte Personen pro Kalenderjahr?",
    "options": {
      "A": "20 mSv",
      "B": "6 mSv",
      "C": "1 mSv",
      "D": "100 mSv"
    },
    "answer": "A",
    "explanation": "Für beruflich Exponierte gelten 20 mSv pro Kalenderjahr. 6 mSv ist die Schwelle zum Kontrollbereich, 1 mSv der Grenzwert für die Bevölkerung.",
    "id": 862
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welcher Dosisgrenzwert gilt für das ungeborene Kind einer beruflich strahlenexponierten Schwangeren ab Mitteilung der Schwangerschaft?",
    "options": {
      "A": "1 mSv bis zum Ende der Schwangerschaft",
      "B": "2 mSv pro Monat bis zum Ende der Schwangerschaft",
      "C": "6 mSv im Jahr ab der Mitteilung",
      "D": "20 mSv im Jahr ab der Mitteilung"
    },
    "answer": "A",
    "explanation": "Das Kind wird wie eine Person der Bevölkerung geschützt. Der Arbeitgeber muss die Tätigkeit so gestalten, dass 1 mSv nicht überschritten wird.",
    "id": 863
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wie ist die Strahlenanwendung am Abdomen einer schwangeren Patientin zu bewerten?",
    "options": {
      "A": "Ohne Besonderheiten möglich, da die Bauchdecke das Kind ausreichend schützt",
      "B": "Nur nach besonders strenger rechtfertigender Indikation, wenn strahlenfreie Verfahren nicht genügen",
      "C": "Verboten, auch wenn Lebensgefahr besteht und keine strahlenfreie Alternative vorhanden ist",
      "D": "Bleischürze am Rücken genügt als wirksamer Schutz bei Aufnahmen des Abdomens"
    },
    "answer": "B",
    "explanation": "Sonografie und MRT haben Vorrang. Bei vitaler Indikation ist eine Strahlenanwendung vertretbar. Direkte Strahlung auf das Becken lässt sich durch eine Schürze nicht ausschalten.",
    "id": 864
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welcher Strahlenschaden ist ein deterministischer Schaden?",
    "options": {
      "A": "Strahlungsbedingte Leukämie nach Jahren",
      "B": "Strahleninduzierter Dickdarmkrebs nach Latenzzeit",
      "C": "Strahlenkatarakt der Augenlinse nach hoher Dosis",
      "D": "Vererbbare Mutation in Keimzellen mit Folgen für Nachkommen"
    },
    "answer": "C",
    "explanation": "Deterministische Schäden haben eine Schwellendosis, über der der Schweregrad mit der Dosis wächst. Krebs und Erbschäden sind stochastisch, die Wahrscheinlichkeit nimmt mit der Dosis zu.",
    "id": 865
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "In welcher Einheit wird die effektive Dosis angegeben?",
    "options": {
      "A": "Gray (Gy)",
      "B": "Becquerel (Bq)",
      "C": "Coulomb pro Kilogramm",
      "D": "Sievert (Sv)"
    },
    "answer": "D",
    "explanation": "Sievert berücksichtigt Strahlenart und Organempfindlichkeit. Gray beschreibt die absorbierte Energie pro Masse, Becquerel die Aktivität.",
    "id": 866
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Untersuchung hat die höchste effektive Dosis?",
    "options": {
      "A": "Röntgenaufnahme des Thorax in zwei Ebenen mit etwa 0,1 mSv",
      "B": "CT des Abdomens mit etwa 10 mSv",
      "C": "Sonografie des Abdomens ohne Strahlenbelastung",
      "D": "MRT des Abdomens ohne Strahlenbelastung"
    },
    "answer": "B",
    "explanation": "Eine Abdomen-CT hat eine Dosis, die etwa der natürlichen Strahlenbelastung von mehreren Jahren entspricht. Sonografie und MRT verwenden keine ionisierende Strahlung.",
    "id": 867
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Kontrollbereich liegt vor, wenn Personen dort im Kalenderjahr eine effektive Dosis erhalten können von mehr als",
    "options": {
      "A": "1 mSv",
      "B": "20 mSv",
      "C": "6 mSv",
      "D": "50 mSv"
    },
    "answer": "C",
    "explanation": "Kontrollbereiche sind bei mehr als 6 mSv, der Überwachungsbereich bei mehr als 1 mSv. Dort gelten besondere Zugangs- und Messregeln.",
    "id": 868
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "In welchem Abstand muss die Fachkunde im Strahlenschutz aktualisiert werden?",
    "options": {
      "A": "Spätestens nach zwei Jahren durch eine Hospitation in der Klinik",
      "B": "Spätestens nach fünf Jahren durch einen anerkannten Kurs",
      "C": "Spätestens nach zehn Jahren durch Selbststudium der Fachliteratur",
      "D": "Einmalig durch die Prüfung, danach gilt sie lebenslang"
    },
    "answer": "B",
    "explanation": "Die Fachkunde muss mindestens alle fünf Jahre aktualisiert werden, sonst erlischt die Berechtigung zur Anwendung.",
    "id": 869
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wer hat in Deutschland Anspruch auf ein einmaliges Ultraschallscreening auf ein Bauchaortenaneurysma?",
    "options": {
      "A": "Frauen ab 50 Jahren",
      "B": "Männer ab 50 Jahren",
      "C": "Männer ab 65 Jahren",
      "D": "Raucher ab 40 Jahren"
    },
    "answer": "C",
    "explanation": "Das Screening wird bei Männern ab 65 Jahren einmalig als Kassenleistung angeboten, da Männer deutlich häufiger betroffen sind.",
    "id": 870
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Arzt gibt ohne Einwilligung des Patienten dessen Diagnose an dessen Arbeitgeber weiter. Welche Rechtsfolge droht nach § 203 StGB?",
    "options": {
      "A": "Eine Geldbuße nach dem Ordnungswidrigkeitenrecht, ohne dass ein Strafverfahren eingeleitet wird",
      "B": "Ein Berufsverbot von zehn Jahren kraft Gesetzes",
      "C": "Freiheitsstrafe bis zu einem Jahr oder Geldstrafe wegen Verletzung von Privatgeheimnissen",
      "D": "Lediglich ein Verweis durch die Ärztekammer ohne strafrechtliche Folgen"
    },
    "answer": "C",
    "explanation": "Die unbefugte Offenbarung eines fremden Geheimnisses, das dem Arzt anvertraut wurde, ist nach § 203 StGB eine Straftat. Die Strafe reicht bis zu einem Jahr Freiheitsstrafe oder Geldstrafe. Berufsrechtliche Maßnahmen kommen zusätzlich in Betracht.",
    "id": 871
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Die Ehefrau eines Patienten ruft in der Klinik an und fragt nach den Laborwerten ihres Mannes. Der Patient ist ansprechbar und hat keine Entbindung erklärt. Was ist richtig?",
    "options": {
      "A": "Keine Auskunft ohne Einwilligung; der Patient wird gefragt, wem Informationen gegeben werden dürfen",
      "B": "Es dürfen die Medikamente genannt werden, die Diagnose dagegen nicht",
      "C": "Auskunft ist erlaubt, weil Ehepartner als nächste Angehörige informiert werden dürfen, auch ohne Einwilligung",
      "D": "Auskunft ist erlaubt, wenn die Ehefrau die Versichertennummer des Mannes nennt"
    },
    "answer": "A",
    "explanation": "Die Schweigepflicht gilt auch gegenüber Angehörigen. Solange der Patient einwilligungsfähig ist, entscheidet er selbst, wer informiert wird. Auch Teilauskünfte zu Medikamenten fallen unter die Schweigepflicht.",
    "id": 872
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wie lange gilt die ärztliche Schweigepflicht?",
    "options": {
      "A": "Sie endet nach Ablauf der zehnjährigen Aufbewahrungsfrist der Akte",
      "B": "Sie endet mit dem Tod des Patienten, da ein Verstorbener keine Persönlichkeitsrechte mehr besitzt",
      "C": "Auch über den Tod des Patienten hinaus, soweit keine Befugnis zur Offenbarung besteht",
      "D": "Sie endet mit dem Eintritt des Arztes in den Ruhestand"
    },
    "answer": "C",
    "explanation": "Die Verschwiegenheitspflicht besteht postmortal fort, weil das Geheimnisinteresse des Verstorbenen geschützt bleibt. Die Offenbarung ist nur mit Einwilligung, mutmaßlichem Willen oder bei gesetzlicher Befugnis erlaubt.",
    "id": 873
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein HIV-positiver Patient weigert sich, seine Partnerin über die Infektion zu informieren, und möchte weiterhin ungeschützten Verkehr haben. Welche Aussage trifft zu?",
    "options": {
      "A": "Die Offenbarung kann nach Abwägung durch den Notstand gerechtfertigt sein, wenn die Gefahr konkret ist",
      "B": "Die Partnerin ist durch eine öffentliche Mitteilung der Klinik zu warnen",
      "C": "Eine Offenbarung ist verboten, weil die Schweigepflicht auch bei Gefahr für Dritte gilt",
      "D": "Der Arzt muss das Gesundheitsamt und die Partnerin zur Warnung verpflichtend informieren"
    },
    "answer": "A",
    "explanation": "Die Schweigepflicht kann bei einer gegenwärtigen Gefahr für ein höherwertiges Rechtsgut nach § 34 StGB zurücktreten. Zuerst muss der Arzt aber beraten und auf Eigeninformation hinwirken, die Offenbarung bleibt letztes Mittel.",
    "id": 874
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Arzt wird als Zeuge in einem Strafverfahren gegen einen Patienten geladen. Was gilt?",
    "options": {
      "A": "Er darf nach § 53 StPO das Zeugnis verweigern, wenn der Patient ihn nicht entbunden hat",
      "B": "Er muss in vollem Umfang aussagen, da das Gericht über der ärztlichen Schweigepflicht steht",
      "C": "Er darf schweigen, wenn der Patient inzwischen verstorben ist",
      "D": "Er muss aussagen, wenn der Staatsanwalt dies in der Ladung ausdrücklich verlangt"
    },
    "answer": "A",
    "explanation": "Ärzte haben als Berufsgeheimnisträger ein Zeugnisverweigerungsrecht. Entbindet der Patient ihn von der Schweigepflicht, kann er aussagen, muss aber bei Unsicherheit die Reichweite der Entbindung klären.",
    "id": 875
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Eine Praxis lässt die Server von einer externen IT-Firma warten, die Zugriff auf Patientendaten haben kann. Welche Voraussetzung gilt nach § 203 StGB?",
    "options": {
      "A": "Es genügt, die Firma bei der Wartung der Systeme mündlich um Diskretion und Sorgfalt zu bitten",
      "B": "Eine Verpflichtung ist bei Privatpatienten notwendig, bei Kassenpatienten nicht",
      "C": "Die Firma muss zur Verschwiegenheit verpflichtet werden, damit die Weitergabe zulässig ist",
      "D": "Der Zugang ist erlaubt, wenn die Firma ihren Sitz in Deutschland hat"
    },
    "answer": "C",
    "explanation": "Externe Dienstleister, die an der ärztlichen Tätigkeit mitwirken, dürfen Geheimnisse kennen, wenn der Arzt sie zur Geheimhaltung verpflichtet und sie ihrerseits belehrt. Ohne Verpflichtung macht sich der Arzt strafbar.",
    "id": 876
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Vorschrift im Bürgerlichen Gesetzbuch regelt den Behandlungsvertrag?",
    "options": {
      "A": "§§ 535 ff. BGB als Mietrecht für Praxisräume",
      "B": "§§ 611 ff. BGB als Arbeitsvertragsrecht mit besonderen Vorschriften für Ärzte",
      "C": "§§ 630a ff. BGB, eingefügt durch das Patientenrechtegesetz",
      "D": "§§ 433 ff. BGB als Kaufvertragsrecht"
    },
    "answer": "C",
    "explanation": "Seit dem Patientenrechtegesetz 2013 ist der Behandlungsvertrag in den §§ 630a ff. BGB geregelt. Er ist ein besonderer Dienstvertrag, bei dem der Behandelnde keinen Heilerfolg schuldet, sondern die Behandlung nach dem fachlichen Standard.",
    "id": 877
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welcher Maßstab gilt nach § 630a Abs. 2 BGB für die Behandlung?",
    "options": {
      "A": "Der Standard des teuersten Hauses in der Region",
      "B": "Der Standard der neuesten Forschung, auch wenn sie noch nicht veröffentlicht ist",
      "C": "Der Standard, den der einzelne Patient nach eigener Meinung wünscht",
      "D": "Die allgemein anerkannten fachlichen Standards zum Zeitpunkt der Behandlung"
    },
    "answer": "D",
    "explanation": "Soweit nichts anderes vereinbart ist, muss die Behandlung nach den zum Behandlungszeitpunkt bestehenden, allgemein anerkannten fachlichen Standards erfolgen. Abweichungen sind nur in begründeten Fällen und nach Absprache zulässig.",
    "id": 878
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient wünscht eine Leistung, die die gesetzliche Krankenkasse nicht bezahlt. Welche Pflicht hat der Arzt nach § 630c Abs. 3 BGB?",
    "options": {
      "A": "Die Kosten verschweigen, wenn sie unter 500 Euro liegen",
      "B": "Die Krankenkasse bitten, die Kosten vorab zu übernehmen",
      "C": "Die Kosten erst nach der Behandlung nennen, damit der Patient nicht ablehnt und nicht klagt",
      "D": "Den Patienten vor der Behandlung in Textform über die voraussichtlichen Kosten informieren"
    },
    "answer": "D",
    "explanation": "Wenn der Behandelnde weiß, dass die Kosten nicht übernommen werden, muss er den Patienten vorher in Textform informieren. Das gilt für individuelle Gesundheitsleistungen und schützt vor Überraschungen.",
    "id": 879
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Dem Arzt unterläuft bei der Medikamentengabe ein Fehler. Der Patient fragt später gezielt danach. Was verlangt § 630c Abs. 2 BGB?",
    "options": {
      "A": "Er darf die Auskunft verweigern, weil er sich nicht selbst belasten muss",
      "B": "Er muss ihn auf Nachfrage oder zur Gefahrenabwehr offenbaren",
      "C": "Er muss seine Haftpflichtversicherung informieren, dem Patienten jedoch nichts sagen",
      "D": "Er muss den Patienten informieren, wenn ein Gutachter es verlangt"
    },
    "answer": "B",
    "explanation": "Der Arzt ist verpflichtet, auf Nachfrage und zur Abwendung von Gefahren einen Behandlungsfehler zu offenbaren. Seine Auskunft darf in Straf- und Bußgeldverfahren nur mit seiner Zustimmung verwertet werden.",
    "id": 880
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient hat der Operation zugestimmt, möchte sie am Morgen aber nicht mehr. Wie ist die Rechtslage?",
    "options": {
      "A": "Nach Unterschrift des Aufklärungsbogens ist der Widerruf ausgeschlossen",
      "B": "Der Widerruf wird erst mit Zustimmung des Chefarztes wirksam",
      "C": "Ein Widerruf ist schriftlich und mit einer Frist von 24 Stunden vor dem Eingriff wirksam möglich",
      "D": "Die Einwilligung kann nach § 630d Abs. 3 BGB jederzeit und formlos widerrufen werden"
    },
    "answer": "D",
    "explanation": "Die Einwilligung kann bis zum Beginn des Eingriffs jederzeit ohne Form und ohne Begründung widerrufen werden. Der unterschriebene Bogen ist ein Beweismittel, aber keine Bindung.",
    "id": 881
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein bewusstloser Patient wird ohne Angehörige eingeliefert, eine sofortige Operation ist lebensnotwendig. Auf welcher Grundlage darf der Arzt handeln?",
    "options": {
      "A": "Auf einer Generalvollmacht der Klinikleitung für Notfälle des gesamten Hauses",
      "B": "Auf der Genehmigung durch das Betreuungsgericht, die zuvor eingeholt werden muss",
      "C": "Auf der mutmaßlichen Einwilligung nach § 630d Abs. 1 Satz 4 BGB",
      "D": "Auf der Schweigepflichtentbindung der Krankenkasse"
    },
    "answer": "C",
    "explanation": "Ist der Patient nicht einwilligungsfähig und die Maßnahme unaufschiebbar, ersetzt der mutmaßliche Wille die Einwilligung. Der Arzt orientiert sich an früheren Äußerungen und am wohlverstandenen Interesse des Patienten.",
    "id": 882
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Inhalte muss die Aufklärung nach § 630e Abs. 1 BGB umfassen?",
    "options": {
      "A": "Art, Umfang, Durchführung, Folgen, Risiken, Notwendigkeit, Dringlichkeit, Eignung, Erfolgsaussichten und Alternativen",
      "B": "Die Vorteile des Eingriffs, damit der Patient sich nicht unnötig ängstigt",
      "C": "Die Risiken, die häufiger als bei einem von hundert Eingriffen auftreten und tödlich verlaufen können",
      "D": "Die Kosten, die Dauer des Klinikaufenthalts und den voraussichtlichen Entlassungstermin"
    },
    "answer": "A",
    "explanation": "Die Aufklärung muss dem Patienten alle für die Einwilligung wesentlichen Umstände vermitteln, einschließlich Alternativen mit unterschiedlichen Chancen und Risiken. Auch seltene, aber gravierende Risiken gehören dazu.",
    "id": 883
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Eine große Bauchoperation ist für den kommenden Tag geplant. Wann sollte die Aufklärung stattfinden?",
    "options": {
      "A": "Eine Aufklärung ist bei Volljährigen entbehrlich, wenn ein Angehöriger zustimmt",
      "B": "Unmittelbar vor der Narkoseeinleitung, damit er die Informationen noch frisch im Kopf hat",
      "C": "Rechtzeitig, damit der Patient die Entscheidung wohlüberlegt treffen kann",
      "D": "Erst nach der Operation, wenn Komplikationen aufgetreten sind"
    },
    "answer": "C",
    "explanation": "§ 630e Abs. 2 BGB verlangt, dass die Aufklärung so rechtzeitig erfolgt, dass die Entscheidung überlegt getroffen werden kann. Bei größeren Eingriffen bedeutet das mindestens einen Tag Bedenkzeit, wenn es nicht dringlich ist.",
    "id": 884
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wer darf die Aufklärung nach § 630e BGB durchführen?",
    "options": {
      "A": "Eine Pflegehilfskraft ohne medizinische Ausbildung, die ein Merkblatt vorliest",
      "B": "Ein Mitpatient im Zimmer, der den Eingriff bereits kennt",
      "C": "Die Verwaltung der Klinik per Rundschreiben",
      "D": "Der Behandelnde selbst oder eine Person mit der erforderlichen Ausbildung"
    },
    "answer": "D",
    "explanation": "Die Aufklärung muss mündlich erfolgen, durch den Behandelnden oder jemanden mit entsprechender Ausbildung. Ergänzend können Unterlagen in Textform genutzt werden, die der Patient abschriftlich erhält.",
    "id": 885
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient spricht kaum Deutsch und unterschreibt einen deutschen Aufklärungsbogen. Was bedeutet das für die Aufklärung?",
    "options": {
      "A": "Sie ist unwirksam, wenn der Patient sie nicht versteht; ein Dolmetscher ist nötig",
      "B": "Sie ist bei Privatpatienten notwendig, bei Kassenpatienten entbehrlich",
      "C": "Sie ist wirksam, weil die Unterschrift den Inhalt des Bogens bestätigt und das genügt",
      "D": "Sie ist wirksam, wenn ein Angehöriger die Unterschrift an seiner Stelle leistet"
    },
    "answer": "A",
    "explanation": "Die Aufklärung muss für den Patienten verständlich sein, sonst fehlt eine wirksame Einwilligung. Sprachmittlung ist Teil der ärztlichen Sorgfalt. Eine Unterschrift ersetzt das Gespräch nicht.",
    "id": 886
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient sagt: Ich will die Risiken nicht hören, ich vertraue Ihnen. Wie ist die Rechtslage?",
    "options": {
      "A": "Ein Verzicht ist rechtlich unwirksam, die Aufklärung muss gegen den Willen erfolgen",
      "B": "Er kann nach § 630e Abs. 3 BGB ausdrücklich auf die Aufklärung verzichten",
      "C": "Ein Verzicht gilt für Operationen, nicht aber für Medikamente",
      "D": "Der Verzicht ist wirksam, wenn der Arzt ihn stillschweigend annimmt"
    },
    "answer": "B",
    "explanation": "Der Patient darf auf die Aufklärung verzichten, wenn er es klar erklärt. Der Arzt muss den Verzicht beachten und im Zweifel die Äußerung dokumentieren, damit er sie später beweisen kann.",
    "id": 887
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein 15-jähriger Patient soll eine Weisheitszahnoperation erhalten. Wer klärt auf und wer willigt ein?",
    "options": {
      "A": "Der Jugendliche entscheidet selbst, weil er mit 14 Jahren als einwilligungsfähig im Sinne des Gesetzes gilt",
      "B": "Der Jugendliche wird altersgerecht aufgeklärt, in der Regel willigen die Sorgeberechtigten ein",
      "C": "Der Hausarzt der Familie entscheidet nach eigenem Ermessen",
      "D": "Die Eltern entscheiden, der Jugendliche wird nicht einbezogen"
    },
    "answer": "B",
    "explanation": "Nach § 630e Abs. 5 BGB sind auch Minderjährige altersgerecht einzubeziehen, soweit sie es verstehen. Die Einwilligung gibt in der Regel der Sorgeberechtigte, bei einwilligungsfähigen Jugendlichen ist ihr Wille zu beachten.",
    "id": 888
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wann muss ein Arzt nach § 630f BGB dokumentieren?",
    "options": {
      "A": "Bei Komplikationen oder Zwischenfällen während der Behandlung",
      "B": "Auf Nachfrage, wenn der Patient danach fragt",
      "C": "Im unmittelbaren zeitlichen Zusammenhang mit der Behandlung",
      "D": "Am Ende des Quartals, wenn die Abrechnung an die Kassenärztliche Vereinigung erstellt wird"
    },
    "answer": "C",
    "explanation": "Die Patientenakte ist zeitnah zu führen. Berichtigungen sind nur zulässig, wenn der ursprüngliche Inhalt erkennbar bleibt und der Zeitpunkt vermerkt wird. Nachträgliches Überschreiben kann den Beweiswert zerstören.",
    "id": 889
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wie lange sind Patientenunterlagen nach § 630f Abs. 3 BGB mindestens aufzubewahren, soweit keine andere Frist gilt?",
    "options": {
      "A": "Zehn Jahre nach Abschluss der Behandlung",
      "B": "Dreißig Jahre ab der Geburt des Patienten",
      "C": "Fünf Jahre ab dem Tod des Patienten, wenn dieser bekannt wird",
      "D": "Zwei Jahre nach Abschluss der Behandlung des Patienten"
    },
    "answer": "A",
    "explanation": "Die allgemeine Aufbewahrungsfrist beträgt zehn Jahre nach der Behandlung. Spezialgesetze, etwa für Strahlentherapie, verlangen längere Fristen.",
    "id": 890
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient verlangt Einsicht in seine vollständige Patientenakte. Welche Rechtslage gilt nach § 630g BGB?",
    "options": {
      "A": "Einsicht wird erst auf Grund eines richterlichen Beschlusses gewährt, den der Patient beantragen muss",
      "B": "Einsicht gibt es für Privatpatienten, Kassenpatienten erhalten sie nicht",
      "C": "Der Arzt darf die Einsicht ohne Angabe von Gründen ablehnen",
      "D": "Einsicht ist unverzüglich zu gewähren; Abschriften sind gegen Kostenerstattung möglich"
    },
    "answer": "D",
    "explanation": "Der Patient hat grundsätzlich ein Recht auf Einsicht. Eine Ablehnung ist nur aus erheblichen therapeutischen Gründen oder wegen Rechten Dritter möglich und muss begründet werden. Elektronische Abschriften sind zu überlassen.",
    "id": 891
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Die Tochter eines verstorbenen Patienten verlangt Einsicht in die Akte, um Schadensersatz geltend zu machen. Wie ist die Lage?",
    "options": {
      "A": "Entfernte Verwandte haben unbeschränkt Zugang zur gesamten Akte des Verstorbenen",
      "B": "Erben dürfen für vermögensrechtliche Interessen einsehen, wenn kein entgegenstehender Wille besteht",
      "C": "Die Polizei darf Einsicht nehmen, die Tochter nicht",
      "D": "Die Akte ist nach dem Tod des Patienten gesperrt"
    },
    "answer": "B",
    "explanation": "§ 630g Abs. 3 BGB gibt den Erben Einsicht für vermögensrechtliche Interessen und nächsten Angehörigen für immaterielle Interessen. Der ausdrückliche oder mutmaßliche Wille des Verstorbenen kann entgegenstehen.",
    "id": 892
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient behauptet, nicht über ein Risiko aufgeklärt worden zu sein. Wer trägt nach § 630h Abs. 2 BGB die Beweislast?",
    "options": {
      "A": "Die Beweislast liegt bei der Krankenkasse des Patienten",
      "B": "Der Patient muss beweisen, dass er nicht aufgeklärt wurde, und den Schaden belegen",
      "C": "Das Gericht darf auf einen Beweis verzichten",
      "D": "Der Behandelnde muss die ordnungsgemäße Aufklärung und Einwilligung beweisen"
    },
    "answer": "D",
    "explanation": "Die Beweislast für Aufklärung und Einwilligung liegt beim Arzt. Deshalb sind Dokumentation und Gesprächsnotizen so bedeutsam. Der unterschriebene Bogen allein reicht oft nicht aus, ist aber ein Indiz.",
    "id": 893
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Folge hat ein grober Behandlungsfehler nach § 630h Abs. 5 BGB für den Prozess?",
    "options": {
      "A": "Die Klage ist abzuweisen, wenn der Patient Vorerkrankungen hatte",
      "B": "Der Patient muss zusätzlich beweisen, dass der Arzt den Fehler vorsätzlich und wider besseres Wissen begangen hat",
      "C": "Es wird vermutet, dass der Fehler ursächlich war, wenn er dazu grundsätzlich geeignet ist",
      "D": "Der Arzt haftet, wenn die Behandlung länger als ein Jahr dauerte"
    },
    "answer": "C",
    "explanation": "Bei grobem Behandlungsfehler kehrt sich die Beweislast für die Ursächlichkeit um. Das heißt: Der Behandelnde muss beweisen, dass der Schaden auch ohne den Fehler eingetreten wäre.",
    "id": 894
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Eine wesentliche Maßnahme ist in der Patientenakte nicht vermerkt. Welche Wirkung hat das im Prozess nach § 630h Abs. 3 BGB?",
    "options": {
      "A": "Die Akte wird als Beweismittel ausgeschlossen",
      "B": "Es wird vermutet, dass die nicht dokumentierte Maßnahme nicht getroffen wurde",
      "C": "Der Patient haftet für den Fehler",
      "D": "Es wird vermutet, dass sie ordnungsgemäß erfolgte und lediglich nicht aufgeschrieben wurde"
    },
    "answer": "B",
    "explanation": "Die Dokumentationspflicht hat Beweiswirkung. Fehlt eine dokumentationspflichtige Maßnahme, wird vermutet, dass sie unterblieben ist. Der Arzt kann das nur durch andere Beweise widerlegen.",
    "id": 895
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient entdeckt im Januar 2026 einen Behandlungsfehler aus dem Jahr 2024. Wann verjähren seine Schadensersatzansprüche nach der regelmäßigen Verjährung?",
    "options": {
      "A": "Drei Jahre ab dem Ende des Jahres, in dem er Kenntnis erlangte, also Ende 2029",
      "B": "Drei Jahre ab dem Behandlungstag, also Ende 2027, auch ohne Kenntnis des Fehlers",
      "C": "Zehn Jahre ab dem Behandlungstag, also 2034",
      "D": "Ein Jahr ab Kenntnis, also Anfang 2027"
    },
    "answer": "A",
    "explanation": "Die Regelverjährung beträgt drei Jahre und beginnt am Schluss des Jahres, in dem der Anspruch entstanden ist und der Gläubiger Kenntnis erlangt hat. Bei Körperschäden gibt es eine längere Höchstfrist.",
    "id": 896
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Voraussetzung muss eine Patientenverfügung nach § 1827 BGB erfüllen?",
    "options": {
      "A": "Sie muss notariell beurkundet sein, damit sie wirksam ist und im Krankenhaus beachtet wird",
      "B": "Sie muss vom Hausarzt gegengezeichnet werden",
      "C": "Sie ist gültig, wenn die Krankheit unheilbar ist",
      "D": "Sie wird von einem einwilligungsfähigen Volljährigen schriftlich verfasst"
    },
    "answer": "D",
    "explanation": "Eine Patientenverfügung setzt Volljährigkeit, Einwilligungsfähigkeit und Schriftform voraus. Notar oder Arztunterschrift sind nicht erforderlich. Sie bindet, wenn sie auf die aktuelle Lebens- und Behandlungssituation zutrifft; eine Begrenzung auf bestimmte Krankheitsphasen gibt es nicht.",
    "id": 897
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient im Wachkoma hat eine Patientenverfügung, die Beatmung ablehnt. Wie geht der Arzt vor?",
    "options": {
      "A": "Er ignoriert die Verfügung, weil sie älter als ein Jahr ist und neu bestätigt werden müsste",
      "B": "Er prüft die Indikation und bespricht mit dem Betreuer, ob die Verfügung zutrifft",
      "C": "Er holt vorab die Zustimmung des Staatsanwalts und des Gerichts ein",
      "D": "Er beendet die Beatmung ohne weitere Prüfung der Indikation und Rückfrage"
    },
    "answer": "B",
    "explanation": "Nach § 1828 BGB wird die Indikation geprüft und dann im Gespräch mit dem Vertreter festgestellt, ob die Verfügung zutrifft. Besteht Einvernehmen, ist die Einwilligung oder Ablehnung bindend. Gericht oder Staatsanwalt sind meist nicht nötig.",
    "id": 898
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Die Ehefrau eines nach Schlaganfall nicht ansprechbaren Patienten möchte für ihn entscheiden, es gibt keine Vollmacht. Was gilt nach § 1358 BGB?",
    "options": {
      "A": "Ehegatten dürfen keine Entscheidungen treffen, es muss ein Betreuer bestellt werden",
      "B": "Die Vertretung gilt auch dann, wenn die Ehegatten getrennt leben",
      "C": "Ehegatten dürfen sich in der Gesundheitssorge längstens sechs Monate vertreten",
      "D": "Das Notvertretungsrecht gilt für zwölf Monate ohne Bescheinigung"
    },
    "answer": "C",
    "explanation": "Seit 2023 gibt es ein befristetes Notvertretungsrecht für Ehegatten bei akuter Einwilligungsunfähigkeit, längstens sechs Monate. Es gilt nicht bei Trennung, bei vorhandener Vollmacht oder bekanntem entgegenstehendem Willen. Der Arzt bescheinigt den Vertretungsfall.",
    "id": 899
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Für einen Patienten, der nicht einwilligen kann, ist ein Betreuer bestellt. Der Betreuer lehnt eine lebensrettende Operation ab, der Arzt hält sie für indiziert. Was verlangt § 1829 BGB?",
    "options": {
      "A": "Die Ablehnung ist verbindlich, ein Gericht darf nicht beteiligt werden",
      "B": "Die Krankenkasse entscheidet über die Operation",
      "C": "Die Entscheidung bedarf der Genehmigung des Betreuungsgerichts",
      "D": "Der Arzt darf ohne weitere Schritte gegen den Willen des Betreuers operieren"
    },
    "answer": "C",
    "explanation": "Bei Dissens zwischen Arzt und Betreuer über eine Maßnahme mit Lebensgefahr muss das Betreuungsgericht eingeschaltet werden. Ist ein Aufschub gefährlich, darf der Arzt nach Notstandsregeln handeln.",
    "id": 900
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein verwirrter Patient wird mit Bettgittern gesichert, die er nicht selbst öffnen kann. Welche Aussage trifft zu?",
    "options": {
      "A": "Bettgitter sind keine freiheitsentziehende Maßnahme und brauchen keine besondere Rechtfertigung im Pflegealltag",
      "B": "Es ist eine freiheitsentziehende Maßnahme, die ohne Einwilligung gerichtlich genehmigt werden muss",
      "C": "Die Pflegedienstleitung kann die Maßnahme selbst anordnen",
      "D": "Sie ist erlaubt, wenn die Angehörigen unterschreiben"
    },
    "answer": "B",
    "explanation": "Maßnahmen, die einem nicht einwilligungsfähigen Menschen die Fortbewegung über längere Zeit nehmen, bedürfen der Einwilligung des Betreuers und der gerichtlichen Genehmigung. Im Notfall wird sie unverzüglich nachgeholt.",
    "id": 901
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Arzt operiert einen einwilligungsfähigen Patienten gegen dessen ausdrücklichen Willen, der Eingriff gelingt medizinisch gut. Wie wird das strafrechtlich bewertet?",
    "options": {
      "A": "Als Körperverletzung nach § 223 StGB, da die Einwilligung fehlt",
      "B": "Als Beleidigung nach § 185 StGB",
      "C": "Als Unterschlagung nach § 246 StGB",
      "D": "Als straflos, weil der medizinische Erfolg den Willen des Patienten ersetzt"
    },
    "answer": "A",
    "explanation": "Jeder ärztliche Eingriff erfüllt den Tatbestand der Körperverletzung und ist nur durch wirksame Einwilligung gerechtfertigt. Ein medizinischer Erfolg ersetzt sie nicht.",
    "id": 902
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Arzt kommt zufällig an einem Verkehrsunfall vorbei und fährt weiter, obwohl er hätte helfen können. Welcher Tatbestand kommt in Betracht?",
    "options": {
      "A": "Verletzung von Privatgeheimnissen nach § 203 StGB",
      "B": "Unterlassene Hilfeleistung nach § 323c StGB",
      "C": "Fahrlässige Körperverletzung nach § 229 StGB gegenüber dem Unfallopfer",
      "D": "Falsche Verdächtigung nach § 164 StGB"
    },
    "answer": "B",
    "explanation": "Bei Unglücksfällen ist jedermann zur erforderlichen und zumutbaren Hilfe verpflichtet. Ärzte haben wegen ihrer Fähigkeiten höhere Erwartungen zu erfüllen. Unterlassen kann nach § 323c StGB bestraft werden.",
    "id": 903
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Arzt stellt einem gesunden Bekannten gegen Bezahlung eine Arbeitsunfähigkeitsbescheinigung aus. Welche Strafvorschrift erfasst gerade das Ausstellen des unrichtigen Zeugnisses selbst?",
    "options": {
      "A": "§ 303 StGB, Sachbeschädigung an einem amtlichen Formular",
      "B": "§ 278 StGB, Ausstellen unrichtiger Gesundheitszeugnisse",
      "C": "§ 267 StGB, Urkundenfälschung durch Herstellen einer unechten Urkunde",
      "D": "§ 246 StGB, Unterschlagung von Praxisformularen"
    },
    "answer": "B",
    "explanation": "Wer als Arzt wider besseres Wissen ein unrichtiges Zeugnis über den Gesundheitszustand ausstellt, macht sich nach § 278 StGB strafbar. Daneben drohen berufs- und approbationsrechtliche Folgen.",
    "id": 904
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Besonderheit hat ein Arzt, der einen Patienten in Behandlung genommen hat, strafrechtlich?",
    "options": {
      "A": "Er haftet strafrechtlich, wenn der Patient privat versichert ist",
      "B": "Er ist von einer Strafbarkeit wegen Unterlassens befreit",
      "C": "Er haftet strafrechtlich bei Vorsatz, bei fahrlässigem Verhalten bleibt er auch gegenüber Patienten straflos",
      "D": "Er hat eine Garantenstellung, sodass Unterlassen dem Tun gleichstehen kann (§ 13 StGB)"
    },
    "answer": "D",
    "explanation": "Mit Übernahme der Behandlung entsteht die Pflicht, Gefahren vom Patienten abzuwenden. Wer das unterlässt und dadurch einen Schaden verursacht, kann wie bei aktivem Tun bestraft werden.",
    "id": 905
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wer ist zur Durchführung der Leichenschau verpflichtet?",
    "options": {
      "A": "Der Bestatter, der den Totenschein nach Besichtigung ausstellt",
      "B": "Ein zugezogener Arzt nach dem jeweiligen Landesrecht, auch im Krankenhaus",
      "C": "Die Polizei bei einem Todesfall zu Hause, ohne ärztliche Beteiligung",
      "D": "Der Hausarzt des Verstorbenen, der ihn zuletzt behandelt hat und die Vorgeschichte kennt"
    },
    "answer": "B",
    "explanation": "Die Leichenschau ist landesrechtlich geregelt und eine ärztliche Pflicht. Der Arzt untersucht den entkleideten Leichnam sorgfältig und stellt die Todesbescheinigung aus. Der Bestatter darf das nicht.",
    "id": 906
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Befunde gelten als sichere Todeszeichen?",
    "options": {
      "A": "Atemstillstand, Pulslosigkeit, weite lichtstarre Pupillen und fehlende Reflexe bei sinkender Körpertemperatur",
      "B": "Kalte Haut, Blässe und Bewusstlosigkeit",
      "C": "Fehlende Reflexe und niedriger Blutdruck",
      "D": "Totenflecken, Totenstarre, Fäulnis und mit dem Leben nicht vereinbare Verletzungen"
    },
    "answer": "D",
    "explanation": "Die sicheren Zeichen sind die Totenflecken, die Totenstarre, Fäulnis und nicht mit dem Leben vereinbare Verletzungen. Atem- und Kreislaufstillstand sind nur unsichere Zeichen, da sie bei Unterkühlung reversibel sein können.",
    "id": 907
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein 82-jähriger Mann wird tot im Bad gefunden, er hatte eine Schädelplatzwunde und ist vermutlich gestürzt. Welche Todesart ist anzukreuzen und was folgt?",
    "options": {
      "A": "Natürlicher Tod, weil der Mann in hohem Alter in seiner eigenen Wohnung verstorben ist",
      "B": "Nicht natürlicher oder ungeklärter Tod; die Polizei muss benachrichtigt werden",
      "C": "Natürlicher Tod, mit nachträglicher Meldung an die Krankenkasse",
      "D": "Nicht natürlicher Tod, aber ohne Benachrichtigung der Behörden"
    },
    "answer": "B",
    "explanation": "Ein Sturz mit äußerer Gewalteinwirkung gehört zum nicht natürlichen Tod oder bleibt zumindest ungeklärt. Dann ist die Polizei zu informieren, ein Totenschein ohne Klärung wäre rechtswidrig.",
    "id": 908
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wer stellt nach dem Transplantationsgesetz den Hirntod fest?",
    "options": {
      "A": "Der Transplantationschirurg gemeinsam mit seinen Assistenten im Operationssaal vor der Entnahme",
      "B": "Die Pflegedienstleitung gemeinsam mit dem Oberarzt der Station",
      "C": "Ein einzelner Arzt mit schriftlicher Zustimmung der Angehörigen",
      "D": "Zwei qualifizierte Ärzte unabhängig voneinander, die nicht an Entnahme oder Übertragung beteiligt sind"
    },
    "answer": "D",
    "explanation": "Nach § 5 TPG und der Richtlinie der Bundesärztekammer müssen zwei erfahrene Ärzte unabhängig voneinander den irreversiblen Hirnfunktionsausfall feststellen. Sie dürfen weder an der Entnahme noch an der Übertragung beteiligt sein.",
    "id": 909
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welches Modell der Organspende gilt in Deutschland?",
    "options": {
      "A": "Die Widerspruchslösung: wer zu Lebzeiten nicht widersprochen hat, gilt nach dem Hirntod als Spender",
      "B": "Die Zustimmungspflicht der Krankenkasse vor einer Organentnahme",
      "C": "Die Entscheidungslösung; ohne Erklärung entscheiden die Angehörigen nach dem mutmaßlichen Willen",
      "D": "Die Pflichtspende für Verstorbene nach festgestelltem Hirntod"
    },
    "answer": "C",
    "explanation": "Die Entscheidungslösung sieht regelmäßige Information und freiwillige Erklärung vor. Eine Widerspruchslösung wurde 2020 vom Bundestag abgelehnt. Fehlt eine Erklärung, entscheiden die Angehörigen im Sinne des Verstorbenen.",
    "id": 910
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wer darf nach § 8 TPG zu Lebzeiten ein Organ spenden?",
    "options": {
      "A": "Beliebige Personen, wenn der Empfänger zustimmt",
      "B": "Nahestehende Personen wie nahe Verwandte, Ehegatten oder Verlobte, nach Prüfung durch eine Kommission",
      "C": "Verwandte im dritten Grad und deren Bekannte",
      "D": "Personen nach Zahlung eines Entgelts, wenn der Empfänger zustimmt und die Klinik einverstanden ist"
    },
    "answer": "B",
    "explanation": "Die Lebendspende ist auf Personen beschränkt, die dem Empfänger nahestehen. Eine Kommission prüft die Freiwilligkeit und schließt Organhandel aus. Der Handel mit Organen ist verboten.",
    "id": 911
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wie lange ist ein Betäubungsmittelrezept nach der BtMVV gültig?",
    "options": {
      "A": "Drei Monate nach dem Ausstellungsdatum der Verschreibung",
      "B": "Vierundzwanzig Stunden nach der Ausstellung durch den Arzt",
      "C": "Ein Jahr nach der ersten Verordnung des Mittels",
      "D": "Acht Tage nach dem Ausstellungsdatum"
    },
    "answer": "D",
    "explanation": "BtM-Rezepte sind dreiteilig und nach der Ausstellung acht Tage gültig. Ein Teil bleibt beim Arzt, zwei gehen an die Apotheke. Eine längere Gültigkeit wie bei normalen Rezepten gibt es nicht.",
    "id": 912
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "In der Nacht benötigt ein Tumorpatient dringend ein Opioid, das BtM-Rezeptblock ist nicht verfügbar. Was erlaubt die BtMVV?",
    "options": {
      "A": "Eine Verordnung auf einem Privatrezept ohne weitere Pflichten für den Arzt",
      "B": "Keine Verordnung, bis der BtM-Rezeptblock am nächsten Werktag wieder zur Verfügung steht und nachbestellt ist",
      "C": "Notfall-Verschreibung auf einem normalen Rezept; das BtM-Rezept wird unverzüglich nachgereicht",
      "D": "Eine mündliche Verordnung an die Apotheke ohne Dokumentation durch den Arzt"
    },
    "answer": "C",
    "explanation": "In dringenden Fällen darf der Arzt auf einem normalen Rezept verordnen, kennzeichnet es als Notfall-Verschreibung und liefert das reguläre BtM-Rezept unverzüglich nach.",
    "id": 913
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Fortbildungspflicht gilt für Vertragsärzte nach § 95d SGB V?",
    "options": {
      "A": "250 Fortbildungspunkte innerhalb von fünf Jahren",
      "B": "50 Fortbildungspunkte in einem Jahr",
      "C": "Keine Pflicht, die Fortbildung ist freiwillig",
      "D": "1000 Fortbildungspunkte in zehn Jahren"
    },
    "answer": "A",
    "explanation": "Vertragsärzte müssen alle fünf Jahre 250 Punkte nachweisen, sonst droht eine Kürzung des Honorars um zehn Prozent, später um 25 Prozent. Die Berufsordnung verpflichtet alle Ärzte zur Fortbildung.",
    "id": 914
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wann kann die Approbation nach der Bundesärzteordnung widerrufen werden?",
    "options": {
      "A": "Wenn sich der Arzt nachträglich als unwürdig oder unzuverlässig erweist",
      "B": "Wenn er an einer Fortbildung nicht teilnimmt",
      "C": "Wenn er die Praxis in ein anderes Bundesland verlegt und dort neu zugelassen wird",
      "D": "Wenn er das 65. Lebensjahr erreicht"
    },
    "answer": "A",
    "explanation": "Die Approbation setzt Zuverlässigkeit und Würdigkeit voraus. Fallen diese Voraussetzungen später weg, etwa bei schweren Straftaten, kann sie widerrufen werden. Das Ruhen kommt bei laufenden Verfahren in Betracht.",
    "id": 915
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wodurch unterscheidet sich die Berufserlaubnis nach § 10 BÄO von der Approbation?",
    "options": {
      "A": "Sie ist befristet und widerruflich, die Approbation ist unbefristet",
      "B": "Sie wird Ärzten aus der Europäischen Union erteilt",
      "C": "Sie berechtigt zur Weiterbildung ohne Einschränkungen",
      "D": "Sie ist unbefristet und gilt in ganz Deutschland für Tätigkeiten in Praxen und Kliniken"
    },
    "answer": "A",
    "explanation": "Die Berufserlaubnis ist eine zeitlich begrenzte Erlaubnis zur ärztlichen Tätigkeit, oft an eine bestimmte Einrichtung gebunden. Die Approbation dagegen ist die dauerhafte Zulassung zum Arztberuf.",
    "id": 916
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welcher Steigerungsfaktor gilt nach der GOÄ als Schwellenwert für persönliche ärztliche Leistungen?",
    "options": {
      "A": "Der 1,15-fache Satz, darüber liegende Faktoren sind ausgeschlossen",
      "B": "Der 2,3-fache Satz, höhere Faktoren müssen schriftlich begründet werden",
      "C": "Der 5,0-fache Satz ohne Begründung",
      "D": "Der 1,0-fache Satz, höhere Faktoren sind verboten"
    },
    "answer": "B",
    "explanation": "Für persönliche ärztliche Leistungen liegt der Schwellenwert bei 2,3, technische Leistungen bei 1,8, Laborleistungen bei 1,15. Höhere Sätze sind in der Rechnung zu begründen, der Höchstsatz beträgt 3,5.",
    "id": 917
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Arzt möchte mit einem Privatpatienten ein höheres Honorar als nach der GOÄ vereinbaren. Welche Voraussetzung gilt?",
    "options": {
      "A": "Die Ärztekammer legt die Vereinbarung nachträglich fest",
      "B": "Die Vereinbarung nach § 2 GOÄ muss vor der Leistung schriftlich getroffen werden",
      "C": "Eine Vereinbarung ist erst nach der Rechnungsstellung möglich",
      "D": "Eine mündliche Absprache am Behandlungstag genügt, wenn der Patient zustimmt und Zeugen anwesend sind"
    },
    "answer": "B",
    "explanation": "Eine Honorarvereinbarung muss vor der Leistung in einem eigenen Schriftstück getroffen werden und die Ziffer, den Steigerungssatz und den Betrag enthalten. Nachträgliche Vereinbarungen sind unwirksam.",
    "id": 918
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Kinderarzt sieht bei einem Kleinkind Verletzungen, die auf Misshandlung hindeuten. Was erlaubt das Gesetz zur Kooperation und Information im Kinderschutz (KKG)?",
    "options": {
      "A": "Er soll mit den Eltern sprechen, sich beraten lassen und notfalls das Jugendamt informieren",
      "B": "Er muss schweigen, weil die Schweigepflicht auch bei Gefahr für das Kind gilt",
      "C": "Er muss eine Strafanzeige bei der Polizei erstatten",
      "D": "Er darf die Eltern, nicht aber das Jugendamt informieren"
    },
    "answer": "A",
    "explanation": "§ 4 KKG gibt Ärzten eine Befugnis zur Weitergabe von Informationen, wenn eine Kindeswohlgefährdung vorliegt und andere Hilfen nicht ausreichen. Zunächst erfolgt das Gespräch und Beratung durch eine erfahrene Fachkraft.",
    "id": 919
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Bei einem Maurer besteht der begründete Verdacht auf eine durch Asbest verursachte Lungenerkrankung. Welche Pflicht hat der Arzt nach § 202 SGB VII?",
    "options": {
      "A": "Er muss die Krankenkasse und den Arbeitgeber informieren",
      "B": "Er darf die Anzeige erst nach schriftlicher Weisung des Arbeitgebers und mit dessen Zustimmung erstatten",
      "C": "Er muss den Verdacht dem Unfallversicherungsträger oder der zuständigen Stelle anzeigen",
      "D": "Er muss warten, bis der Patient die Diagnose bestätigt hat"
    },
    "answer": "C",
    "explanation": "Ärzte sind verpflichtet, einen begründeten Verdacht auf eine Berufskrankheit anzuzeigen. Die Anzeige soll den Versicherungsschutz sichern und Prävention ermöglichen.",
    "id": 920
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Zu welcher Datenkategorie zählen Gesundheitsdaten nach Artikel 9 der Datenschutz-Grundverordnung?",
    "options": {
      "A": "Zu den frei verfügbaren Daten ohne besonderen Schutzbedarf, sobald sie digital gespeichert werden",
      "B": "Zu den Daten, die Behörden betreffen",
      "C": "Zu den besonderen Kategorien personenbezogener Daten mit erhöhtem Schutz",
      "D": "Zu den Daten, die ein Arzt veröffentlichen darf"
    },
    "answer": "C",
    "explanation": "Gesundheitsdaten sind besonders sensibel, ihre Verarbeitung ist grundsätzlich untersagt und nur bei Rechtsgrundlage oder Einwilligung zulässig. Auch die Behandlung selbst ist eine zulässige Verarbeitung.",
    "id": 921
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Arzt plant eine klinische Studie mit Patienten. Welche Voraussetzung gilt nach der Berufsordnung?",
    "options": {
      "A": "Die Ethikkommission wird erst nach dem Ende der Studie befragt",
      "B": "Es genügt die Zustimmung des Sponsors, eine Ethikkommission ist freiwillig",
      "C": "Er muss sich vor Beginn von einer Ethikkommission beraten lassen und die Probanden aufklären",
      "D": "Eine Aufklärung der Teilnehmer ist bei klinischen Studien nicht erforderlich"
    },
    "answer": "C",
    "explanation": "Forschung am Menschen setzt die Beratung durch die Ethikkommission voraus, die informierte Einwilligung der Teilnehmer und für Arzneimittelstudien eine Probandenversicherung. Das Wohl des Probanden geht dem wissenschaftlichen Interesse vor.",
    "id": 922
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient verlangt von seinem Arzt ein tödliches Medikament. Welche Aussage zur Rechtslage in Deutschland trifft zu?",
    "options": {
      "A": "Tötung auf Verlangen ist erlaubt, wenn der Patient dies schriftlich bestätigt hat",
      "B": "§ 217 StGB wurde 2020 verschärft und gilt weiterhin für Ärzte",
      "C": "Die ärztliche Sterbehilfe ist ausdrücklich im Strafgesetzbuch erlaubt und umfassend geregelt worden",
      "D": "Tötung auf Verlangen bleibt strafbar (§ 216 StGB); § 217 StGB wurde 2020 für nichtig erklärt"
    },
    "answer": "D",
    "explanation": "Die aktive Tötung bleibt strafbar. Das Verbot der geschäftsmäßigen Suizidhilfe nach § 217 StGB wurde 2020 aufgehoben, die konkrete Regelung der Suizidassistenz ist offen. Ärzte unterliegen zudem berufsrechtlichen Vorgaben.",
    "id": 923
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Sterbender erhält eine Morphindosis zur Linderung schwerster Schmerzen, wodurch sich sein Leben möglicherweise verkürzt. Wie ist das rechtlich zu bewerten?",
    "options": {
      "A": "Als strafbare Tötung auf Verlangen, da das Leben des Patienten bewusst und gezielt verkürzt wird",
      "B": "Als indirekte Sterbehilfe zulässig, wenn die Linderung Ziel ist und der Patient einwilligt",
      "C": "Als verbotene Behandlung ohne Rechtfertigung durch den Patientenwillen",
      "D": "Als erlaubte Maßnahme, die ein Richter genehmigen muss"
    },
    "answer": "B",
    "explanation": "Schmerzlindernde Behandlung mit lebensverkürzender Nebenwirkung ist zulässig, wenn sie dem Patienten dient und gewollt ist. Gesprächsdokumentation und Indikation sind wichtig.",
    "id": 924
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wie ist das Verhältnis von Vorsorgevollmacht und rechtlicher Betreuung?",
    "options": {
      "A": "Die Vollmacht gilt für Vermögensfragen, nicht für die Gesundheit des Vollmachtgebers",
      "B": "Ein Betreuer muss bei einer Vollmacht zusätzlich bestellt werden",
      "C": "Die Vollmacht ist gültig, wenn sie notariell beglaubigt ist",
      "D": "Eine wirksame Vorsorgevollmacht macht die Bestellung eines Betreuers in der Regel überflüssig"
    },
    "answer": "D",
    "explanation": "Betreuung ist subsidiär, sie wird nur angeordnet, soweit sie erforderlich ist. Eine Vorsorgevollmacht, die Gesundheitssorge einschließt, erspart sie. Gesundheitsbezogene Entscheidungen müssen ausdrücklich genannt sein.",
    "id": 925
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Welche Aufgabe darf ein Arzt nicht an nichtärztliches Personal delegieren?",
    "options": {
      "A": "Stellen der Diagnose, Indikation, Aufklärung und invasive Kernleistungen",
      "B": "Blutentnahme bei Erwachsenen durch qualifizierte, eingewiesene medizinische Fachangestellte",
      "C": "Anlegen eines Verbandes",
      "D": "Messung des Blutdrucks"
    },
    "answer": "A",
    "explanation": "Delegierbar sind Leistungen, die keine ärztliche Beurteilung erfordern und an qualifizierte Personen übertragen werden. Der Arzt bleibt verantwortlich für Auswahl, Anleitung und Überwachung. Kernbereiche bleiben ihm vorbehalten.",
    "id": 926
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Wie lautet die Pflicht zur Berufshaftpflichtversicherung für niedergelassene Ärzte?",
    "options": {
      "A": "Die Berufsordnung verpflichtet Ärzte zu einer ausreichenden Berufshaftpflichtversicherung",
      "B": "Chirurgen müssen sich versichern, andere Fachgruppen nicht",
      "C": "Eine Versicherung ist freiwillig und in der Berufsordnung lediglich empfohlen",
      "D": "Die Pflicht entfällt bei Teilzeittätigkeit in der Praxis"
    },
    "answer": "A",
    "explanation": "Die Berufsordnung verlangt eine ausreichende Berufshaftpflichtversicherung, um Patienten bei Schäden abzusichern. Angestellte Ärzte sind meist über den Arbeitgeber abgedeckt, bei Nebentätigkeit ist das gesondert zu klären.",
    "id": 927
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient mit Krebserkrankung bittet den Arzt, die Diagnose nicht auf der Arbeitsunfähigkeitsbescheinigung für den Arbeitgeber zu nennen. Wie ist es richtig?",
    "options": {
      "A": "Die Diagnose wird dem Arbeitgeber mitgeteilt, damit er planen kann",
      "B": "Die Diagnose geht an den Betriebsrat",
      "C": "Die AU ist gültig, wenn sie die Diagnose enthält",
      "D": "Dem Arbeitgeber werden Arbeitsunfähigkeit und Dauer mitgeteilt, die Diagnose nicht"
    },
    "answer": "D",
    "explanation": "Die Diagnose unterliegt der Schweigepflicht und dem Datenschutz. Für den Arbeitgeber genügen Dauer und Feststellung der Arbeitsunfähigkeit. Die Krankenkasse erhält die Diagnose auf einem gesonderten Weg.",
    "id": 928
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient ist nach einem Schlaganfall nicht einwilligungsfähig, hat keine Vollmacht und keine Verfügung. Welche Entscheidungsgrundlage gilt für Maßnahmen, die nicht aufschiebbar sind?",
    "options": {
      "A": "Der mutmaßliche Wille, ermittelt aus früheren Äußerungen, Werten und Überzeugungen",
      "B": "Die häufigste Entscheidung anderer Patienten in gleicher Lage",
      "C": "Der Wunsch der Klinikverwaltung nach geringeren Kosten",
      "D": "Die Präferenz des behandelnden Arztes, der die medizinische Lage am besten beurteilen kann"
    },
    "answer": "A",
    "explanation": "Fehlt eine Verfügung, ist der mutmaßliche Wille aufgrund konkreter Anhaltspunkte zu ermitteln. Das ist keine ärztliche Wunschentscheidung, sondern die Rekonstruktion dessen, was der Patient selbst gewollt hätte.",
    "id": 929
  },
  {
    "domain": "rechtsfragen_berufsausuebung",
    "question": "Ein Patient auf der Intensivstation hat eine fortgeschrittene Erkrankung, und das Behandlungsteam sieht keinen Nutzen mehr von der Beatmung. Welche Aussage zur Therapiezieländerung ist richtig?",
    "options": {
      "A": "Die Beatmung darf beendet werden, wenn ein Gericht zustimmt",
      "B": "Ein Behandlungsabbruch ist strafbar, wenn der Patient noch lebt",
      "C": "Das Therapieziel entscheidet die Klinikleitung nach Auslastung und Kosten des Hauses",
      "D": "Maßgeblich sind Indikation und Patientenwille; fehlt die Indikation, wird das Therapieziel angepasst"
    },
    "answer": "D",
    "explanation": "Die Behandlung braucht eine medizinische Indikation und die Einwilligung des Patienten oder seines Vertreters. Fehlt die Indikation oder lehnt der Patient ab, ist das Beenden der Maßnahme erlaubt und kein Tötungsdelikt.",
    "id": 930
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Stelle führt in Niedersachsen das Approbationsverfahren durch und nimmt die Anmeldung zur Kenntnisprüfung entgegen?",
    "options": {
      "A": "Die Kassenärztliche Vereinigung Niedersachsen als Körperschaft der Vertragsärzte",
      "B": "Die Medizinische Hochschule Hannover als Universitätsklinikum des Landes",
      "C": "Das Gesundheitsamt der Region Hannover als Behörde des öffentlichen Gesundheitsdienstes",
      "D": "Der Niedersächsische Zweckverband zur Approbationserteilung (NiZzA) in Hannover"
    },
    "answer": "D",
    "explanation": "Das NiZzA führt das Approbationsverfahren und nimmt die Anmeldung zur Prüfung an. Die Ärztekammer wirkt bei der Organisation und Durchführung mit.",
    "id": 931
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Rechtsstellung hat die Ärztekammer Niedersachsen?",
    "options": {
      "A": "Sie ist ein Unternehmen der gesetzlichen Krankenkassen",
      "B": "Sie ist ein privater Verein mit freiwilliger Mitgliedschaft der Ärzte des Landes",
      "C": "Sie ist eine Körperschaft des öffentlichen Rechts mit Selbstverwaltung",
      "D": "Sie ist eine nachgeordnete Behörde des Landesgesundheitsministeriums"
    },
    "answer": "C",
    "explanation": "Die Ärztekammer ist als Heilberufekammer eine Körperschaft des öffentlichen Rechts. Ärztinnen und Ärzte, die im Kammerbereich tätig sind, gehören ihr kraft Gesetzes an.",
    "id": 932
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wie lange vor dem Prüfungstermin muss die Ladung zur Kenntnisprüfung spätestens erfolgen?",
    "options": {
      "A": "Drei Monate vor dem Termin",
      "B": "Fünf Kalendertage vor dem Termin",
      "C": "Vier Wochen vor dem Termin",
      "D": "Zwei Werktage vor dem Termin mit Zustellung per Post"
    },
    "answer": "B",
    "explanation": "Nach § 37 ÄApprO erfolgt die Ladung spätestens fünf Kalendertage vor der Prüfung. Die längere Wartezeit betrifft die Terminvergabe über die Warteliste, nicht die Ladung.",
    "id": 933
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welcher Betrag wird laut Informationsblatt des NiZzA (Stand 1. Januar 2026) für die Kenntnisprüfung erhoben?",
    "options": {
      "A": "1.500 Euro, nach Bestehen der Prüfung fällig",
      "B": "490 Euro, als Hälfte vor und Rest nach der Prüfung zu zahlen",
      "C": "830 Euro, bei der Anmeldung in bar zu zahlen",
      "D": "980 Euro, nach Aufforderung durch das NiZzA vorab zu überweisen"
    },
    "answer": "D",
    "explanation": "Das aktuelle Informationsblatt nennt 980 Euro. Der ältere Betrag von 830 Euro ist überholt, die Approbationsgebühr kommt zusätzlich hinzu.",
    "id": 934
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Aufgabe hat die Kassenärztliche Vereinigung Niedersachsen?",
    "options": {
      "A": "Sie stellt die ambulante vertragsärztliche Versorgung sicher und organisiert den ärztlichen Bereitschaftsdienst",
      "B": "Sie betreibt die Universitätskliniken des Landes und stellt deren Personal ein",
      "C": "Sie legt die Weiterbildungsordnung für Fachärzte fest",
      "D": "Sie erteilt die Approbation und prüft die Gleichwertigkeit ausländischer Ausbildungsabschlüsse"
    },
    "answer": "A",
    "explanation": "Die KV hat den Sicherstellungsauftrag für die ambulante Versorgung der gesetzlich Versicherten. Weiterbildungsordnung und Berufsrecht gehören zur Ärztekammer.",
    "id": 935
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Unter welcher bundesweiten Rufnummer ist der ärztliche Bereitschaftsdienst der Kassenärztlichen Vereinigung zu erreichen?",
    "options": {
      "A": "19222",
      "B": "116117",
      "C": "112 (Notruf des Rettungsdienstes)",
      "D": "110"
    },
    "answer": "B",
    "explanation": "Die 116117 ist die Nummer des ärztlichen Bereitschaftsdienstes für nicht lebensbedrohliche Beschwerden. Bei Lebensgefahr gilt die 112 des Rettungsdienstes.",
    "id": 936
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wer ist nach dem Niedersächsischen Rettungsdienstgesetz Träger des bodengebundenen Rettungsdienstes?",
    "options": {
      "A": "Die Landkreise und kreisfreien Städte",
      "B": "Das Bundesministerium für Gesundheit",
      "C": "Die Kassenärztliche Vereinigung Niedersachsen",
      "D": "Die Ärztekammer Niedersachsen"
    },
    "answer": "A",
    "explanation": "Der Rettungsdienst ist eine kommunale Aufgabe. Träger sind die Landkreise und kreisfreien Städte, die ihn oft an Hilfsorganisationen übertragen.",
    "id": 937
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wer ordnet nach dem Niedersächsischen Gesetz über Hilfen und Schutzmaßnahmen für psychisch Kranke (NPsychKG) die Unterbringung gegen den Willen einer Person an?",
    "options": {
      "A": "Die Ärztekammer nach Anhörung der Familie",
      "B": "Der behandelnde Hausarzt in eigener Verantwortung",
      "C": "Das Hausrecht der Klinik ohne richterliche Entscheidung",
      "D": "Das Amtsgericht durch richterlichen Beschluss"
    },
    "answer": "D",
    "explanation": "Freiheitsentziehende Unterbringung bedarf einer richterlichen Entscheidung. Bei Gefahr im Verzug sind vorläufige Maßnahmen möglich, die gerichtlich bestätigt werden müssen.",
    "id": 938
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Einrichtung nimmt in Niedersachsen vor Ort Aufgaben des öffentlichen Gesundheitsdienstes und des Infektionsschutzes wahr?",
    "options": {
      "A": "Die Ärztekammer mit ihren Bezirksstellen",
      "B": "Die Krankenhausgesellschaft des Landes",
      "C": "Das Gesundheitsamt von Landkreis, Stadt oder Region Hannover",
      "D": "Das Landesamt für Besoldung und Versorgung der Beamten"
    },
    "answer": "C",
    "explanation": "Gesundheitsämter sind kommunale Behörden. Sie nehmen Meldungen nach dem Infektionsschutzgesetz entgegen und führen Infektionsschutzmaßnahmen durch.",
    "id": 939
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wer regelt in Niedersachsen die ärztliche Weiterbildung zur Fachärztin oder zum Facharzt?",
    "options": {
      "A": "Die Ärztekammer Niedersachsen durch ihre Weiterbildungsordnung",
      "B": "Das NiZzA durch Bescheid im Approbationsverfahren",
      "C": "Die Kassenärztliche Vereinigung durch den Zulassungsausschuss für Ärzte",
      "D": "Das Gesundheitsamt durch die Gesundheitsberichterstattung"
    },
    "answer": "A",
    "explanation": "Die Kammer regelt Inhalte und Anerkennung der Weiterbildung durch Satzung. Dazu gehören Weiterbildungsordnung, Befugnisse und Prüfungen.",
    "id": 940
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welches Landesgesetz bildet die Grundlage für Aufbau und Aufgaben der Ärztekammer Niedersachsen?",
    "options": {
      "A": "Das Niedersächsische Kammergesetz für die Heilberufe (HKG)",
      "B": "Das Niedersächsische Rettungsdienstgesetz (NRettDG)",
      "C": "Das Niedersächsische Krankenhausgesetz (NKHG)",
      "D": "Das Niedersächsische Bestattungsgesetz (NBestattG)"
    },
    "answer": "A",
    "explanation": "Das Heilberufekammergesetz regelt die Kammern der Heilberufe, ihre Organe, Pflichten und Aufgaben. Die anderen Gesetze betreffen andere Sachgebiete.",
    "id": 941
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wer stellt in Niedersachsen den Krankenhausplan auf?",
    "options": {
      "A": "Das Land über das für Gesundheit zuständige Ministerium",
      "B": "Die Ärztekammer in Abstimmung mit den Chefärzten",
      "C": "Die Kassenärztliche Vereinigung gemeinsam mit den Krankenkassen",
      "D": "Die Gemeinden durch Beschluss der Gemeinderäte"
    },
    "answer": "A",
    "explanation": "Die Krankenhausplanung ist Landesaufgabe auf Grundlage des Landeskrankenhausgesetzes. Aufnahme in den Plan ist Voraussetzung für die Investitionsförderung.",
    "id": 942
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welches Zeichen gehört zu den sicheren Todeszeichen bei der Leichenschau?",
    "options": {
      "A": "Totenflecken, Totenstarre, Fäulnis oder mit dem Leben nicht vereinbare Verletzungen",
      "B": "Fehlende Reaktion auf Schmerzreiz und Blässe",
      "C": "Kalte Haut und nicht tastbarer Puls an der Handwurzel",
      "D": "Weite, lichtstarre Pupillen und fehlende Atembewegungen bei Bewusstlosigkeit"
    },
    "answer": "A",
    "explanation": "Als sicher gelten nur die genannten Zeichen. Weite Pupillen, Pulslosigkeit und Bewusstlosigkeit können auch beim Scheintod vorkommen.",
    "id": 943
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche beiden niedersächsischen Standorte sind universitätsmedizinische Zentren in öffentlicher Trägerschaft?",
    "options": {
      "A": "Die Universitätsklinika in Lüneburg und Osnabrück",
      "B": "Das Klinikum Hildesheim und die Charité Berlin",
      "C": "Die Medizinische Hochschule Hannover und die Universitätsmedizin Göttingen",
      "D": "Die Universitätsmedizin Rostock und das Klinikum Bremen-Mitte in öffentlicher Trägerschaft"
    },
    "answer": "C",
    "explanation": "Hannover (MHH) und Göttingen (UMG) sind die klassischen Universitätsklinika des Landes. In Oldenburg besteht die European Medical School mit Universitätsmedizin.",
    "id": 944
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wohin können sich Patientinnen und Patienten in Norddeutschland bei Verdacht auf einen Behandlungsfehler außergerichtlich wenden?",
    "options": {
      "A": "An das Bundesverfassungsgericht in Karlsruhe",
      "B": "An die Kassenärztliche Bundesvereinigung in Berlin oder an das Landgericht",
      "C": "An die Schlichtungsstelle der norddeutschen Ärztekammern in Hannover",
      "D": "An den Landesrechnungshof in Hannover"
    },
    "answer": "C",
    "explanation": "Die Schlichtungsstelle prüft kostenlos, ob ein Behandlungsfehler vorliegt. Sie ersetzt keine gerichtliche Entscheidung, hilft aber bei der Klärung.",
    "id": 945
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Einrichtung bietet Ärztinnen und Ärzten in Niedersachsen eine berufsständische Altersversorgung an?",
    "options": {
      "A": "Die Deutsche Rentenversicherung als gesetzliche Pflichtkasse für Angestellte",
      "B": "Die Ärzteversorgung Niedersachsen als berufsständisches Versorgungswerk",
      "C": "Das Gesundheitsamt über den Landeshaushalt",
      "D": "Die Kassenärztliche Vereinigung durch ihre Beitragskasse"
    },
    "answer": "B",
    "explanation": "Kammerangehörige sind in der Regel im Versorgungswerk abgesichert und können sich von der gesetzlichen Rentenversicherungspflicht befreien lassen.",
    "id": 946
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wer übt die Rechtsaufsicht über die Ärztekammer Niedersachsen aus?",
    "options": {
      "A": "Der Bundesgesundheitsminister",
      "B": "Die Landesärztekammer des Nachbarlandes Bremen als zuständige Stelle",
      "C": "Die Kassenärztliche Vereinigung Niedersachsen",
      "D": "Das für Gesundheit zuständige Landesministerium"
    },
    "answer": "D",
    "explanation": "Heilberufekammern verwalten sich selbst, unterliegen aber der staatlichen Rechtsaufsicht des Landes. Fachaufsicht über Berufsinhalte hat die Kammer selbst.",
    "id": 947
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Worauf beruht die Berufsordnung der Ärztekammer Niedersachsen inhaltlich?",
    "options": {
      "A": "Sie ist eine Satzung der Kammer nach der Musterberufsordnung der Bundesärztekammer",
      "B": "Sie ist ein Bundesgesetz, das der Bundestag für die Länder erlassen hat",
      "C": "Sie ist ein Tarifvertrag zwischen Kliniken und Gewerkschaften",
      "D": "Sie ist eine Verwaltungsvorschrift des Gesundheitsamtes"
    },
    "answer": "A",
    "explanation": "Die Kammer regelt die Berufspflichten durch Satzung. Als Vorlage dient die Musterberufsordnung, die jedes Land in eigener Verantwortung umsetzt.",
    "id": 948
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Was gilt für Ärztinnen und Ärzte, die ihre Tätigkeit in Niedersachsen aufnehmen?",
    "options": {
      "A": "Sie müssen sich bei der Landesbank registrieren lassen",
      "B": "Eine Meldung ist erst nach fünf Berufsjahren erforderlich und freiwillig",
      "C": "Sie müssen sich bei der Ärztekammer Niedersachsen melden und werden Mitglied",
      "D": "Sie melden sich bei der Deutschen Rentenversicherung als Selbstständige an und sind dann befreit"
    },
    "answer": "C",
    "explanation": "Wer im Kammerbereich ärztlich tätig ist, muss sich bei der Kammer melden. Sie führt das Mitgliederverzeichnis und überwacht die Berufspflichten.",
    "id": 949
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wie ist die Fortbildungspflicht für Ärztinnen und Ärzte in Deutschland üblicherweise ausgestaltet?",
    "options": {
      "A": "Nachweis von 30 Punkten innerhalb von zehn Jahren",
      "B": "Teilnahme an einem Kongress pro Jahr ohne Zählung von Punkten oder Nachweis",
      "C": "Fortbildung ist freiwillig und wird nicht kontrolliert, Nachweise entfallen",
      "D": "Nachweis von etwa 250 Fortbildungspunkten innerhalb von fünf Jahren"
    },
    "answer": "D",
    "explanation": "Ärztinnen und Ärzte sind berufsrechtlich zur Fortbildung verpflichtet, im vertragsärztlichen Bereich gilt der Nachweis von 250 Punkten in fünf Jahren.",
    "id": 950
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Stelle entscheidet über die Zulassung einer Ärztin zur vertragsärztlichen Versorgung in einem Planungsbereich?",
    "options": {
      "A": "Der Zulassungsausschuss von Ärzten und Krankenkassen",
      "B": "Das Gesundheitsamt nach amtsärztlicher Untersuchung",
      "C": "Die Ärztekammer durch Verleihung der Facharztbezeichnung",
      "D": "Das NiZzA im Rahmen des Approbationsverfahrens"
    },
    "answer": "A",
    "explanation": "Der paritätisch besetzte Zulassungsausschuss entscheidet auf Basis der Bedarfsplanung. Die Approbation ist nur eine Voraussetzung unter mehreren.",
    "id": 951
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Qualifikation ist für die Tätigkeit als Notarzt im Rettungsdienst nach den landesrechtlichen Vorgaben üblicherweise nötig?",
    "options": {
      "A": "Ein Strahlenschutzkurs ohne Notfallmedizin",
      "B": "Die Zusatzbezeichnung Notfallmedizin oder gleichwertiger Nachweis",
      "C": "Ein Fachsprachzertifikat der Handelskammer",
      "D": "Der Facharzt für Allgemeinmedizin ohne weitere Zusatzqualifikation oder Einsatzerfahrung"
    },
    "answer": "B",
    "explanation": "Notärzte weisen ihre Qualifikation durch die Zusatzbezeichnung Notfallmedizin oder entsprechende Weiterbildungsinhalte nach, geregelt in der Weiterbildungsordnung.",
    "id": 952
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wie ist die Fachsprachprüfung für ausländische Ärztinnen und Ärzte zur Kenntnisprüfung einzuordnen?",
    "options": {
      "A": "Sie ersetzt die Kenntnisprüfung bei guten Deutschkenntnissen oder Nachweis von C1",
      "B": "Sie ist eine eigene Hürde bei der Ärztekammer und nicht Teil der Kenntnisprüfung",
      "C": "Sie wird als Teil 2 der Kenntnisprüfung vom NiZzA abgenommen",
      "D": "Sie ist bei Ärzten aus Drittstaaten nicht erforderlich, wenn sie Deutsch sprechen"
    },
    "answer": "B",
    "explanation": "Die Sprachprüfung auf C1-Niveau mit medizinischem Bezug ist getrennt zu erbringen. Die Kenntnisprüfung prüft das medizinische Wissen und die praktische Befähigung.",
    "id": 953
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wie wird der Prüfungstermin zur Kenntnisprüfung in Niedersachsen vergeben?",
    "options": {
      "A": "Nach freier Wahl der Antragsteller durch Online-Buchung des Tages",
      "B": "Über eine Warteliste nach der Reihenfolge der Anmeldung, Wunschmonate sind möglich ohne Gewähr",
      "C": "Nach dem Ergebnis der Fachsprachprüfung in absteigender Reihenfolge der Punktzahl",
      "D": "Nach Losverfahren unter den Antragstellern des Jahres"
    },
    "answer": "B",
    "explanation": "Die Terminvergabe folgt der Anmeldereihenfolge. Wartezeiten von mehreren Monaten sind üblich, Wünsche werden nach Möglichkeit berücksichtigt.",
    "id": 954
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "An welche Stelle in Niedersachsen richtet sich die ärztliche Meldung einer meldepflichtigen Krankheit nach dem Infektionsschutzgesetz?",
    "options": {
      "A": "An die Ärztekammer Niedersachsen",
      "B": "An das NiZzA in Hannover",
      "C": "An die Kassenärztliche Vereinigung",
      "D": "An das zuständige Gesundheitsamt"
    },
    "answer": "D",
    "explanation": "Die Meldung erfolgt namentlich an das zuständige Gesundheitsamt, das sie ans Landesamt und das Robert Koch-Institut weiterleitet.",
    "id": 955
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Aufgabe hat die Ethik-Kommission der Ärztekammer Niedersachsen?",
    "options": {
      "A": "Sie legt die Gebührenordnung für Privatpatienten fest und genehmigt Honorare",
      "B": "Sie entscheidet über die Erteilung der Approbation",
      "C": "Sie berät und bewertet berufsrechtlich und ethisch Forschungsvorhaben am Menschen",
      "D": "Sie nimmt die Kenntnisprüfung ab"
    },
    "answer": "C",
    "explanation": "Forschende Ärzte lassen Vorhaben beraten. Die Ethik-Kommission beurteilt Schutz, Aufklärung und Nutzen-Risiko-Verhältnis der Studie.",
    "id": 956
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wie teilen sich NiZzA und Ärztekammer Niedersachsen die Arbeit bei der Kenntnisprüfung?",
    "options": {
      "A": "Die Kammer erteilt die Approbation, das NiZzA organisiert den Prüfungstermin",
      "B": "Das NiZzA lädt ein, die Kammer führt die Gebührenabrechnung durch",
      "C": "Das NiZzA führt das Verfahren und nimmt die Anmeldung an, die Kammer lädt zum Termin ein",
      "D": "Beide Stellen prüfen getrennt und teilen sich das Prüfungsgespräch je zur Hälfte"
    },
    "answer": "C",
    "explanation": "Das Informationsblatt trennt die Rollen: Das NiZzA ist Antrags- und Approbationsbehörde, die Ärztekammer wirkt organisatorisch bei Durchführung und Einladung mit.",
    "id": 957
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Was geschieht nach nicht bestandener Kenntnisprüfung in Niedersachsen?",
    "options": {
      "A": "Die Prüfung kann beliebig oft und ohne Frist wiederholt werden",
      "B": "Es ergeht ein Bescheid, danach kann der Antragsteller die Wiederholung wählen oder den Antrag zurücknehmen",
      "C": "Die Prüfung wird in dem Fach wiederholt, in dem die Leistung ungenügend war, das übrige Ergebnis bleibt",
      "D": "Die Approbation wird dennoch erteilt, aber befristet auf zwei Jahre"
    },
    "answer": "B",
    "explanation": "Die Prüfung muss als Ganzes wiederholt werden und ist zweimal wiederholbar. Bei Nichtbestehen informiert ein Bescheid über die Möglichkeiten.",
    "id": 958
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Wie lange dauert Teil 2 der Kenntnisprüfung, das Prüfungsgespräch, je Person?",
    "options": {
      "A": "Etwa 30 Minuten mit einem Simulationspatienten ohne Gespräch",
      "B": "Etwa 60 bis 90 Minuten in einer Gruppe von höchstens vier Antragstellenden",
      "C": "Etwa 15 Minuten im Einzelgespräch mit dem Vorsitzenden",
      "D": "Etwa vier Stunden als schriftlicher Test mit Multiple Choice und Zeitlimit"
    },
    "answer": "B",
    "explanation": "Der erste Teil ist die Patientenvorstellung (rund 60 Minuten), danach folgt das Fachgespräch. Die echte Prüfung ist mündlich-praktisch, kein Multiple-Choice-Test.",
    "id": 959
  },
  {
    "domain": "niedersachsen_recht_versorgung",
    "question": "Welche Aussage zur Kommission der Kenntnisprüfung ist richtig?",
    "options": {
      "A": "Sie besteht aus fünf Mitgliedern, darunter ein Vertreter der Krankenkassen und ein Jurist",
      "B": "Sie besteht aus dem Amtsarzt allein, der in beiden Teilen prüft",
      "C": "Sie besteht aus zwei Verwaltungsjuristen und einem Arzt",
      "D": "Sie besteht aus drei approbierten Fachärzten, der Vorsitzende prüft selbst mit"
    },
    "answer": "D",
    "explanation": "Vorsitzender und zwei weitere Mitglieder bilden die Kommission. Sie bewerten die Gesamtleistung in Patientenvorstellung und Fachgespräch.",
    "id": 960
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Wer ist nach dem Infektionsschutzgesetz verpflichtet, den Krankheitsverdacht auf eine Masernerkrankung namentlich zu melden?",
    "options": {
      "A": "Das Labor gegenüber dem behandelnden Hausarzt des Patienten",
      "B": "Der Patient selbst gegenüber seiner Krankenkasse und dem Hausarzt",
      "C": "Der feststellende Arzt gegenüber dem Gesundheitsamt",
      "D": "Die Apotheke gegenüber dem Robert Koch-Institut in Berlin"
    },
    "answer": "C",
    "explanation": "Nach dem Infektionsschutzgesetz meldet der feststellende Arzt bestimmte Krankheiten oder den Verdacht namentlich an das Gesundheitsamt. Das Labor meldet Erregernachweise nach einer eigenen Vorschrift. Krankenkassen oder Apotheken sind nicht Adressaten.",
    "id": 961
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Innerhalb welcher Frist muss eine namentliche Meldung nach Infektionsschutzgesetz beim Gesundheitsamt eingehen?",
    "options": {
      "A": "Unverzüglich, spätestens innerhalb von 24 Stunden nach Kenntnis",
      "B": "Innerhalb von 7 Tagen nach der Entlassung",
      "C": "Innerhalb von 4 Wochen nach Diagnose",
      "D": "Bis zum Quartalsende zusammen mit der Abrechnung bei der KV"
    },
    "answer": "A",
    "explanation": "Bei den meldepflichtigen Krankheiten gilt eine Meldung unverzüglich, spätestens innerhalb von 24 Stunden nach erlangter Kenntnis. Eine Sammelmeldung zum Quartalsende genügt nicht.",
    "id": 962
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Aussage zur Meldepflicht der Tuberkulose trifft zu?",
    "options": {
      "A": "Meldepflichtig ist der Erregernachweis im Labor, eine Arztmeldung entfällt bei Therapiebeginn",
      "B": "Meldepflichtig ist die offene Lungentuberkulose mit Kaverne im Röntgenbild des Thorax",
      "C": "Meldepflichtig ist die multiresistente Form, die empfindliche Tuberkulose dagegen nicht",
      "D": "Meldepflichtig sind Erkrankung und Tod sowie Abbruch oder Verweigerung der Behandlung"
    },
    "answer": "D",
    "explanation": "Nach Infektionsschutzgesetz melden Ärzte die Erkrankung und den Tod an Tuberkulose, auch wenn der Erreger noch nicht nachgewiesen wurde. Zusätzlich ist der Abbruch oder die Verweigerung der Behandlung zu melden.",
    "id": 963
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Auf einer Station treten innerhalb von drei Tagen vier Fälle von Durchfall mit Erbrechen unter Patienten und Pflegekräften auf. Welche Meldeform ist zu bedenken?",
    "options": {
      "A": "Verzicht auf eine Meldung, solange der auslösende Erreger nicht bestimmt ist",
      "B": "Meldung an die Krankenhausverwaltung, die über weitere Schritte entscheidet",
      "C": "Meldung an die Ärztekammer, die das Gesundheitsamt informiert",
      "D": "Meldung des Ausbruchs an das Gesundheitsamt, auch ohne Erregernachweis"
    },
    "answer": "D",
    "explanation": "Bei dem Verdacht auf einen Ausbruch mit zwei oder mehr epidemiologisch zusammenhängenden Fällen besteht eine Meldepflicht an das Gesundheitsamt, ohne Erregernachweis. Die Kammer hat mit der Meldung nichts zu tun.",
    "id": 964
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Wer erhält Informationen über den Erregernachweis eines meldepflichtigen Erregers wie Salmonellen vom Labor?",
    "options": {
      "A": "Die Ärztekammer des Bundeslandes",
      "B": "Die Kassenärztliche Vereinigung",
      "C": "Das zuständige Gesundheitsamt",
      "D": "Das Standesamt"
    },
    "answer": "C",
    "explanation": "Labore melden den Nachweis bestimmter Erreger direkt an das Gesundheitsamt. Das Gesundheitsamt gibt die Daten über die Landesbehörde an das Robert Koch-Institut weiter.",
    "id": 965
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Funktion hat die Kommission für Krankenhaushygiene und Infektionsprävention (KRINKO)?",
    "options": {
      "A": "Sie führt die Aufsicht über die Ärztekammern der Bundesländer und deren Satzungen",
      "B": "Sie genehmigt neue Antibiotika und legt die Erstattung durch die Kassen fest",
      "C": "Sie erteilt die Approbation und die Berufserlaubnis an ausländische Ärzte",
      "D": "Sie erarbeitet beim Robert Koch-Institut Empfehlungen zur Infektionsprävention"
    },
    "answer": "D",
    "explanation": "Die KRINKO erarbeitet beim Robert Koch-Institut Empfehlungen zur Krankenhaushygiene. Ihre Empfehlungen gelten nach dem Infektionsschutzgesetz als Stand der Wissenschaft. Zulassung und Approbation gehören zu anderen Stellen.",
    "id": 966
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Händehygiene-Situationen gehören zu den fünf Indikationen der Aktion Saubere Hände?",
    "options": {
      "A": "Vor dem Betreten der Station, nach der Visite, vor der Pause, nach Dienstende, vor der Dokumentation",
      "B": "Vor und nach Patientenkontakt, vor aseptischen Tätigkeiten, nach Kontakt mit Körperflüssigkeiten und mit der Umgebung",
      "C": "Nach dem Anziehen von Handschuhen, vor dem Telefonieren, nach der Dokumentation, vor dem Essen, vor Dienstbeginn und Dienstende",
      "D": "Vor Betreten des Zimmers, nach dem Blutdruckmessen, vor dem Waschen, nach dem Aktenstudium, vor der Übergabe"
    },
    "answer": "B",
    "explanation": "Die fünf Momente der Händedesinfektion sind: vor Patientenkontakt, vor aseptischen Tätigkeiten, nach Kontakt mit potenziell infektiösem Material, nach Patientenkontakt und nach Kontakt mit der Patientenumgebung.",
    "id": 967
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Wie lange dauert die hygienische Händedesinfektion mit einem alkoholischen Präparat bei vollständig benetzten Händen mindestens?",
    "options": {
      "A": "5 Sekunden mit einem Tropfen",
      "B": "30 Sekunden bei ausreichender Menge",
      "C": "3 Minuten wie bei der chirurgischen Desinfektion",
      "D": "10 Minuten bei sichtbarer Verschmutzung"
    },
    "answer": "B",
    "explanation": "Die hygienische Händedesinfektion dauert laut Prüfnorm 30 Sekunden bei ausreichender Menge, die gesamte Handfläche, Fingerzwischenräume und Daumen benetzt. Die chirurgische Desinfektion dauert länger, abhängig vom Präparat.",
    "id": 968
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme ist bei einem Patienten mit offener Lungentuberkulose, Masern oder Windpocken im Zimmer vorgesehen?",
    "options": {
      "A": "Einzelzimmer, in dem das Personal eine FFP2-Maske trägt",
      "B": "Kohortierung im Zweibettzimmer, in dem das Personal ohne Maske arbeitet",
      "C": "Flächendesinfektion ohne Atemschutz, solange der Patient hustet",
      "D": "Verbleib im Mehrbettzimmer mit Mund-Nasen-Schutz für das Personal"
    },
    "answer": "A",
    "explanation": "Aerogen übertragene Erkrankungen erfordern Einzelisolierung und Atemschutz mit FFP2-Masken. Ein einfacher Mund-Nasen-Schutz bietet gegen kleine Tröpfchenkerne keinen ausreichenden Schutz für den Träger.",
    "id": 969
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Isolierungsform gilt bei Verdacht auf eine Meningokokkenmeningitis in den ersten 24 Stunden der Therapie?",
    "options": {
      "A": "Aerogene Isolierung mit Unterdruckzimmer",
      "B": "Verzicht auf Isolierung, da Meningitis nicht übertragbar ist",
      "C": "Umkehrisolierung zum Schutz des Patienten",
      "D": "Tröpfchenisolierung mit chirurgischem Mund-Nasen-Schutz"
    },
    "answer": "D",
    "explanation": "Meningokokken werden über Tröpfchen und Sekrete übertragen. Bis 24 Stunden nach Beginn einer wirksamen Therapie gilt eine Tröpfchenisolierung mit Mund-Nasen-Schutz. Ein Unterdruckzimmer ist nicht erforderlich.",
    "id": 970
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Ein Patient mit MRSA-Nachweis in der Nase wird aufgenommen. Welche Maßnahme gehört zur Standardversorgung?",
    "options": {
      "A": "Eine Aufnahme ist wegen des MRSA-Nachweises auf einer Normalstation nicht möglich",
      "B": "Isolierung im Einzelzimmer ohne Schutzkleidung für das Pflegepersonal",
      "C": "Einzelzimmer, Schutzkittel, Handschuhe und Mund-Nasen-Schutz bei Kontakt",
      "D": "Antibiotikatherapie über mehrere Wochen trotz fehlender Infektion"
    },
    "answer": "C",
    "explanation": "Bei MRSA gelten Kontaktmaßnahmen: Einzelzimmer oder Kohortierung, Schutzkittel, Handschuhe und bei Kontakt mit Nasen und Rachen auch Mund-Nasen-Schutz. Eine Besiedlung ohne Infektion wird nicht antibiotisch behandelt, aber saniert.",
    "id": 971
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Patienten werden laut KRINKO bei Aufnahme gezielt auf MRSA untersucht?",
    "options": {
      "A": "Patienten bei Aufnahme in gleicher Weise, auch ohne Risikofaktoren",
      "B": "Patienten mit früherem MRSA-Nachweis und Dialysepflichtige",
      "C": "Patienten mit Fieber, bei denen die Abstrichentnahme erst später erfolgt",
      "D": "Kinder unter drei Jahren, die auf Normalstationen aufgenommen werden"
    },
    "answer": "B",
    "explanation": "Das Screening richtet sich nach Risikofaktoren wie früherem MRSA-Nachweis, Dialyse, Pflegebedürftigkeit, chronischen Wunden oder Aufenthalt in Risikobereichen. Abstriche erfolgen aus Nase, Rachen und Leiste oder Wunden.",
    "id": 972
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Aussage zur Desinfektion bei Norovirus-Ausbruch trifft zu?",
    "options": {
      "A": "Es genügt ein alkoholisches Flächenmittel mit begrenzter Wirkung gegen unbehüllte Viren",
      "B": "Reinigung mit Wasser ohne Desinfektion ist ausreichend",
      "C": "Es werden Mittel mit nachgewiesener viruzider Wirkung eingesetzt",
      "D": "Die Flächen werden mit Seife gewaschen, auf Desinfektion wird verzichtet"
    },
    "answer": "C",
    "explanation": "Noroviren sind unbehüllt und gegen reinen Alkohol weniger empfindlich. Daher sind viruzide Mittel erforderlich. Händedesinfektion mit viruzidem Präparat und Händewaschen sowie Kohortenisolierung ergänzen die Maßnahmen.",
    "id": 973
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Ein Arzt sticht sich mit einer gebrauchten Kanüle eines Patienten mit unbekanntem Serostatus. Was ist die erste Maßnahme?",
    "options": {
      "A": "Blutfluss fördern, Stichstelle intensiv spülen und desinfizieren",
      "B": "Wunde mit einem Pflaster verschließen und weiterarbeiten",
      "C": "Wunde auswringen, danach abwarten bis zur Dienstübergabe",
      "D": "Impfung gegen Tetanus als alleinige Maßnahme"
    },
    "answer": "A",
    "explanation": "Sofortmaßnahmen sind das Fördern des Blutflusses, gründliches Spülen mit Wasser und Desinfektion. Danach folgen die Meldung als Arbeitsunfall, die Blutentnahme beim Betroffenen und die Untersuchung des Indexpatienten auf HIV, Hepatitis B und C.",
    "id": 974
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Bis wann sollte eine HIV-Postexpositionsprophylaxe nach hochriskanter Exposition begonnen werden?",
    "options": {
      "A": "Nach Vorliegen der Serologie, etwa sechs Wochen nach der Exposition",
      "B": "Innerhalb von sieben Tagen nach der Exposition, sobald die Therapie verfügbar ist",
      "C": "Erst bei positivem Antikörpertest des Betroffenen nach vier Wochen",
      "D": "Möglichst innerhalb von 2 Stunden, spätestens nach 24 Stunden"
    },
    "answer": "D",
    "explanation": "Je früher begonnen, desto besser der Schutz. Das Ziel ist ein Start innerhalb von 2 Stunden, bei Verzögerung bis maximal 24 Stunden und in Einzelfällen später. Die Therapie dauert in der Regel 28 Tage.",
    "id": 975
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welcher anti-HBs-Wert gilt nach der Grundimmunisierung gegen Hepatitis B als sicherer Impfschutz?",
    "options": {
      "A": "Mindestens 10 IE/l direkt nach der ersten Dosis der Grundimmunisierung",
      "B": "Ein positiver Anti-HBc-Wert im Serum nach der Impfung",
      "C": "Mindestens 100 IE/l vier bis acht Wochen nach der letzten Dosis",
      "D": "Ein negativer HBs-Antigen-Test vor Beginn der Grundimmunisierung"
    },
    "answer": "C",
    "explanation": "Bei medizinischem Personal gilt ein anti-HBs von mindestens 100 IE/l vier bis acht Wochen nach der Grundimmunisierung als gesicherter Schutz. Anti-HBc zeigt eine durchgemachte Infektion an.",
    "id": 976
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Wer muss laut Masernschutzgesetz einen Masernschutz nachweisen?",
    "options": {
      "A": "Beschäftigte in medizinischen Einrichtungen, die nach 1970 geboren sind",
      "B": "Erwachsene in allen Berufen unabhängig vom Geburtsjahr und vom Arbeitsplatz",
      "C": "Kinder bis zum sechsten Lebensjahr, die eine Betreuungseinrichtung besuchen",
      "D": "Beschäftigte in mikrobiologischen Laboren, die mit Masernviren arbeiten"
    },
    "answer": "A",
    "explanation": "Das Masernschutzgesetz verpflichtet Personen in Kitas, Schulen und medizinischen Einrichtungen, die nach 1970 geboren wurden, zum Nachweis von zwei Masernimpfungen oder Immunität. Das Gesundheitsamt kann bei fehlendem Nachweis Maßnahmen ergreifen.",
    "id": 977
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Auffrischung empfiehlt die STIKO gegen Tetanus für Erwachsene?",
    "options": {
      "A": "Jährliche Auffrischung bei Risikopatienten",
      "B": "Alle 10 Jahre eine Dosis Tetanus-Diphtherie, einmalig mit Pertussis",
      "C": "Einmalig mit 30 Jahren",
      "D": "Im Abstand von 25 Jahren mit Tetanusimmunglobulin und Pertussis"
    },
    "answer": "B",
    "explanation": "Die STIKO empfiehlt Auffrischungen alle 10 Jahre, einmal mit Keuchhustenkomponente. Immunglobulin wird nur bei Verletzungen mit unvollständiger oder unbekannter Grundimmunisierung ergänzt.",
    "id": 978
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Ein Patient mit tiefer, verschmutzter Wunde hat seit der Kindheit keine Tetanusimpfung erhalten. Was ist angezeigt?",
    "options": {
      "A": "Tetanus-Impfstoff plus Tetanus-Immunglobulin an verschiedenen Körperstellen",
      "B": "Wundreinigung und Beobachtung ohne Impfstoff oder Immunglobulin bei älterer Impflücke",
      "C": "Tetanus-Immunglobulin ohne gleichzeitige Impfung, die später nachgeholt wird",
      "D": "Antibiose mit Penicillin als Ersatz für die fehlende Impfung"
    },
    "answer": "A",
    "explanation": "Bei verschmutzter Wunde und fehlender Grundimmunisierung werden aktive und passive Immunisierung kombiniert, an getrennten Stellen. Die Grundimmunisierung wird anschließend vervollständigt. Antibiose ersetzt keine Impfung.",
    "id": 979
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Pneumokokkenimpfung empfiehlt die STIKO für Personen ab 60 Jahren?",
    "options": {
      "A": "Eine Dosis eines Konjugatimpfstoffs",
      "B": "Jährliche Impfung mit Polysaccharidimpfstoff",
      "C": "Verzicht auf eine Impfung wegen fehlender Wirkung",
      "D": "Drei Dosen im Abstand von 6 Monaten"
    },
    "answer": "A",
    "explanation": "Seit 2023 empfiehlt die STIKO für Personen ab 60 Jahren eine einmalige Impfung mit einem Konjugatimpfstoff. Eine jährliche Wiederholung ist nicht vorgesehen.",
    "id": 980
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme gehört zum ZVK-Insertionsbundle?",
    "options": {
      "A": "Händedesinfektion ohne sterile Handschuhe, aber mit großem Abdecktuch und Haube",
      "B": "Einlage ohne Hautantiseptik, wenn die Einlage als Notfall erfolgen muss",
      "C": "Sterile Barrieren mit Kittel, Haube, Mund-Nasen-Schutz und großem Abdecktuch",
      "D": "Einlage am Bett ohne Abdeckung, wenn der Patient unruhig ist, mit Handschuhen"
    },
    "answer": "C",
    "explanation": "Das Bundle umfasst Händedesinfektion, Hautantiseptik mit alkoholischem Chlorhexidin, steriler Kittel, Handschuhe, Haube, Mund-Nasen-Schutz und ein großes steriles Abdecktuch. Diese Maßnahmen senken katheterassoziierte Blutstrominfektionen.",
    "id": 981
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Zu welchem Zeitpunkt wird die perioperative Antibiotikaprophylaxe gegeben?",
    "options": {
      "A": "Erst nach dem Hautverschluss",
      "B": "Als Einmalgabe etwa 30 bis 60 Minuten vor dem Hautschnitt",
      "C": "Am Vorabend der Operation",
      "D": "Täglich über eine Woche nach der Operation fortgeführt"
    },
    "answer": "B",
    "explanation": "Die Prophylaxe soll beim Schnitt wirksame Gewebespiegel haben und erfolgt daher kurz vorher, meist als Einzeldosis. Eine Verlängerung über 24 Stunden bringt bei sauberen Eingriffen keinen Vorteil und fördert Resistenzen.",
    "id": 982
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Wie werden chirurgische Instrumente, die in sterile Körperbereiche eindringen, aufbereitet?",
    "options": {
      "A": "Als unkritische Produkte durch Wischdesinfektion der Oberfläche nach dem Einsatz",
      "B": "Durch Kaltwasserspülung und Trocknung an der Luft nach der Anwendung",
      "C": "Durch UV-Licht in der Schublade zwischen den Einsätzen im Eingriffsraum",
      "D": "Als kritische Produkte durch Reinigung, Desinfektion und Sterilisation"
    },
    "answer": "D",
    "explanation": "Instrumente, die Haut oder Schleimhaut durchdringen, gelten als kritisch und werden nach Reinigung und Desinfektion sterilisiert, meist mit gesättigtem Dampf. Unkritische Produkte berühren nur intakte Haut.",
    "id": 983
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme verhindert am wirksamsten einen katheterassoziierten Harnwegsinfekt?",
    "options": {
      "A": "Durch tägliche Spülung der Blase mit einer antiseptischen Lösung",
      "B": "Durch strenge Indikationsstellung und kurze Katheterliegedauer",
      "C": "Durch Dauergabe von Antibiotika während der gesamten Liegedauer",
      "D": "Durch routinemäßigen Wechsel des Katheters im Abstand von drei Tagen"
    },
    "answer": "B",
    "explanation": "Die wichtigste Prävention ist, den Katheter nur bei klarer Indikation zu legen und früh zu entfernen. Prophylaktische Antibiotika und Blasenspülungen erhöhen das Resistenzrisiko und senken die Infektionsrate nicht.",
    "id": 984
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme ist bei Skabies auf der Station sinnvoll?",
    "options": {
      "A": "Kontaktisolierung, Permethrin-Behandlung und Wechsel der Wäsche",
      "B": "Aerogene Isolierung im Unterdruckzimmer mit FFP2-Maske für das Personal",
      "C": "Gabe von Penicillin über zehn Tage bei Kontaktpersonen",
      "D": "Verzicht auf Maßnahmen, da die Milben nicht von Mensch zu Mensch übertragen werden"
    },
    "answer": "A",
    "explanation": "Skabiesmilben werden durch Hautkontakt übertragen. Behandlung mit Permethrin oder Ivermectin und Hygienemaßnahmen mit Wäschewechsel bei 60 Grad schützen vor Ausbreitung. Eine Luftübertragung findet nicht statt.",
    "id": 985
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme kann das Gesundheitsamt bei Lungenpest nach dem Infektionsschutzgesetz anordnen?",
    "options": {
      "A": "Absonderung in einem geeigneten Krankenhaus auf Anordnung des Gesundheitsamts",
      "B": "Eine freiwillige Maßnahme ohne behördliche Anordnung in der Wohnung",
      "C": "Hausarrest ohne ärztliche Überwachung für die gesamte Dauer der Inkubationszeit des Erregers",
      "D": "Verzicht auf Maßnahmen, sobald die Therapie begonnen wurde"
    },
    "answer": "A",
    "explanation": "Bei hochgefährlichen Infektionen kann das Gesundheitsamt die Absonderung in einem geeigneten Krankenhaus anordnen. Das Infektionsschutzgesetz ermächtigt die Behörde ausdrücklich dazu.",
    "id": 986
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Aufgabe hat eine Hygienefachkraft im Krankenhaus?",
    "options": {
      "A": "Sie verordnet Antibiotika auf der Station und überwacht die Therapiedauer",
      "B": "Sie führt die Aufsicht über die Ärztekammer und deren Hygienevorgaben",
      "C": "Sie behandelt Patienten mit multiresistenten Keimen auf der Isolierstation",
      "D": "Sie berät, überwacht Hygienemaßnahmen und unterstützt bei Ausbrüchen"
    },
    "answer": "D",
    "explanation": "Hygienefachkräfte arbeiten mit dem Krankenhaushygieniker und dem Hygieneteam zusammen. Sie überwachen Maßnahmen, schulen Personal und begleiten Ausbruchsmanagement. Verordnung von Antibiotika ist ärztliche Aufgabe.",
    "id": 987
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Aussage zur chirurgischen Händedesinfektion trifft zu?",
    "options": {
      "A": "Sie erfolgt mit alkoholischem Präparat über die vom Hersteller angegebene Zeit",
      "B": "Sie dauert wie die hygienische Desinfektion 30 Sekunden und erfasst die Hände",
      "C": "Sie wird mit Seife und Bürste durchgeführt und danach mit sterilem Tuch getrocknet",
      "D": "Sie ersetzt das Tragen steriler Handschuhe bei dem Eingriff am Patienten"
    },
    "answer": "A",
    "explanation": "Die chirurgische Händedesinfektion erfasst Hände und Unterarme für die vom Hersteller angegebene Dauer. Sterile Handschuhe bleiben trotzdem erforderlich. Das Bürsten schädigt die Haut und erhöht die Keimzahl.",
    "id": 988
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Voraussetzung gilt nach KRINKO für die Händehygiene im Patientenkontakt?",
    "options": {
      "A": "Ringe sind erlaubt, wenn sie glatt sind",
      "B": "Keine Ringe, Armbanduhren und Armbänder an Händen und Unterarmen",
      "C": "Künstliche Fingernägel sind bei Pflegekräften üblich",
      "D": "Nagellack ist erlaubt, wenn er frisch aufgetragen wird"
    },
    "answer": "B",
    "explanation": "Schmuck an Händen und Unterarmen verhindert die vollständige Benetzung und begünstigt Keimreservoire. Auch künstliche Nägel und Nagellack sind bei Patientenkontakt nicht vorgesehen.",
    "id": 989
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Aussage zu Handschuhen und Händedesinfektion trifft zu?",
    "options": {
      "A": "Handschuhe machen die Händedesinfektion bei intakter Haut überflüssig",
      "B": "Die Händedesinfektion bleibt vor dem Anziehen und nach dem Ausziehen erforderlich",
      "C": "Nach dem Ausziehen genügt das Abwischen der Hände mit einem trockenen Tuch",
      "D": "Handschuhe werden zwischen Patienten gewaschen und danach desinfiziert weiterverwendet"
    },
    "answer": "B",
    "explanation": "Handschuhe können kleine Defekte haben und kontaminieren beim Ausziehen die Hände. Daher bleibt die Händedesinfektion erforderlich. Handschuhe werden nach jedem Patienten gewechselt und nicht gewaschen.",
    "id": 990
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Ein Patient mit 3MRGN-Nachweis im Urin liegt auf einer Normalstation. Welche Maßnahme ist laut KRINKO üblich?",
    "options": {
      "A": "Aerogene Isolierung im Unterdruckraum mit FFP2-Maske für das gesamte Personal",
      "B": "Verzicht auf Hygienemaßnahmen, da 3MRGN ohne klinische Bedeutung ist",
      "C": "Standardhygiene mit Kontaktmaßnahmen, bei Risikofaktoren Einzelzimmer",
      "D": "Verlegung in ein externes Krankenhaus mit infektiologischer Spezialabteilung"
    },
    "answer": "C",
    "explanation": "Bei 3MRGN genügt in vielen Bereichen die Standardhygiene. Kontaktmaßnahmen und Einzelunterbringung richten sich nach Risikobereich, bei 4MRGN gelten strengere Maßnahmen.",
    "id": 991
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme ist beim Umgang mit scharfen oder spitzen Instrumenten zur Vermeidung von Nadelstichverletzungen vorgesehen?",
    "options": {
      "A": "Zurückstecken der Kanüle in die Schutzkappe vor der Entsorgung am Arbeitsplatz",
      "B": "Sammeln der Kanülen in offenen Schalen auf dem Tisch bis zum Ende der Behandlung des Patienten",
      "C": "Sichere Instrumente und Entsorgung in durchstichsicheren Behältern ohne Rückstecken",
      "D": "Weitergabe der Kanüle von Hand zu Hand an die Assistenz zur Entsorgung"
    },
    "answer": "C",
    "explanation": "Kanülen werden nicht in die Kappe zurückgesteckt, sondern direkt in durchstichsichere Behälter am Ort der Anwendung entsorgt. Sichere Instrumente mit Schutzmechanismus sind Teil der Biostoffverordnung.",
    "id": 992
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme ist bei einem Patienten mit offener Lungentuberkulose nach der Diagnose für Kontaktpersonen vorgesehen?",
    "options": {
      "A": "Impfung mit einem Gelbfieber-Impfstoff für enge Kontaktpersonen im Haushalt des Erkrankten",
      "B": "Umgebungsuntersuchung durch das Gesundheitsamt mit Test auf Infektion",
      "C": "Breitspektrumantibiotika für Kontaktpersonen über zwei Wochen als Prophylaxe",
      "D": "Verzicht auf Maßnahmen bei Familienangehörigen ohne Symptome"
    },
    "answer": "B",
    "explanation": "Das Gesundheitsamt führt eine Umgebungsuntersuchung durch, meist mit Interferon-Gamma-Test oder Röntgen. Bei Infektion ohne Erkrankung kann eine präventive Therapie erwogen werden.",
    "id": 993
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme gilt für Beschäftigte mit akutem Brechdurchfall durch Salmonellen im Gesundheitswesen?",
    "options": {
      "A": "Tätigkeitsverbot bis zum Ende der Ausscheidung nach Vorgabe des Gesundheitsamts",
      "B": "Weiterarbeit mit Handschuhen und verschärfter Händehygiene ohne weitere Prüfung durch das Amt",
      "C": "Weiterarbeit im Nachtdienst ohne Kontakt zu Patienten und Lebensmitteln",
      "D": "Freistellung nach eigenem Wunsch und auf eigene Entscheidung der Beschäftigten"
    },
    "answer": "A",
    "explanation": "Das Infektionsschutzgesetz regelt Tätigkeits- und Beschäftigungsverbote für Personen, die an bestimmten Erkrankungen leiden oder Erreger ausscheiden. Das Gesundheitsamt bewertet den Einzelfall.",
    "id": 994
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Wann ist eine Wischdesinfektion der Oberflächen im Krankenhaus gezielt erforderlich?",
    "options": {
      "A": "Nach jedem einzelnen Handgriff am Bett des Patienten durch das gesamte Personal der Station",
      "B": "Im Rahmen einer Jahresinspektion durch die zuständige Behörde im Frühjahr",
      "C": "Bei einem angekündigten Besuch des Gesundheitsamts auf der Station",
      "D": "Bei sichtbarer Kontamination mit Blut oder Körperflüssigkeiten und bei Ausbrüchen"
    },
    "answer": "D",
    "explanation": "Eine gezielte Desinfektion ist bei sichtbarer Kontamination, Ausbrüchen, bestimmten Erregern und in Risikobereichen erforderlich. Die tägliche Reinigung wird ansonsten routinemäßig durchgeführt.",
    "id": 995
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Wer koordiniert die Maßnahmen bei einem Ausbruch von nosokomialen Infektionen?",
    "options": {
      "A": "Die Ärztekammer allein",
      "B": "Die Krankenkasse des Patienten",
      "C": "Das Hygieneteam der Klinik gemeinsam mit dem Gesundheitsamt",
      "D": "Die Verwaltung des Hauses ohne ärztliche Beteiligung"
    },
    "answer": "C",
    "explanation": "Beim Ausbruch arbeiten Hygieneteam, Krankenhaushygieniker und Gesundheitsamt zusammen, ordnen Isolierung, Screening und Desinfektion an und melden den Ausbruch.",
    "id": 996
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Aussage zur Sterilisation von Medizinprodukten trifft zu?",
    "options": {
      "A": "Die Sterilisation erfolgt durch Wischdesinfektion mit alkoholischem Präparat und Einwirkzeit",
      "B": "Das Verfahren ist nicht überprüfbar und wird nach Sichtkontrolle freigegeben",
      "C": "Die Lagerung von Sterilgut unterliegt keiner Verfallsregel nach der Verpackung",
      "D": "Die Dampfsterilisation ist validiert, jede Charge wird dokumentiert freigegeben"
    },
    "answer": "D",
    "explanation": "Sterilisationsverfahren sind validiert, und jede Charge wird dokumentiert freigegeben. Die Sterilbarriere des Verpackungsmaterials und die Lagerung bestimmen die Haltbarkeit.",
    "id": 997
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme gehört zur Prävention von beatmungsassoziierten Pneumonien?",
    "options": {
      "A": "Flachlagerung des Patienten mit regelmäßigem Wechsel der Beatmungsschläuche",
      "B": "Verzicht auf Händedesinfektion bei geschlossener Absaugung des Patienten",
      "C": "Oberkörperhochlagerung, Mundpflege und tägliche Sedierungspause",
      "D": "Routinemäßige Antibiotikagabe über die gesamte Dauer der Beatmung"
    },
    "answer": "C",
    "explanation": "Bei beatmeten Patienten senken Oberkörperhochlagerung von 30 bis 45 Grad, Mundpflege und tägliche Sedierungspausen das Pneumonierisiko. Routinemäßige Antibiotikagabe führt zu Resistenzen.",
    "id": 998
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Impfung wird für Beschäftigte im Gesundheitsdienst jährlich empfohlen?",
    "options": {
      "A": "Gelbfieber-Impfung",
      "B": "Influenza-Impfung",
      "C": "Tollwut-Impfung",
      "D": "Cholera-Impfung"
    },
    "answer": "B",
    "explanation": "Beschäftigte im Gesundheitsdienst sollen sich jährlich gegen Influenza impfen lassen, um sich und Patienten zu schützen. Die anderen Impfungen werden nur bei besonderer Exposition oder Reise empfohlen.",
    "id": 999
  },
  {
    "domain": "hygiene_infektionsschutzrecht",
    "question": "Welche Maßnahme ist bei der Entsorgung von Abfällen aus der Patientenversorgung vorgesehen?",
    "options": {
      "A": "Entsorgung im Hausmüll ohne Trennung, wenn ohne sichtbare Flüssigkeit und ohne Tropfen",
      "B": "Verbrennen der Abfälle auf der Station im Abfallbehälter",
      "C": "Weitergabe an Angehörige zur Entsorgung außerhalb der Einrichtung",
      "D": "Getrennte Sammlung nach Abfallschlüssel, spitze Gegenstände in durchstichsicheren Behältern"
    },
    "answer": "D",
    "explanation": "Abfälle aus Gesundheitseinrichtungen werden nach Abfallschlüssel getrennt gesammelt. Spitze Gegenstände kommen in durchstichsichere Behälter, besonders infektiöse Abfälle werden in geschlossenen Behältern entsorgt.",
    "id": 1000
  }
];
