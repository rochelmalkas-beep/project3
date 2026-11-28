import { useUser } from '../../hooks/useUser';
import './Dashboard.css';

const APP_NAME = 'NexusBoard';
const APP_TAGLINE = 'Your personal space — tasks, posts and photos in one place';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const getTodayText = () =>
  new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });

function Dashboard() {
  const { user } = useUser();

  return (
    <div className="dashboard">
      <section className="dashboard__hero">
        <span className="dashboard__brand">{APP_NAME}</span>
        <h2>{getGreeting()}, {user?.name}</h2>
        <p>{APP_TAGLINE}</p>
        <span className="dashboard__date">{getTodayText()}</span>
      </section>
    </div>
  );
}

export default Dashboard;