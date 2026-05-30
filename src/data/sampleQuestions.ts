// Wir importieren den Typ Question.
// Dadurch weiß TypeScript, wie eine Frage aufgebaut sein muss.
import { Question } from '../models/question';

// Diese Liste enthält Beispielfragen für den ersten Prototyp.
// Später kommen diese Fragen aus einem Repository oder vom Server.
export const sampleQuestions: Question[] = [
  {
    // Eindeutige ID der Frage.
    id: 'db-question-1',

    // Diese Frage gehört zum Modul "Datenbanken".
    moduleId: 'databases',

    // Text der Frage.
    text: 'Welche SQL-Befehle gehören zur Data Manipulation Language?',

    // Antwortmöglichkeiten der Frage.
    answerOptions: [
      {
        // Eindeutige ID der Antwort.
        id: 'db-question-1-answer-1',

        // Text der Antwort.
        text: 'SELECT',

        // Diese Antwort ist richtig.
        isCorrect: true,
      },
      {
        id: 'db-question-1-answer-2',
        text: 'INSERT',
        isCorrect: true,
      },
      {
        id: 'db-question-1-answer-3',
        text: 'UPDATE',
        isCorrect: true,
      },
      {
        id: 'db-question-1-answer-4',
        text: 'CREATE TABLE',
        isCorrect: false,
      },
      {
        id: 'db-question-1-answer-5',
        text: 'DELETE',
        isCorrect: true,
      },
    ],

    // Erklärung, die später nach der Antwort angezeigt werden kann.
    explanation:
      'SELECT, INSERT, UPDATE und DELETE arbeiten mit Daten. CREATE TABLE gehört zur Data Definition Language.',
  },
  {
    id: 'java-question-1',
    moduleId: 'java',
    text: 'Welche Aussagen über Java sind richtig?',
    answerOptions: [
      {
        id: 'java-question-1-answer-1',
        text: 'Java ist objektorientiert.',
        isCorrect: true,
      },
      {
        id: 'java-question-1-answer-2',
        text: 'Java verwendet Klassen.',
        isCorrect: true,
      },
      {
        id: 'java-question-1-answer-3',
        text: 'Java-Code läuft direkt ohne JVM.',
        isCorrect: false,
      },
      {
        id: 'java-question-1-answer-4',
        text: 'Java unterstützt Vererbung.',
        isCorrect: true,
      },
    ],
    explanation:
      'Java ist objektorientiert, verwendet Klassen und unterstützt Vererbung. Java-Code läuft normalerweise auf der JVM.',
  },
  {
    id: 'python-question-1',
    moduleId: 'python',
    text: 'Welche Datentypen gibt es in Python?',
    answerOptions: [
      {
        id: 'python-question-1-answer-1',
        text: 'list',
        isCorrect: true,
      },
      {
        id: 'python-question-1-answer-2',
        text: 'dict',
        isCorrect: true,
      },
      {
        id: 'python-question-1-answer-3',
        text: 'boolean',
        isCorrect: true,
      },
      {
        id: 'python-question-1-answer-4',
        text: 'table',
        isCorrect: false,
      },
    ],
    explanation:
      'list, dict und boolean sind bekannte Python-Datentypen. table ist kein eingebauter Python-Datentyp.',
  },
];