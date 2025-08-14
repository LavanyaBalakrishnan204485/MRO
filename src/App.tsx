import './App.css'
import { Routes, Route, useLocation } from 'react-router-dom';

import ProtectedRoute from "./components/ProtectedRoute";
import Upload from './pages/Upload/Upload';
import Login from './pages/Login/Login';
import Header from './components/shared/header/Header';
import Footer from './components/shared/footer/Footer';
import Navigation from './components/shared/navigation/navigation';

function App() {
  const location = useLocation();
  const pathNames:String[] = ["/", "*", "/login"]
  const hideHeaderFooter: boolean = pathNames.includes(location.pathname);

  return (

    <div className='wrapper'>
      {!hideHeaderFooter && <Header />}
      <main className="main">
        {!hideHeaderFooter && <Navigation />}
        <div  className={`content ${hideHeaderFooter ? "login-wrap" : ""}`}>
          <Routes>
            <Route path="*" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/upload"
              element={
                <ProtectedRoute>
                  <Upload />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </main>
      {!hideHeaderFooter && <Footer />}
    </div>
  )
}

export default App
