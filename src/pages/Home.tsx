// Wir importieren Ionic-Bausteine für eine App-Seite.
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

// Wir importieren die CSS-Datei dieser Seite.
import './Home.css';

// Diese Funktion beschreibt die Startseite der App.
const Home: React.FC = () => {
  return (
    // IonPage ist der äußere Container für eine Ionic-Seite.
    <IonPage>
      {/* IonHeader ist der obere Bereich der Seite. */}
      <IonHeader>
        {/* IonToolbar ist die Leiste oben. */}
        <IonToolbar>
          {/* IonTitle zeigt den Titel in der oberen Leiste. */}
          <IonTitle>Multiple Choice Trainer</IonTitle>
        </IonToolbar>
      </IonHeader>

      {/* IonContent ist der sichtbare Hauptbereich der Seite. */}
      <IonContent className="ion-padding">
        {/* Überschrift auf der Startseite. */}
        <h1>Multiple Choice Trainer</h1>

        {/* Kurzer Text, damit der Nutzer versteht, was die App macht. */}
        <p>Wähle einen Bereich aus.</p>

        {/* Dieser Button öffnet später die Modulübersicht. */}
        <IonButton expand="block" routerLink="/modules">
          Module anzeigen
        </IonButton>

        {/* Dieser Button öffnet später die Statistikseite. */}
        <IonButton expand="block" routerLink="/statistics">
          Statistiken
        </IonButton>

        {/* Dieser Button öffnet später die Achievements-Seite. */}
        <IonButton expand="block" routerLink="/achievements">
          Achievements
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

// Dadurch kann App.tsx diese Seite importieren und anzeigen.
export default Home;