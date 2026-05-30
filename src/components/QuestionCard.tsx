// Wir importieren Ionic-Bausteine für Liste, Einträge und Checkboxen.
import {
  IonCheckbox,
  IonItem,
  IonList,
} from '@ionic/react';

// Wir importieren den Typ Question.
// Dadurch weiß TypeScript, wie eine Frage aufgebaut ist.
import { Question } from '../models/question';

// Dieser Typ beschreibt, ob eine Antwort schon geprüft wurde.
type AnswerResult = 'correct' | 'wrong' | undefined;

// Das sind die Daten, die QuestionCard von außen bekommt.
interface QuestionCardProps {
  // Die Frage, die angezeigt werden soll.
  question: Question;

  // Die IDs der Antworten, die der Nutzer ausgewählt hat.
  selectedAnswerIds: string[];

  // Das Ergebnis nach dem Prüfen.
  answerResult: AnswerResult;

  // Diese Funktion wird aufgerufen, wenn der Nutzer eine Antwort auswählt.
  onAnswerSelection: (answerId: string, checked: boolean) => void;
}

// Diese Komponente zeigt eine Frage mit ihren Antwortmöglichkeiten.
const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswerIds,
  answerResult,
  onAnswerSelection,
}) => {
  return (
    <>
      {/* Hier steht der Fragetext. */}
      <h1>{question.text}</h1>

      {/* Hier zeigen wir alle Antwortmöglichkeiten. */}
      <IonList>
        {question.answerOptions.map((answerOption) => (
          // Jede Antwort wird als Listenelement mit Checkbox angezeigt.
          <IonItem key={answerOption.id}>
            {/* Diese Checkbox kann der Nutzer auswählen. */}
            <IonCheckbox
              checked={selectedAnswerIds.includes(answerOption.id)}
              disabled={answerResult !== undefined}
              onIonChange={(event) =>
                onAnswerSelection(answerOption.id, event.detail.checked)
              }
            >
              {answerOption.text}
            </IonCheckbox>
          </IonItem>
        ))}
      </IonList>
    </>
  );
};

// Dadurch kann TrainingPage diese Komponente benutzen.
export default QuestionCard;