import React from "react";
import CelebrateSection from "./Componentes/CelebrateSectionPath/CelebrateSection";
import Home from "./Componentes/Header/Home";
import Headline from "./Componentes/HeadlinePath/Headline"
import Footer from "./Componentes/footerPath/Footer"
import CounterDiv from "./Componentes/PartnerPath/CounterDiv";
import HeaderSegundo from "./Componentes/PartnerPath/HeaderSegundo"
import Cards from "./Componentes/CardPath/Cards";


const App = () => {
  return (
    <div>
      <Home />
      <Headline />
      <HeaderSegundo />
      <CounterDiv />
      <Cards />
      <CelebrateSection /> 
      <Footer />
    </div>
  );
};

export default App;
