import EventHero from "@/components/home/EventHero";
import FeatureRow from "@/components/home/FeatureRow";
import LatestNews from "@/components/home/LatestNews";
import RankingsTeaser from "@/components/home/RankingsTeaser";
import FighterSpotlight from "@/components/home/FighterSpotlight";
import RisingTalent from "@/components/home/RisingTalent";
import BrandsStrip from "@/components/home/BrandsStrip";
import ForumCta from "@/components/home/ForumCta";

export default function Home() {
  return (
    <>
      <EventHero />
      <FeatureRow />
      <LatestNews />
      <RankingsTeaser />
      <FighterSpotlight />
      <RisingTalent />
      <BrandsStrip />
      <ForumCta />
    </>
  );
}
