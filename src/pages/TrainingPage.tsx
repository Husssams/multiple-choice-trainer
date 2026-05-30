// Wir brauchen useState, um Zustand in der Seite zu speichern.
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

  // currentQuestionIndex sagt, welche Frage gerade angezeigt wird.
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // selectedAnswerIds speichert die IDs der Antworten, die der Nutzer ausgewählt hat.
  const [selectedAnswerIds, setSelectedAnswerIds] = useState<string[]>([]);

  // answerResult speichert, ob die Antwort richtig oder falsch war.
  const [answerResult, setAnswerResult] = useState<AnswerResult>(undefined);

  // correctAnswerCount zählt richtige Antworten in dieser Runde.
  const [correctAnswerCount, setCorrectAnswerCount] = useState(0);

  // wrongAnswerCount zählt falsche Antworten in dieser Runde.
  const [wrongAnswerCount, setWrongAnswerCount] = useState(0);

  // Wir suchen alle Fragen, die zu diesem Modul gehören.
  const moduleQuestions = sampleQuestions.filter(
    (question) => question.moduleId === moduleId
  );

  // Wir nehmen die aktuelle Frage aus der Liste.
  const currentQuestion = moduleQuestions[currentQuestionIndex];

  // Diese Funktion wird ausgeführt, wenn der Nutzer eine Checkbox anklickt.
  const handleAnswerSelection = (answerId: string, checked: boolean) => {
    // Wenn schon geprüft wurde, soll man die Auswahl nicht mehr ändern.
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

      // Wir erhöhen die Anzahl richtiger Antworten.
      setCorrectAnswerCount(correctAnswerCount + 1);

      return;
    }

    // Sonst ist die Antwort falsch.
    setAnswerResult('wrong');

    // Wir erhöhen die Anzahl falscher Antworten.
    setWrongAnswerCount(wrongAnswerCount + 1);
  };

  // Diese Funktion geht zur nächsten Frage.
  const handleNextQuestion = () => {
    // Wir erhöhen den Index, damit die nächste Frage angezeigt wird.
    setCurrentQuestionIndex(currentQuestionIndex + 1);

    // Für die neue Frage leeren wir die ausgewählten Antworten.
    setSelectedAnswerIds([]);

    // Für die neue Frage löschen wir das alte Ergebnis.
    setAnswerResult(undefined);
  };

  // Wenn keine Frage mehr da ist, ist das Training beendet.
  if (!currentQuestion) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonTitle>Training beendet</IonTitle>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">
          <h1>Training beendet</h1>

          {/* Gesamtzahl der Fragen in dieser Lernrunde. */}
          <p>Fragen gesamt: {moduleQuestions.length}</p>

          {/* Anzahl richtiger Antworten. */}
          <p>Richtig: {correctAnswerCount}</p>

          {/* Anzahl falscher Antworten. */}
          <p>Falsch: {wrongAnswerCount}</p>

          <IonButton expand="block" routerLink="/modules">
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

        {/* Wir zeigen die aktuelle Position, zum Beispiel Frage 1 von 2. */}
        <p>
          Frage {currentQuestionIndex + 1} von {moduleQuestions.length}
        </p>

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

        {/* Hier zeigen wir nur zum Test, wie viele Antworten ausgewählt sind. */}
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

        {/* Nach dem Prüfen kann der Nutzer zur nächsten Frage gehen. */}
        {answerResult !== undefined && (
          <IonButton expand="block" onClick={handleNextQuestion}>
            Weiter
          </IonButton>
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