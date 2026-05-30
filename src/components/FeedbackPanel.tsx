// Wir importieren Ionic-Bausteine für eine Liste.
import {
  IonItem,
  IonLabel,
  IonList,
} from '@ionic/react';

// Wir importieren den Typ Question.
import { Question } from '../models/question';

// Dieser Typ beschreibt das Ergebnis nach dem Prüfen.
type AnswerResult = 'correct' | 'wrong' | undefined;

// Das sind die Daten, die FeedbackPanel von außen bekommt.
interface FeedbackPanelProps {
  // Die aktuelle Frage.
  question: Question;

  // Das Ergebnis der geprüften Antwort.
  answerResult: AnswerResult;
}

// Diese Komponente zeigt das Feedback nach dem Prüfen.
const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  question,
  answerResult,
}) => {
  // Wenn noch nicht geprüft wurde, zeigen wir nichts.
  if (answerResult === undefined) {
    return null;
  }

  // Wenn die Antwort richtig war, zeigen wir eine einfache Meldung.
  if (answerResult === 'correct') {
    return (
      <p>Richtig!</p>
    );
  }

  // Wenn die Antwort falsch war, zeigen wir richtige Antworten und Erklärung.
  return (
    <div>
      {/* Kurzes Feedback für den Nutzer. */}
      <p>Falsch.</p>

      {/* Überschrift für die richtige Lösung. */}
      <h2>Richtige Antworten:</h2>

      {/* Liste mit allen richtigen Antworten. */}
      <IonList>
        {question.answerOptions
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

      {/* Hier steht die Erklärung aus den Fragedaten. */}
      <p>{question.explanation}</p>
    </div>
  );
};

// Dadurch kann TrainingPage diese Komponente benutzen.
export default FeedbackPanel;