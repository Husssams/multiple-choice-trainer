// Wir brauchen useState, um den Suchtext zu speichern.
import { useState } from 'react';

// Wir importieren Ionic-Bausteine für Seite, Liste und Suchfeld.
import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

// Wir importieren unsere Beispielmodule.
import { sampleModules } from '../data/sampleModules';

// Diese Komponente zeigt die Seite "Module anzeigen".
const ModuleListPage: React.FC = () => {
  // searchText speichert, was der Nutzer in das Suchfeld schreibt.
  const [searchText, setSearchText] = useState('');

  // Hier filtern wir die Module nach dem Suchtext.
  const filteredModules = sampleModules.filter((module) =>
    module.title.toLowerCase().includes(searchText.toLowerCase())
  );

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

        {/* Suchfeld für Module. */}
        <IonSearchbar
          value={searchText}
          placeholder="Modul suchen"
          onIonInput={(event) => setSearchText(event.detail.value ?? '')}
        />

        {/* Wenn keine Module gefunden wurden, zeigen wir einen Hinweis. */}
        {filteredModules.length === 0 && (
          <p>Keine Module gefunden.</p>
        )}

        {/* Wenn Module gefunden wurden, zeigen wir eine Liste. */}
        {filteredModules.length > 0 && (
          <IonList>
            {/* Wir gehen durch alle gefilterten Module. */}
            {filteredModules.map((module) => (
              // key hilft React, Listenelemente eindeutig zu erkennen.
              /* Wenn man auf ein Modul tippt, öffnet sich die Detailseite dieses Moduls. */
              <IonItem key={module.id} button routerLink={`/modules/${module.id}`}>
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