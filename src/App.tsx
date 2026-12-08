import { Routes, Route, useLocation } from 'react-router';
import ChooseRepoPage from './pages/ChooseRepoPage';
import ConnectAIPage from './pages/ConnectAIPage';
import MainPage from './pages/MainPage';
import { useEffect } from 'react';

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/connect-ai" element={<ConnectAIPage />} />
        <Route path="/repos" element={<ChooseRepoPage />} />
      </Routes>
    </>
  );
}

export default App;
