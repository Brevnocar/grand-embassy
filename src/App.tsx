import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';

const Home = lazy(() => import('./pages/Home'));
const Background = lazy(() => import('./pages/Background'));
const Preparation = lazy(() => import('./pages/Preparation'));
const RoutePage = lazy(() => import('./pages/RoutePage'));
const PeterInEurope = lazy(() => import('./pages/PeterInEurope'));
const Diplomacy = lazy(() => import('./pages/Diplomacy'));
const Learning = lazy(() => import('./pages/Learning'));
const Return = lazy(() => import('./pages/Return'));
const Legacy = lazy(() => import('./pages/Legacy'));
const Facts = lazy(() => import('./pages/Facts'));
const People = lazy(() => import('./pages/People'));
const Gallery = lazy(() => import('./pages/Gallery'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const Sources = lazy(() => import('./pages/Sources'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/background" element={<Background />} />
        <Route path="/preparation" element={<Preparation />} />
        <Route path="/route" element={<RoutePage />} />
        <Route path="/peter-in-europe" element={<PeterInEurope />} />
        <Route path="/diplomacy" element={<Diplomacy />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/return" element={<Return />} />
        <Route path="/legacy" element={<Legacy />} />
        <Route path="/facts" element={<Facts />} />
        <Route path="/people" element={<People />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/sources" element={<Sources />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
