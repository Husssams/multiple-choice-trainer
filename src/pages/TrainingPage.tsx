// Wir brauchen useState, um ausgewählte Antworten und das Ergebnis zu speichern.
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

// Dieser Typ beschreibt das Ergebnis nach dem Prüfen.
type AnswerResult = 'correct' | 'wrong' | undefined;

// Diese Komponente zeigt die Lernrunde.
const TrainingPage: React.FC = () => {
  // Wir lesen moduleId aus der URL.
  const { moduleId } = useParams<TrainingPageParams>();

  // selectedAnswerIds speichert die IDs der Antworten, die der Nutzer ausgewählt hat.
  const [selectedAnswerIds, setSelectedAnswerIds] = useState<string[]>([]);

  // answerResult speichert, ob die Antwort richtig oder falsch war.
  const [answerResult, setAnswerResult] = useState<AnswerResult>(undefined);

  // Wir suchen alle Fragen, die zu diesem Modul gehören.
  const moduleQuestions = sampleQuestions.filter(
    (question) => question.moduleId === moduleId
  );

  // Wir nehmen erstmal nur die erste Frage.
  const currentQuestion = moduleQuestions[0];

  // Diese Funktion wird ausgeführt, wenn der Nutzer eine Checkbox anklickt.
  const handleAnswerSelection = (answerId: string, checked: boolean) => {
    // Wenn schon geprüft wurde, soll man die Auswahl erstmal nicht mehr ändern.
    if (answerResult !== undefined) {
      return;
    }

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

  // Diese Funktion prüft, ob die ausgewählten Antworten richtig sind.
  const handleCheckAnswer = () => {
    // Falls keine Frage existiert, machen wir nichts.
    if (!currentQuestion) {
      return;
    }

    // Wir holen alle richtigen Antwort-IDs.
    const correctAnswerIds = currentQuestion.answerOptions
      .filter((answerOption) => answerOption.isCorrect)
      .map((answerOption) => answerOption.id);

    // Anzahl der ausgewählten Antworten muss gleich sein.
    const hasCorrectCount = selectedAnswerIds.length === correctAnswerIds.length;

    // Jede ausgewählte Antwort muss in den richtigen Antworten enthalten sein.
    const hasOnlyCorrectAnswers = selectedAnswerIds.every((selectedAnswerId) =>
      correctAnswerIds.includes(selectedAnswerId)
    );

    // Nur wenn beides stimmt, ist die Antwort komplett richtig.
    if (hasCorrectCount && hasOnlyCorrectAnswers) {
      setAnswerResult('correct');
      return;
    }

    // Sonst ist die Antwort falsch.
    setAnswerResult('wrong');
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

        {/* Dieser Button prüft die Antwort. */}
        <IonButton
          expand="block"
          onClick={handleCheckAnswer}
          disabled={selectedAnswerIds.length === 0 || answerResult !== undefined}
        >
          Antwort prüfen
        </IonButton>

        {/* Wenn die Antwort richtig war, zeigen wir diesen Text. */}
        {answerResult === 'correct' && (
          <p>Richtig!</p>
        )}

        {/* Wenn die Antwort falsch war, zeigen wir die richtigen Antworten und die Erklärung. */}
        {answerResult === 'wrong' && (
          <div>
            {/* Kurzes Feedback für den Nutzer. */}
            <p>Falsch.</p>

            {/* Überschrift für die richtige Lösung. */}
            <h2>Richtige Antworten:</h2>

            {/* Liste mit allen richtigen Antworten. */}
            <IonList>
              {currentQuestion.answerOptions
                .filter((answerOption) => answerOption.isCorrect)
                .map((answerOption) => (
                  // Jede richtige Antwort wird als Listenelement angezeigt.
                  <IonItem key={answerOption.id}>
                    <IonLabel>{answerOption.text}</IonLabel>
                  </IonItem>
                ))}
            </IonList>

            {/* Erklärung zur Frage. */}
            <h2>Erklärung:</h2>

            {/* Hier steht die Erklärung aus sampleQuestions.ts. */}
            <p>{currentQuestion.explanation}</p>
          </div>
        )}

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