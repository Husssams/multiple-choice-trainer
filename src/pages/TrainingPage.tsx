// Wir importieren Ionic-Bausteine für eine Seite und eine Liste.
import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

// Wir brauchen useParams, um die Modul-ID aus der URL zu lesen.
import { useParams } from 'react-router-dom';

// Wir importieren unsere Beispielfragen.
import { sampleQuestions } from '../data/sampleQuestions';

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

  // Wir suchen alle Fragen, die zu diesem Modul gehören.
  const moduleQuestions = sampleQuestions.filter(
    (question) => question.moduleId === moduleId
  );

  // Wir nehmen erstmal nur die erste Frage.
  const currentQuestion = moduleQuestions[0];

  // Wenn es keine Frage für dieses Modul gibt, zeigen wir einen Hinweis.
  if (!currentQuestion) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle>Training</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          <h1>Keine Fragen vorhanden</h1>

          <p>Für dieses Modul gibt es noch keine Fragen.</p>

          <IonButton expand="block" fill="outline" routerLink="/modules">
            Zurück zur Modulübersicht
          </IonButton>
        </IonContent>
      </IonPage>
    );
  }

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
        {/* Wir zeigen, für welches Modul das Training läuft. */}
        <p>Modul: {moduleId}</p>

        {/* Hier steht die aktuelle Frage. */}
        <h1>{currentQuestion.text}</h1>

        {/* Hier zeigen wir alle Antwortmöglichkeiten. */}
        <IonList>
          {currentQuestion.answerOptions.map((answerOption) => (
            // Jede Antwort wird als Listenelement angezeigt.
            <IonItem key={answerOption.id}>
              <IonLabel>{answerOption.text}</IonLabel>
            </IonItem>
          ))}
        </IonList>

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