# Projektplanung: Taschengeld-App

**Stand:** 14. Dezember 2026  
**Status:** Planung. Die Umsetzung erfolgt eigenständig durch den Projekteigentümer.

## Ziel

Eine Single-Page-Application für Eltern zur Verwaltung des Taschengelds mehrerer Kinder. Die Anwendung soll schrittweise entstehen und zunächst schnell nutzbar sein. Später wird sie im privaten Heimnetz auf einem Synology-NAS betrieben und speichert Daten gemeinsam in einer Datenbank.

## Festgehaltene Entscheidungen

### Technik und Betrieb

- Frontend: Angular und TypeScript als SPA.
- Zuerst ein Prototyp ohne Backend mit Speicherung im `localStorage` des Browsers.
- Später: Python, Django REST Framework, PostgreSQL und eine REST-API.
- Zielsystem: Synology DS224+ mit Container Manager und Docker Compose.
- Nutzung zunächst ausschließlich im privaten Heimnetz; kein Login im Prototyp oder in der ersten gemeinsamen Backend-Version.
- Login folgt später. Eltern verwalten Benutzerkonten über das integrierte Django-Admin.
- Eine Übernahme der Prototypdaten in die spätere Datenbank ist nicht erforderlich; ein Neustart mit leerem Datenbestand ist akzeptabel.
- SPA- und REST-API-Routen werden getrennt geplant. Die API-Anforderungen stehen in [api_specs.md](api_specs.md).

**Sicherheit:** Ohne Login können andere Personen im erreichbaren Netz Daten lesen und ändern. Ein privates Heimnetz allein ist kein Zugriffsschutz. Keine Internetfreigabe oder Portweiterleitung ohne gesondertes Sicherheitskonzept.

**Lokale Daten:** `localStorage` ist an Browser, Gerät und Origin gebunden. Auch beim Hosting auf dem NAS liegen diese Daten im jeweiligen Browser. Andere Geräte sehen sie nicht; sie können beim Löschen von Browserdaten verloren gehen. Sie sind kein NAS-Backup.

### Fachlichkeit und Bedienung

- Kinder verwalten und in einer gemeinsamen Übersicht anzeigen.
- Navigation: Übersicht → einfache Einzelansicht eines Kindes → Detailansicht einer Buchung. Kind und Buchung werden jeweils über eine eindeutige ID angesprochen.
- Manuelle Ein- und Auszahlungen erfassen. Der Kontostand ergibt sich aus den Buchungen und darf negativ sein.
- Buchungen über ihre Detailansicht korrigieren und löschen.
- Buchungsfelder: Betrag, Betreff, Erstellungsdatum und Änderungsdatum. Alle Felder werden validiert. Jede Buchung gehört zu einem Kind und hat eine eindeutige ID.
- Erstellungs- und Änderungsdatum werden beim Anlegen vorbelegt und bleiben manuell bearbeitbar. Bei Änderungen wird das Änderungsdatum aktualisiert und bleibt bearbeitbar; der genaue Vorrang manueller Eingaben ist noch zu klären.
- Die erste Version enthält bereits einfache Kind- und Buchungsdetailansichten. Erweiterte Kindansichten und Balkencharts kommen später.

## Epics

### Epic 1: Lokaler Prototyp

**Ziel:** Die grundlegende Taschengeldverwaltung funktioniert ohne Backend in einem Browser.

- Übersicht und Kinderverwaltung sowie einfache Kind- und Buchungsdetailansichten.
- Buchungen anlegen, anzeigen, über das Detail bearbeiten und löschen; Saldo aus Buchungen berechnen.
- Felder validieren und Daten lokal speichern. Die Datenhaltung möglichst so kapseln, dass später eine API angebunden werden kann.
- Technischer Vorschlag: Geldbeträge in ganzen Cent darstellen, um Rundungsfehler zu vermeiden. Die konkrete Darstellung von Ein- und Auszahlungen ist noch offen.

**Abnahme:** Ein Kind und Buchungen lassen sich anlegen, nach Neuladen anzeigen und über das Detail ändern oder löschen. Der Saldo ist centgenau und darf negativ sein. Ungültige Eingaben und nicht verfügbarer Speicher werden behandelt.

### Epic 2: Bereitstellung auf dem NAS

**Ziel:** Die SPA ist im privaten Heimnetz über das NAS aufrufbar.

- Kompatibilität der Container-Images und Compose-Funktionen mit dem NAS prüfen.
- Angular-Produktionsbuild als statische SPA per Docker Compose bereitstellen; auch direkt aufgerufene und neu geladene SPA-Routen unterstützen.
- Start, Aktualisierung und Neustart dokumentieren; keine Internetfreigabe einrichten.

**Abnahme:** Übersicht und Detailrouten sind im Heimnetz erreichbar und funktionieren nach Neuladen sowie Containerneustart. Die Daten verbleiben im jeweiligen Browser.

### Epic 3: Gemeinsame Datenhaltung und REST-API

**Ziel:** Mehrere Browser verwenden denselben auf dem NAS gespeicherten Datenbestand.

- Vorab Ressourcen, Endpunkte, Datenformate, Validierung und Fehlerverhalten in [api_specs.md](api_specs.md) festlegen.
- DRF-Backend, PostgreSQL, Datenbankmigrationen und Docker-Compose-Dienste ergänzen; Angular an die API anbinden.
- Persistente Datenbankablage sowie Backup und Wiederherstellung vorsehen. Zugangsdaten nicht im Quellcode ablegen.
- Keine Migration der Prototypdaten erforderlich. Bis Epic 4 bleibt der Zugriff ohne Login auf das vertrauenswürdige Heimnetz begrenzt.

**Abnahme:** Zwei Browser sehen denselben Datenbestand. Änderungen überstehen Containerneustarts. Datenbankmigrationen, Wiederherstellung aus einem Backup sowie API-Vertrag und Validierungen sind geprüft.

### Epic 4: Login und Benutzerverwaltung

**Ziel:** Zugriff auf Anwendung und API ist auf berechtigte Eltern beschränkt.

- Authentifizierung und serverseitige Autorisierung einschließlich Schutz der API einführen.
- Elternkonten über das integrierte Django-Admin verwalten. Ob ein eigenes Admin-Panel darüber hinaus benötigt wird, bleibt offen.
- Sitzungs-, CSRF- und Berechtigungskonzept vor Umsetzung festlegen.

**Abnahme:** Nicht angemeldete oder nicht berechtigte Personen können geschützte Daten und Funktionen nicht verwenden; Anmeldung, Abmeldung und Kontoverwaltung sind geprüft.

### Epic 5: Erweiterte Ansichten und Auswertungen

**Ziel:** Die App nach Bedarf ausbauen, ohne den frühen Produktstart zu verzögern.

- Kindansichten erweitern und ein Balkendiagramm ergänzen.
- Weitere Administrationsfunktionen nur nach gesonderter Entscheidung aufnehmen.

**Abnahme:** Inhalte, Diagrammdaten und Bedienung sind vor Umsetzung konkretisiert und anhand dieser Festlegungen geprüft.

## Abhängigkeiten und Reihenfolge

1. Für den Prototyp zunächst die notwendigen Datenmodell- und Validierungsfragen klären.
2. NAS-Kompatibilität kann parallel untersucht werden; die Bereitstellung setzt einen lauffähigen Frontend-Build voraus.
3. Für das Backend zuerst den REST-Vertrag festlegen, anschließend Backend und Frontend-Anbindung umsetzen und integrieren.
4. Login baut auf dem Backend auf; spätere Ansichten und Diagramme werden fachlich priorisiert.
5. Konkrete Framework-, Laufzeit- und Image-Versionen vor der Umsetzung anhand ihrer Unterstützung und NAS-Kompatibilität auswählen.

## Wayfinder: offene Entscheidungsfragen

Die folgenden Fragen sind ein vorläufiger Entscheidungsindex nach [wayfinder.md](wayfinder.md), **noch keine angelegte Wayfinder-Map und keine bestehenden Tracker-Tickets**. Entscheidungen werden zentral hier festgehalten. Für eine vollständige Wayfinder-Map mit lokalen Tickets muss der lokale Tracker eingerichtet beziehungsweise seine Konvention geprüft werden; der Wayfinder verweist dazu auf `/setup-matt-pocock-skills`.

| Entscheidungsfrage | Abhängigkeit |
| --- | --- |
| Welche Felder benötigt ein Kind, und welche konkreten Validierungsregeln gelten? Wie werden Ein- und Auszahlungen dargestellt? | Keine |
| Welches Datumsformat und welche Zeitzone gelten, und was passiert bei manueller Änderung des Änderungsdatums? | Datenmodell und Validierung |
| Welche Regeln gelten für Korrektur und Löschen, insbesondere für eine eventuelle Änderungshistorie? | Datenmodell und Validierung |
| Welche Container-Images und Compose-Funktionen sind auf dem konkreten NAS unterstützt? | Keine; Recherche |
| Welche REST-Ressourcen, URLs, Schemas, Fehler und Regeln für gleichzeitige Änderungen werden vereinbart? | Datenmodell und Validierung |
| Wie funktionieren Anmeldung, Berechtigungen und sicherer Zugriff auf Django-Admin? | Backend- und Sicherheitskonzept |
| Welche Daten und Zeiträume soll das Balkendiagramm darstellen? | Datenmodell |

### Noch nicht genauer spezifiziert

Umfang erweiterter Kindansichten, zusätzliche Administrationsfunktionen und die Gestaltung späterer Auswertungen. Sobald daraus präzise Fragen werden, können sie als Entscheidungstickets aufgenommen werden.

### Außerhalb des aktuellen Gesamtziels

Eine öffentliche Internetfreigabe ist nicht vorgesehen; dafür wäre ein gesondertes Sicherheits- und Betriebskonzept erforderlich. Backend, Login und Diagramme sind nicht Teil des ersten Prototyps, gehören aber weiterhin zum Gesamtprojekt.
