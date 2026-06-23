import FAQ from "./FAQ";
import Hero from "./Hero";
import ServicesOverview from "./ServicesOverview";

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <ServicesOverview />
      <FAQ />
    </div>
  );
};

export default Home;