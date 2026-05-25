# Multiple Choice Trainer

Mobile Multiple-Choice-Trainer-App mit Ionic, React und Capacitor.

## Voraussetzungen

Bevor du das Projekt startest, müssen folgende Werkzeuge installiert sein:

- Node.js LTS
- npm
- Ionic CLI
- Git
- Android Studio mit Android SDK
- Java JDK

Prüfe deine Arbeitsumgebung mit:

```powershell
node --version
npm --version
ionic --version
git --version
java --version
adb version
```

## Erstes Setup nach dem Klonen

Repository klonen:

```powershell
git clone git@github.com:Husssams/multiple-choice-trainer.git
cd multiple-choice-trainer
```

Abhängigkeiten installieren:

```powershell
npm install
```

App im Browser starten:

```powershell
ionic serve
```

## Web-App bauen

```powershell
npm run build
```

Die gebaute Web-App wird im Ordner `dist` erzeugt.

## Android einrichten

Der Ordner `android` wird nicht auf GitHub hochgeladen. Er wird lokal erzeugt, wenn Android benötigt wird:

```powershell
ionic cap add android
```

Web-App mit Android synchronisieren:

```powershell
ionic cap sync android
```

Android-Projekt in Android Studio öffnen:

```powershell
ionic cap open android
```

## Projektstruktur

```text
src/
├─ components/
├─ data/
├─ hooks/
├─ models/
├─ pages/
├─ repositories/
├─ storages/
└─ theme/
```

## Nicht committen

Die folgenden Ordner werden lokal erzeugt und sollen nicht auf GitHub hochgeladen werden:

```text
node_modules/
dist/
android/
coverage/
```