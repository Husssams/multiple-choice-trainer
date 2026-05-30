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

// Wir importieren die Beispielmodule.
import { sampleModules } from '../data/sampleModules';

// Das ist die Form der URL-Parameter.
// Beispiel: /modules/databases
interface ModuleDetailPageParams {
  // moduleId ist die ID aus der URL.
  moduleId: string;
}

// Diese Komponente zeigt Details zu einem Modul.
const ModuleDetailPage: React.FC = () => {
  // Wir lesen moduleId aus der URL.
  const { moduleId } = useParams<ModuleDetailPageParams>();

  // Wir suchen das passende Modul in den Beispieldaten.
  const module = sampleModules.find((item) => item.id === moduleId);

  // Wenn kein Modul gefunden wurde, zeigen wir eine einfache Fehlermeldung.
  if (!module) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle>Modul nicht gefunden</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          <h1>Modul nicht gefunden</h1>
          <p>Dieses Modul existiert nicht.</p>

          <IonButton routerLink="/modules">
            Zurück zur Modulübersicht
          </IonButton>
        </IonContent>
      </IonPage>
    );
  }

  // Wenn das Modul gefunden wurde, zeigen wir die Details.
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{module.title}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>{module.title}</h1>

        <p>{module.description}</p>

        /* Dieser Button öffnet die Trainingsseite für dieses Modul. */
        <IonButton expand="block" routerLink={`/training/${module.id}`}>
          Lernen starten
        </IonButton>

        <IonButton expand="block" fill="outline" routerLink="/modules">
          Zurück
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default ModuleDetailPage;