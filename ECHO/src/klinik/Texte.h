#pragma once

namespace klinik {

struct ZettelText { const char* titel; const char* text; };

inline const ZettelText ZETTEL[5] = {
    { "Dienstbuch, letzte Seite",
      "3:07 Uhr. Das Telefon der Zentrale klingelt wieder. Die Leitung ist seit Wochen tot, trotzdem klingelt es.\n\n"
      "Ich habe abgehoben. Es war ein Kind. Es hat gesagt, dass es sich versteckt hat und dass sie es hört, wenn es atmet.\n\n"
      "Ich habe aufgelegt. Ich hätte nicht auflegen dürfen." },
    { "Zeichnung aus dem Spielzimmer",
      "Mit Buntstift, in großen Buchstaben:\n\n"
      "SCHWESTER HANNA SIEHT NICHTS MEHR. SIE HÖRT NUR.\n"
      "WENN MAN GANZ LEISE GEHT, GEHT SIE VORBEI.\n"
      "WENN MAN RENNT, RENNT SIE AUCH.\n\n"
      "Unten steht dein Vorname." },
    { "Notiz des Chefarztes",
      "Das Haus wiederholt uns. Schritte, Türen, Stimmen, alles kommt zurück, manchmal erst nach Jahren. Ein Echo, das nicht leiser wird.\n\n"
      "Hanna hat es zuerst gehört. Sie hat die ganze Nacht nach dem Kind gesucht, dem die Stimme gehört. Seit dem Brand sucht sie blind weiter.\n\n"
      "Sie will ihm nichts tun. Aber sie weiß nicht mehr, wie man loslässt." },
    { "Zettel in der Pförtnerloge",
      "An die Nachtschicht: Aufzug geht erst wieder, wenn unten der Generator läuft. Dazu müssen alle drei Sicherungen in den Kasten.\n\n"
      "Eine liegt im OP 2, eine in der Blutbank, eine hat der Pfarrer in die Kapelle gebracht. Fragt nicht, warum.\n\n"
      "Kellerschlüssel hängt in der Verwaltung." },
    { "Blatt neben dem Telefon",
      "Wer hier anruft, ruft nicht nach draußen. Er ruft nach später.\n\n"
      "Das Kind, das 1987 niemand geholt hat, hat eine Nummer gewählt, die es noch gar nicht gab. Deine.\n\n"
      "Wenn es klingelt: nicht auflegen. Antworten." }
};

inline const char* REKORDER =
    "Band 14, Station, 3:07 Uhr. Man hört dich selbst atmen. Dann sagt deine eigene Stimme: "
    "Ich bin in der Klinik. Im Keller. Bitte komm mich holen. Und sei leise, wenn du kommst.";

inline const char* INTRO[] = {
    "3:07 Uhr. Dein Telefon klingelt.",
    "Auf dem Display steht die Nummer der Klinik St. Elias. Sie ist seit neunzehn Jahren geschlossen.",
    "Jemand flüstert: \"Bitte komm mich holen.\"",
    "Es ist deine eigene Stimme."
};

inline const char* ENDE_A[] = {
    "Der Motor springt an. Die Schranke liegt längst zerbrochen da.",
    "Im Rückspiegel gehen in der Klinik alle Fenster gleichzeitig aus.",
    "Auf dem Beifahrersitz klingelt dein Telefon.",
    "3:07 Uhr. Du kennst die Stimme.",
    "ENDE: DAS ECHO"
};

inline const char* ENDE_B[] = {
    "Schwester Hanna steht am Aufzug. Sie rennt nicht mehr.",
    "\"Du hast geantwortet\", sagt sie. Dann geht sie zurück, und das Licht geht mit ihr.",
    "Neben dir auf dem Beifahrersitz liegt eine Zeichnung aus Buntstift. Sie ist noch warm.",
    "Unten fängt ein Vogel an zu singen. Es ist 5:12 Uhr.",
    "ENDE: NACH HAUSE"
};

}
