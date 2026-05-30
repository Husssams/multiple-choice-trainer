// Wir brauchen useState, um die ausgewählten Antworten zu speichern.
import { useState } from 'react';

// Wir importieren Ionic-Bausteine für Seite, Liste, Button und Checkboxen.
import {
  IonButton,
  IonCheckbox,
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

// Diese Komponente zeigt die Lernrunde.
const TrainingPage: React.FC = () => {
  // Wir lesen moduleId aus der URL.
  const { moduleId } = useParams<TrainingPageParams>();

  // selectedAnswerIds speichert die IDs der Antworten, die der Nutzer ausgewählt hat.
  const [selectedAnswerIds, setSelectedAnswerIds] = useState<string[]>([]);

  // Wir suchen alle Fragen, die zu diesem Modul gehören.
  const moduleQuestions = sampleQuestions.filter(
    (question) => question.moduleId === moduleId
  );

  // Wir nehmen erstmal nur die erste Frage.
  const currentQuestion = moduleQuestions[0];

  // Diese Funktion wird ausgeführt, wenn der Nutzer eine Checkbox anklickt.
  const handleAnswerSelection = (answerId: string, checked: boolean) => {
    // Wenn die Checkbox aktiviert wurde, fügen wir die Antwort-ID zur Liste hinzu.
    if (checked) {
      setSelectedAnswerIds([...selectedAnswerIds, answerId]);
      return;
    }

    // Wenn die Checkbox deaktiviert wurde, entfernen wir die Antwort-ID aus der Liste.
    setSelectedAnswerIds(
      selectedAnswerIds.filter((selectedAnswerId) => selectedAnswerId !== answerId)
    );
  };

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
            // Jede Antwort wird als Listenelement mit Checkbox angezeigt.
            <IonItem key={answerOption.id}>
              {/* Diese Checkbox kann vom Nutzer ausgewählt werden. */}
              <IonCheckbox
                checked={selectedAnswerIds.includes(answerOption.id)}
                onIonChange={(event) =>
                  handleAnswerSelection(answerOption.id, event.detail.checked)
                }
              >
                {answerOption.text}
              </IonCheckbox>
            </IonItem>
          ))}
        </IonList>

        {/* Hier zeigen wir nur zum Test, welche Antworten gerade ausgewählt sind. */}
        <p>Ausgewählte Antworten: {selectedAnswerIds.length}</p>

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