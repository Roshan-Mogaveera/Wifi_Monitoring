import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import WifiMonitoring from './pages/WifiMonitoring';
import LocationMeasurements from './pages/LocationMeasurements';
import CoverageHeatmap from './pages/CoverageHeatmap';
import DeadZones from './pages/DeadZones';
import Performance from './pages/Performance';
import DeadZones from './pages/DeadZones';
import AiAssistant from './pages/AiAssistant';
import PlaceholderPage from './pages/PlaceholderPage';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/wifi-monitoring" element={<WifiMonitoring />} />
          <Route
            path="/locations"
            element={
              <PlaceholderPage
                title="Location Measurements"
                description="Physical zone registry and room-by-room telemetry capture"
                phase="Phase 2"
                features={[
                  'Facility zones and indoor location management',
                  'Point-in-time multi-metric snapshot capture associated with physical zones',
                  'Simulated telemetry mode for automated network testing',
                ]}
              />
            }
          />
          <Route
            path="/heatmap"
            element={
              <PlaceholderPage
                title="Coverage Heatmap"
                description="Architectural floor plan overlay and signal propagation visualization"
                phase="Phase 2"
                features={[
                  'Floor plan image ingestion (PNG/JPEG) with interactive coordinate positioning',
                  'Inverse Distance Weighting (IDW) interpolation of RF signal intensity',
                  'Interactive marker placement correlated with measured Wi-Fi samples',
                ]}
              />
            }
          />
          <Route path="/locations" element={<LocationMeasurements />} />
          <Route path="/heatmap" element={<CoverageHeatmap />} />
          <Route path="/dead-zones" element={<DeadZones />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/ai-assistant" element={<AiAssistant />} />
          <Route
            path="/reports"
            element={
              <PlaceholderPage
                title="Reports & Audits"
                description="Executive summaries and exportable network performance dossiers"
                phase="Phase 3"
                features={[
                  'PDF report generation via ReportLab with embedded charts and floor plan heatmaps',
                  'Groq AI-generated executive summaries and audit ratings',
                  'Historical telemetry trend comparison and archive storage',
                ]}
              />
            }
          />
          <Route
            path="/settings"
            element={
              <PlaceholderPage
                title="Settings & Configuration"
                description="Local agent parameters, database thresholds, and API keys"
                phase="Phase 1 Foundation"
                features={[
                  'Agent endpoint target and secret token configuration',
                  'Dead zone threshold customization (RSSI, latency, packet loss cutoffs)',
                  'Groq API key and model selection management (Llama 3.3, Mixtral, Qwen)',
                ]}
              />
            }
          />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
