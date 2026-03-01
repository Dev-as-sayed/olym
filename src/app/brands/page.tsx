import AboutUs from "@/components/sections/AboutUs";
import BrandHero from "@/components/sections/BrandHero";
import MinimalCTA from "@/components/sections/MinimalCTA";
import MinimalOurStory from "@/components/sections/MinimalOurStory";
import OurMission from "@/components/sections/OurMission";
import OurVision from "@/components/sections/OurVision";
import QualityCraftsmanship from "@/components/sections/QualityCraftsmanship";
import WhatMakesUsDifferent from "@/components/sections/WhatMakesUsDifferent";

const page = () => {
  return (
    <div>
      <BrandHero />
      <AboutUs />
      <MinimalOurStory />
      <OurMission />
      <OurVision />
      <WhatMakesUsDifferent />
      <QualityCraftsmanship />
      <MinimalCTA />
    </div>
  );
};

export default page;
