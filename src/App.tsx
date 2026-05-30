import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Home from './pages/Home';
import ModuleListPage from './pages/ModuleListPage';
import StatisticsPage from './pages/StatisticsPage';
import AchievementsPage from './pages/AchievementsPage';
// Diese Seite zeigt Details zu einem einzelnen Modul.
import ModuleDetailPage from './pages/ModuleDetailPage';
// Diese Seite zeigt später die Lernrunde für ein Modul.
import TrainingPage from './pages/TrainingPage';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/home">
          <Home />
        </Route>

        <Route exact path="/modules">
          <ModuleListPage />
        </Route>

        {/* Diese Route öffnet die Detailseite für ein einzelnes Modul. */}
        <Route exact path="/modules/:moduleId">
          <ModuleDetailPage />
        </Route>

        {/* Diese Route öffnet die Trainingsseite für ein Modul. */}
        <Route exact path="/training/:moduleId">
          <TrainingPage />
        </Route>

        <Route exact path="/statistics">
          <StatisticsPage />
        </Route>

        <Route exact path="/achievements">
          <AchievementsPage />
        </Route>

        <Route exact path="/">
          <Redirect to="/home" />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;