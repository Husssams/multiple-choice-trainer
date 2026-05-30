// Wir importieren Ionic-Bausteine für eine Seite und eine Liste.
import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

// Wir importieren unsere Beispielmodule.
import { sampleModules } from '../data/sampleModules';

// Diese Komponente zeigt die Seite "Module anzeigen".
const ModuleListPage: React.FC = () => {
  return (
    // IonPage ist der Container für eine ganze Ionic-Seite.
    <IonPage>
      {/* Obere Leiste der Seite. */}
      <IonHeader>
        <IonToolbar>
          <IonTitle>Module</IonTitle>
        </IonToolbar>
      </IonHeader>

      {/* Hauptinhalt der Seite. */}
      <IonContent className="ion-padding">
        <h1>Module anzeigen</h1>

        {/* Wenn keine Module vorhanden sind, zeigen wir einen Hinweis. */}
        {sampleModules.length === 0 && (
          <p>Keine Module vorhanden.</p>
        )}

        {/* Wenn Module vorhanden sind, zeigen wir eine Liste. */}
        {sampleModules.length > 0 && (
          <IonList>
            {/* Wir gehen durch alle Module und erzeugen für jedes Modul ein Listenelement. */}
            {sampleModules.map((module) => (
              // key hilft React, Listenelemente eindeutig zu erkennen.
              <IonItem key={module.id}>
                <IonLabel>
                  {/* Titel des Moduls. */}
                  <h2>{module.title}</h2>

                  {/* Beschreibung des Moduls. */}
                  <p>{module.description}</p>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

// Dadurch kann App.tsx diese Seite anzeigen.
export default ModuleListPage;