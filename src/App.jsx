import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./Layout/MainLayout";

// 页面
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import StartPage from "./Pages/StartPage";
import ChatPage from "./Pages/ChatPage.jsx";
import GraphPage from "./Pages/GraphPage.jsx";

function App() {
    return (
        <BrowserRouter>
            <MainLayout>
                <Routes>
                    <Route path="/" element={<Navigate to="/home" replace />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/start" element={<StartPage />} />
                    <Route path="/chatbot" element={<ChatPage />} />
                    < Route path="/graph" element={<GraphPage />} />

                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}

export default App;
