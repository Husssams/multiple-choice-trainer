// Wir brauchen den Typ AnswerOption für die Antworten einer Frage.
import { AnswerOption } from './answerOption';

// Eine Frage ist eine Lernkarte im Multiple-Choice-Trainer.
export interface Question {
  // Eindeutige ID der Frage.
  id: string;

  // ID des Moduls, zu dem diese Frage gehört.
  moduleId: string;

  // Fragetext, der dem Nutzer angezeigt wird.
  text: string;

  // Antwortmöglichkeiten, normalerweise 4 bis 6 Antworten.
  answerOptions: AnswerOption[];

  // Erklärung, die nach der Antwort angezeigt werden kann.
  explanation: string;
}