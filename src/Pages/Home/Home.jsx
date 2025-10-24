import React from "react";
import Hero from "../Hero/Hero";
import HomeAbout from "../Home About/HomeAbout";
import Header from "../../Components/Header/Header";
import Department from "../Department/Department";
import Services from "../Services/Services";
import Action from "../Call To Action/Action";
import Footer from "../../Components/Footer/Footer";
import "../../main.css";

const Home = () => {
  // const { currentUser } = useAuth();
  return (
    <>
      <Header />
      <main className="pt-28">
        <Hero />
        <HomeAbout />
        <Department />
        <Services />
        <Action />
      </main>
      <Footer />
    </>
  );
};

export default Home;
