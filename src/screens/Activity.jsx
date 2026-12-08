import SongScreen from './SongScreen.jsx';
import EchoScreen from './EchoScreen.jsx';
import GroupsScreen from './GroupsScreen.jsx';
import RhythmScreen from './RhythmScreen.jsx';
import FingersScreen from './FingersScreen.jsx';
import HighLowScreen from './HighLowScreen.jsx';
import { songById } from '../config/songs.js';

/** Renders one activity by id ("echo", "song:mary", …). onDone(stars) when finished. */
export default function Activity({ id, onDone, onHome }) {
  const props = { onDone, onHome };
  if (id.startsWith('song:')) {
    const song = songById(id.slice(5));
    return song ? <SongScreen song={song} {...props} /> : null;
  }
  switch (id) {
    case 'echo': return <EchoScreen {...props} />;
    case 'groups': return <GroupsScreen kind="groups" {...props} />;
    case 'findc': return <GroupsScreen kind="findc" {...props} />;
    case 'rhythm': return <RhythmScreen {...props} />;
    case 'fingers': return <FingersScreen {...props} />;
    case 'highlow': return <HighLowScreen {...props} />;
    default: return null;
  }
}

export const ACTIVITY_IDS = ['echo', 'groups', 'findc', 'rhythm', 'fingers', 'highlow'];
