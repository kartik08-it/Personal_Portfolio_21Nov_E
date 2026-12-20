import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import ThemeProviderWrapper from "./theme/ThemeProviderWrapper";
import { ThemeContextProvider } from "./theme/ThemeContext";
import Footer from "./components/Footer/Footer";
import { Box } from "@mui/material";
import SystemDesign from "./pages/SystemDesign/SystemDesign";
import NotFound from "./pages/NotFound/NotFound";
import VibeCode from "./pages/VibeCode/VibeCode";
import AiLearning from "./pages/AiLearning/AiLearning";
import InterviewPreparation from "./pages/InterviewPreparation/InterviewPreparation";
import PreparePHP from "./pages/InterviewPrepTopics/Php/PreparePHP";
import ReverseEngineering from "./pages/ReverseEngineering/ReverseEngineering";
import "./index.css";
import "./App.css";
import PrepareLaravel from "./pages/InterviewPrepTopics/Laravel/PrepareLaravel";

function App() {
  const [activeSection, setActiveSection] = useState("about");
  const { pathname, hash } = useLocation();
  const isMorePage = pathname !== "/";

  useEffect(() => {
    if (hash) {
      const sectionId = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <ThemeContextProvider>
      <ThemeProviderWrapper>
        <Navbar activeSection={activeSection} scrollToSection={scrollToSection} isMorePage={isMorePage} />

        <Box component="main" sx={{ pt: "76px" }}>
          <Routes>
            <Route path="/" element={<Home setActiveSection={setActiveSection} />} />
            <Route path="/systemdesign" element={<SystemDesign />} />
            <Route path="/vibecode" element={<VibeCode />} />
            <Route path="/reverseengineering" element={<ReverseEngineering />} />
            <Route path="/ailearning" element={<AiLearning />} />
            <Route path="/interviewpreparation" element={<InterviewPreparation />} />
            <Route path="/preparephp" element={<PreparePHP />} />
            <Route path="/prepareLaravel" element={<PrepareLaravel />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Box>

        <Footer /> 
      </ThemeProviderWrapper>
    </ThemeContextProvider>
  );
}

export default App;
