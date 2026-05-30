import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

const AchievementsPage: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Achievements</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>Achievements</h1>
        <p>Hier werden später erreichte und offene Achievements angezeigt.</p>
      </IonContent>
    </IonPage>
  );
};

export default AchievementsPage;