import { MemoryRouter, Routes, Route } from 'react-router';
import { Home } from './routes/index.jsx';
import { Tracker } from './routes/tracker.jsx';

export function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tracker" element={<Tracker />} />
      </Routes>
    </MemoryRouter>
  );
}
