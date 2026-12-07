import Hero from "./components/Hero";
import Industry from "./components/Industry";
import FeaturedMachines from "./components/FeaturedMachines";
import Certified from "./components/Certified";
import Services from "./components/Services";
import Reviews from "./components/Reviews";
import Bannerinfo from "./components/Bannerinfo";
import Faq from "./components/Faq";
import {
  localBusinessNode,
  homeWebPageNode,
  homeFaqNode,
  toGraph,
} from "./data/siteSchema";

// Homepage part of the schema graph (Organization + WebSite come from layout.js)
const homeSchema = toGraph(localBusinessNode, homeWebPageNode, homeFaqNode);

export default function Home() {
  return (
   <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
    />
    <Hero/>
    <Industry/>
    <FeaturedMachines/>
    <Certified/>
    <Bannerinfo/>
    <Services/>
    <Reviews/>
    <Faq/>
   </>
  );
}
