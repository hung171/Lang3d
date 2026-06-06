import Layout from "../components/layout/Layout";

import HeroSection from "../components/home/HeroSection";
import ProductSection from "../components/home/ProductSection";
import ProcessSection from "../components/home/ProcessSection";
import ProjectSection from "../components/home/ProjectSection";

function Home() {
  return (
    <Layout>
      <HeroSection />
      <ProductSection />
      <ProcessSection />
      <ProjectSection />
    </Layout>
  );
}

export default Home;