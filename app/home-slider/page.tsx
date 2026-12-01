import { HeroSlider } from "@/components/home/HeroSlider";
import { HomeSections } from "@/components/home/HomeSections";
import { HomeEffects } from "@/components/home/HomeEffects";
import { pageMetadata } from "@/lib/seo";

/** Homepage variant B — image slider hero. */

export const metadata = pageMetadata({
  title: "SnM Millwork Manufacturing | Custom Millwork, Cabinetry and Epoxy Resin",
  description:
    "SnM Millwork Manufacturing designs, builds and installs custom millwork, cabinetry, epoxy resin pieces and interior fit-outs for businesses and homes. From Concept to Completion.",
  path: "/home-slider",
});

export default function HomeSliderPage() {
  return (
    <main>
      <HeroSlider />
      <HomeSections />
      <HomeEffects />
    </main>
  );
}
