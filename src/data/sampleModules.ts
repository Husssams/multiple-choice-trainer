// Wir importieren den Typ TrainingModule.
// Dadurch weiß TypeScript, wie ein Modul aufgebaut sein muss.
import { TrainingModule } from '../models/trainingModule';

// Diese Liste enthält Beispielmodule für den ersten Prototyp.
// Später kommen diese Daten aus einem Repository oder vom Server.
export const sampleModules: TrainingModule[] = [
  {
    // Eindeutige ID des Moduls.
    id: 'databases',

    // Name, der in der App angezeigt wird.
    title: 'Datenbanken',

    // Kurze Beschreibung für die Detailseite.
    description: 'Grundlagen zu SQL, Tabellen und Datenbankabfragen.',
  },
  {
    // Eindeutige ID des Moduls.
    id: 'java',

    // Name, der in der App angezeigt wird.
    title: 'Java',

    // Kurze Beschreibung für die Detailseite.
    description: 'Grundlagen zu Java, Klassen, Datentypen und Kontrollstrukturen.',
  },
  {
    // Eindeutige ID des Moduls.
    id: 'python',

    // Name, der in der App angezeigt wird.
    title: 'Python',

    // Kurze Beschreibung für die Detailseite.
    description: 'Grundlagen zu Python, Syntax, Listen und Funktionen.',
  },
];