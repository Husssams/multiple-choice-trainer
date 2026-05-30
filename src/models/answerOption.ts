// Eine Antwortmöglichkeit gehört zu einer Frage.
export interface AnswerOption {
  // Eindeutige ID der Antwort.
  id: string;

  // Text, der dem Nutzer angezeigt wird.
  text: string;

  // Gibt an, ob diese Antwort richtig ist.
  isCorrect: boolean;
}