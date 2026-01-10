import { ClubForm } from '../components/ClubForm';
import { ClubList } from '../components/ClubList';
import { ClubsProvider } from '../context/ClubsContext';

export default function App() {
  return (
      <div className="app">
      <h1>⚽ Футбольные клубы</h1>
        <ClubsProvider>
          <ClubForm />
          <ClubList />
        </ClubsProvider>
    </div>
  );
}
