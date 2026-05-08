import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import NewsPage from './pages/NewsPage';
import Chatbot from './chatbot/Chatbot';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/news" element={<NewsPage />} />
          </Routes>
        </Layout>
        <Chatbot />
      </BrowserRouter>
    </AppProvider>
  );
}
