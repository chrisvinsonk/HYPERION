import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import LlmConnections from './pages/LlmConnections';
import McpConnections from './pages/McpConnections';
import IncidentsList from './pages/IncidentsList';
import IncidentCreate from './pages/IncidentCreate';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/llm-connections" element={<LlmConnections />} />
          <Route path="/mcp-connections" element={<McpConnections />} />
          <Route path="/incidents" element={<IncidentsList />} />
          <Route path="/incidents/create" element={<IncidentCreate />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
