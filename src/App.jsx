import { useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { AppStateProvider } from './hooks/useAppState.jsx';
import { useRoute } from './hooks/useRoute.js';
import { audio } from './audio/toneEngine.js';
import HomeScreen from './screens/HomeScreen.jsx';
import LessonScreen from './screens/LessonScreen.jsx';
import SongListScreen from './screens/SongListScreen.jsx';
import FreePlayScreen from './screens/FreePlayScreen.jsx';
import RewardScreen from './screens/RewardScreen.jsx';
import StickerBookScreen from './screens/StickerBookScreen.jsx';
import ParentScreen from './screens/parent/ParentScreen.jsx';
import Activity, { ACTIVITY_IDS } from './screens/Activity.jsx';

// iOS/Android only allow sound after a touch: wake the audio engine on the first one.
window.addEventListener('pointerdown', () => audio(), { once: true, capture: true });

function Router() {
  const [route, go] = useRoute();
  const [reward, setReward] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const { needRefresh: [needRefresh], updateServiceWorker } = useRegisterSW();
  const home = () => { setReward(null); go('home'); };

  if (reward && reward.route === route) {
    return <RewardScreen stars={reward.stars} onHome={home} onAgain={() => { setReward(null); setAttempt((a) => a + 1); }} />;
  }
  const finish = (stars) => setReward({ route, stars });

  if (route === 'lesson') return <LessonScreen onHome={home} />;
  if (route === 'songs') return <SongListScreen onPick={(id) => go(`song-${id}`)} onHome={home} />;
  if (route.startsWith('song-')) return <Activity key={`${route}-${attempt}`} id={`song:${route.slice(5)}`} onDone={finish} onHome={home} />;
  if (route === 'free') return <FreePlayScreen onHome={home} />;
  if (route === 'stickers') return <StickerBookScreen onHome={home} />;
  if (route === 'parents') return <ParentScreen onClose={home} />;
  if (ACTIVITY_IDS.includes(route)) return <Activity key={`${route}-${attempt}`} id={route} onDone={finish} onHome={home} />;
  return <HomeScreen go={go} onParents={() => go('parents')} update={needRefresh ? () => updateServiceWorker(true) : null} />;
}

export default function App() {
  return <AppStateProvider><Router /></AppStateProvider>;
}
