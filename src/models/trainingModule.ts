// Ein Trainingsmodul ist ein Themenbereich, zum Beispiel Java oder Datenbanken.
export interface TrainingModule {
  // Eindeutige ID des Moduls.
  id: string;

  // Name des Moduls.
  title: string;

  // Kurze Beschreibung des Moduls.
  description: string;
}