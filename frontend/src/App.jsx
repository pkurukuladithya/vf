import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ReportForm from './pages/ReportForm';
import PreviewReport from './pages/PreviewReport';
import ActionPage from './pages/ActionPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<ReportForm />} />
          <Route path="/update/:id" element={<ReportForm />} />
          <Route path="/preview/:id" element={<PreviewReport />} />
          <Route path="/action/:id" element={<ActionPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
