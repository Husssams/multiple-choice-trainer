import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

const StatisticsPage: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Statistiken</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>Statistiken</h1>
        <p>Hier werden später die Lernstatistiken angezeigt.</p>
      </IonContent>
    </IonPage>
  );
};

export default StatisticsPage;