import React from "react";
import { Action, Department, Hero, HomeAbout, Services } from "../pageIndex";
import "../../main.css";
import { FooLinks, Footer, Header } from "../../Components/compIndex";
// import { useAuth } from "../../contexts/useAuth";
const Home = () => {
  // const { currentUser } = useAuth();
  return (
    <>
      <Header />
      <main className="pt-28">
        <Hero />
        <HomeAbout />
        {/*<Department />
      <Services />
      <Action />*/}
      </main>
      {/* <Footer />  */}
    </>
  );
};

export default Home;
