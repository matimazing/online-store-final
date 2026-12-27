import { Outlet, useLocation } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle.js';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function MainLayout() {
  usePageTitle();
  const { state } = useLocation();
  return (
    <div className="app">
      <Header />
      <main className="container">
        {state?.notice && <p className="success-notice" role="status">{state.notice}</p>}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
