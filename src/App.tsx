import './App.css';
import React from 'react';
import Navbar from './Components/navbar';
import { UploadArea } from './Components/UploadArea';
import { RecentMeals } from './Components/RecentMeals';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LoginPage } from './Components/login';
import { Footer } from './Components/FooterSec';
import { RegisterPage } from './Components/registration';
import { VideosSection } from './Components/VideosSec'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>RegisterPage
        <Route path="/" element={
          <div className="mt-4">
            {/* <h1 className="font-bold w=100% text-4xl text-center">Add Meal</h1> */}
            <UploadArea />
            <RecentMeals />
            <VideosSection/>   
            <Footer/>
            
          </div>
        } />

        <Route path="/login" element={<LoginPage/>}/>
        <Route path ="/registration" element={<RegisterPage/>} />
        <Route path="/RecentMeals" element={<RecentMeals />} />
        <Route path="/UploadArea" element={<UploadArea />} />
        <Route path="/VideosSec" element={<VideosSection />} />
        <Route path="/FooterSec" element={<Footer />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
