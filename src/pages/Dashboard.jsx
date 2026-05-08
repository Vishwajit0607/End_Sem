import IssTracker from '../components/IssTracker';
import AstrosCard from '../components/AstrosCard';
import SpeedLineChart from '../charts/SpeedLineChart';
import NewsPieChart from '../charts/NewsPieChart';
import SummaryCards from '../components/SummaryCards';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <SummaryCards />

      <div className="glass p-5">
        <IssTracker />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <AstrosCard />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <SpeedLineChart />
          <NewsPieChart />
        </div>
      </div>
    </div>
  );
}
