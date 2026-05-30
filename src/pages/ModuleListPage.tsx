import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

const ModuleListPage: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Module</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>Module anzeigen</h1>
        <p>Hier werden später die importierten Trainingsmodule angezeigt.</p>
      </IonContent>
    </IonPage>
  );
};

export default ModuleListPage;