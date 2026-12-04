import { useApp, AppProvider } from '@/context/AppContext';
import { useLocation, Navigate, Routes, Route, BrowserRouter } from 'react-router-dom';
import Login from '@/pages/Login';
import Shell from '@/components/Shell';
import Home from '@/pages/Home';
import Records from '@/pages/Records';
import Consent from '@/pages/Consent';
import Appointments from '@/pages/Appointments';
import Medications from '@/pages/Medications';
import Generics from '@/pages/Generics';
import Orders from '@/pages/Orders';
import Family from '@/pages/Family';
import Notifications from '@/pages/Notifications';
import Settings from '@/pages/Settings';
import Help from '@/pages/Help';
import { Toaster } from '@/components/ui/sonner';
import '@/App.css';
function Protected({ children }) {
  const { isAuthed } = useApp();
  const location = useLocation();
  if (!isAuthed)
    return (
      <Navigate
        to='/login'
        replace
        state={{
          from: location,
        }}
      />
    );
  return children;
}
function AuthedRedirect({ children }) {
  const { isAuthed } = useApp();
  if (isAuthed) return <Navigate to='/' replace />;
  return children;
}
function Router() {
  return (
    <Routes>
      <Route
        path='/login'
        element={
          <AuthedRedirect>
            <Login />
          </AuthedRedirect>
        }
      />
      <Route
        path='/'
        element={
          <Protected>
            <Shell />
          </Protected>
        }
      >
        <Route index element={<Home />} />
        <Route path='records' element={<Records />} />
        <Route path='consent' element={<Consent />} />
        <Route path='appointments' element={<Appointments />} />
        <Route path='medications' element={<Medications />} />
        <Route path='generics' element={<Generics />} />
        <Route path='orders' element={<Orders />} />
        <Route path='family' element={<Family />} />
        <Route path='notifications' element={<Notifications />} />
        <Route path='settings' element={<Settings />} />
        <Route path='help' element={<Help />} />
      </Route>
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  );
}
export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Router />
        <Toaster position='top-right' richColors />
      </BrowserRouter>
    </AppProvider>
  );
}
