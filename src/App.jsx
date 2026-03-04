import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Landing Page/navbar/Navbar';
import HomePage from './Landing Page/HomePage';
import PackagePage from './Packages/PackagePage';
import NotFoundPage from './NotFound/NotFoundPage'; 
import AccomodationPage from './Accomodation/AccomodationPage';
import TermsPage from './Terms&Condition/Terms&ConditionPage';
import PrivacyPage from './PrivacyPolicy/PrivacyPolicyPage';
import RegisterPage from './Auth/Register/RegisterPage';
import LoginPage from './Auth/Login/LoginPage';
import ForgotPasswordPage from './Auth/ForgotPassword/ForgotPasswordPage';
import GalleryPage from './Gallery/GalleryPage';
import NewPasswordPage from './Auth/NewPassword/NewPasswordPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <HomePage />
          </>
        } />
        <Route path="/packages" element={
          <>
            <Navbar />
            <PackagePage />
          </>
        } />
        <Route path="/accommodation" element={
          <>
            <Navbar />
            <AccomodationPage />
          </>
        } />
        <Route path='/terms' element={
          <>
          <Navbar />
          <TermsPage />
          </>
        } />
        <Route path='/privacy' element={
          <>
          <Navbar />
          <PrivacyPage />
          </>
        } />
        <Route path='/gallery' element={
          <>
          <Navbar />
          <GalleryPage />
          </>
        } />
        
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/new-password" element={<NewPasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;