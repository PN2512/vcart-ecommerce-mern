import { useState, useEffect } from "react";
import Hero from "../component/Hero";
import Background from "../component/Background";
import TrustStrip from "../component/TrustStrip";
import videoOne from "../assets/Video/animationVideo1.mp4";
import videoTwo from "../assets/Video/animationVideo2.mp4";
import videoThree from "../assets/Video/animationVideo3.mp4";
import videoFour from "../assets/Video/animationVideo4.mp4";
import LatestCollection from "../component/LatestCollection";
import BestSeller from "../component/BestSeller";
import SummerSaleBanner from "../component/SummerSaleBanner";

function Home() {
  const heroData = [
    {
      title: "Bold Fashion Collection 2026",
      subtitle: "Elevate Your Everyday Look",
      video: videoOne,
    },
    {
      title: "Streetwear Essentials",
      subtitle: "Minimal. Clean. Confident.",
      video: videoTwo,
    },
    {
      title: "Luxury Autumn Drop",
      subtitle: "Limited Pieces Available",
      video: videoThree,
    },
    {
      title: "Urban Night Style",
      subtitle: "Designed For The Fearless",
      video: videoFour,
    },
  ];

  const [heroCount, setHeroCount] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((prev) => (prev === heroData.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [heroData.length]);

  return (
    <>
      <div className="home-wrapper">
        <Background heroData={heroData} heroCount={heroCount} />
        <Hero heroData={heroData} heroCount={heroCount} setHeroCount={setHeroCount} />
      </div>
      <TrustStrip />
      <div className="collection">
        <LatestCollection />
        <BestSeller />
        <SummerSaleBanner />
      </div>
    </>
  );
}

export default Home;
