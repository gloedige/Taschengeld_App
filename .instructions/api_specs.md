# API-Spezifikation: Taschengeld-App

**Stand:** 14. Dezember 2026  
**Status:** Vorläufige Anforderungen; noch kein vereinbarter oder implementierter REST-Vertrag.

## Geltungsbereich

Der erste Angular-Prototyp verwendet ausschließlich `localStorage` und stellt keine Backend-API bereit. In einem späteren Epic soll ein Python-Backend mit Django REST Framework und PostgreSQL eine REST-API für die gemeinsame Datenhaltung bereitstellen. API- und SPA-Routen sind getrennt zu planen.

Diese Datei ist die zentrale Stelle für die später vereinbarten API-Verträge. Konkrete Pfade, HTTP-Methoden, JSON-Schemas und Statuscodes sind noch nicht beschlossen und dürfen nicht als implementiert oder verbindlich angenommen werden.

## Bestätigte fachliche Anforderungen

### Kinder

- Kinder werden in einer gemeinsamen Übersicht angezeigt und können verwaltet werden.
- Ein Kind besitzt eine eindeutige ID; darüber wird seine Einzelansicht aufgerufen und sein Datenbestand zugeordnet.
- Weitere Kinderfelder und konkrete Verwaltungsoperationen sind noch festzulegen.

### Buchungen und Kontostand

- Eine Buchung gehört zu einem Kind und besitzt eine eindeutige Buchungs-ID.
- Fachliche Felder: Betrag, Betreff, Erstellungsdatum und Änderungsdatum. Alle Felder müssen validiert werden.
- Die Datumsfelder sind vorbelegt und manuell bearbeitbar; bei Änderungen wird das Änderungsdatum aktualisiert. Der genaue Vorrang manueller Eingaben ist offen.
- Ein- und Auszahlungen werden manuell erfasst. Der Kontostand wird aus den Buchungen berechnet und darf negativ sein.
- Buchungen werden angezeigt, angelegt, über ihre Detailansicht bearbeitet und gelöscht.

## Ansichten und Schnittstellengrenze

Die gewünschte SPA-Navigation lautet **Übersicht → Kind anhand seiner ID → Buchung anhand ihrer ID**. Die ursprünglich beispielhaft genannte verschachtelte Struktur unter `/api/uebersicht/` ist damit nicht als endgültiger API-Pfad festgelegt. Die konkreten SPA-Routen und REST-Ressourcen werden getrennt entworfen.

Für die spätere API müssen mindestens die benötigten Zugriffe auf Kinder, zugehörige Buchungen und berechnete Salden spezifiziert werden. Welche Ressource welchen Wert liefert, ist offen.

## Zugriff und Betrieb

- Die erste gemeinsame Backend-Version ist zunächst ohne Login und ausschließlich für ein vertrauenswürdiges privates Heimnetz vorgesehen. Alle erreichbaren Nutzer können dann auf freigegebene Funktionen zugreifen; das ist kein Zugriffsschutz.
- Login und serverseitige Autorisierung folgen später. Eltern verwalten ihre Konten dann über das integrierte Django-Admin; ein eigener Verwaltungsendpunkt ist nicht beschlossen.
- Keine Freigabe ins Internet ohne gesondertes Sicherheitskonzept.

## Vor der Backend-Implementierung festzulegen

1. Ressourcen, URL-Struktur, HTTP-Methoden und API-Versionierung.
2. Felder und Formate für Kinder, Buchungen und Salden einschließlich ID-Typen und Kindzuordnung.
3. Darstellung der Geldbeträge und Ein-/Auszahlungen, Grenzwerte sowie konkrete Validierungsregeln.
4. Datumsformat, Zeitzone, Vorbelegung und Verhalten bei manueller Änderung des Änderungsdatums.
5. Request-/Response-Beispiele, Statuscodes, Fehlerformat und Verhalten bei fehlenden oder ungültigen Daten.
6. Regeln für Korrektur, Löschen, mögliche Änderungshistorie und gleichzeitige Bearbeitung.
7. Authentifizierung, Autorisierung, Sitzungsschutz und CSRF für das spätere Login-Epic.
8. Testfälle und Änderungen am Vertrag für Frontend und Backend.

Die Produktreihenfolge und Entscheidungen stehen in [plan.md](plan.md).
