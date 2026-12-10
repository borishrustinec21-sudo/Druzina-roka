import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import '@fontsource-variable/fraunces/standard.css';
import '@fontsource-variable/archivo/wght.css';
import './styles.css';
import Layout from './components/Layout';
import Home from './pages/Home';
import Rules from './pages/Rules';
import History from './pages/History';
import Contact from './pages/Contact';
import Registration from './pages/Registration';
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'pravidla', element: <Rules /> },
      { path: 'historia', element: <History /> },
      { path: 'kontakt', element: <Contact /> },
      { path: 'registracia', element: <Registration /> },
      // Staré anglické adresy z pôvodného webu.
      { path: 'rules', element: <Navigate replace to="/pravidla" /> },
      { path: 'history', element: <Navigate replace to="/historia" /> },
      { path: 'contact', element: <Navigate replace to="/kontakt" /> },
      { path: 'registration', element: <Navigate replace to="/registracia" /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
