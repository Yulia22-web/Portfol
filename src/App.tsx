import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Auth from './components/Auth';
import Profile from './components/Profile';
import AiDemo from './components/AiDemo';
import ScrollToTop from './components/ScrollToTop';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showAuth, setShowAuth] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
        setShowAuth(false);
        setShowProfile(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setShowProfile(false);
    };

    if (showAuth) {
        return <Auth onLogin={handleLogin} onBack={() => setShowAuth(false)} />;
    }

    if (showProfile) {
        return <Profile onLogout={handleLogout} />;
    }

    return (
        <>
            <Header
                isLoggedIn={isLoggedIn}
                onLoginClick={() => setShowAuth(true)}
                onProfileClick={() => setShowProfile(true)}
            />
            <main>
                <Hero />
                <Skills />
                <Projects />
                <AiDemo />
                <Blog />
                <Faq />
                <Contact />
            </main>
            <Footer />
            <ScrollToTop /> 
        </>
    );
}

export default App;