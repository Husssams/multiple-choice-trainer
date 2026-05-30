// Wir importieren Ionic-Bausteine für eine Seite.
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

// Wir brauchen useParams, um die Modul-ID aus der URL zu lesen.
import { useParams } from 'react-router-dom';

// Das ist die Form der URL-Parameter.
// Beispiel: /training/databases
interface TrainingPageParams {
  // moduleId ist die ID des Moduls aus der URL.
  moduleId: string;
}

// Diese Komponente zeigt später die Lernrunde.
const TrainingPage: React.FC = () => {
  // Wir lesen moduleId aus der URL.
  const { moduleId } = useParams<TrainingPageParams>();

  return (
    // IonPage ist der Container für eine ganze Ionic-Seite.
    <IonPage>
      {/* Obere Leiste der Seite. */}
      <IonHeader>
        <IonToolbar>
          <IonTitle>Training</IonTitle>
        </IonToolbar>
      </IonHeader>

      {/* Hauptinhalt der Seite. */}
      <IonContent className="ion-padding">
        {/* Überschrift der Trainingsseite. */}
        <h1>Training starten</h1>

        {/* Wir zeigen erstmal nur, für welches Modul das Training gestartet wurde. */}
        <p>Training für Modul: {moduleId}</p>

        {/* Zurück zur Modulübersicht. */}
        <IonButton expand="block" fill="outline" routerLink="/modules">
          Zurück zur Modulübersicht
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

// Dadurch kann App.tsx diese Seite anzeigen.
export default TrainingPage;