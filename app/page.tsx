import { HeroVideo } from "@/components/home/HeroVideo";
import { HomeSections } from "@/components/home/HomeSections";
import { HomeEffects } from "@/components/home/HomeEffects";
import { pageMetadata } from "@/lib/seo";

/** Homepage variant A — video hero (canonical /). */

export const metadata = pageMetadata({
  title: "SnM Millwork Manufacturing | Custom Millwork, Cabinetry and Epoxy Resin",
  description:
    "SnM Millwork Manufacturing designs, builds and installs custom millwork, cabinetry, epoxy resin pieces and interior fit-outs for businesses and homes. From Concept to Completion.",
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <HeroVideo />
      <HomeSections />
      <HomeEffects />
    </main>
  );
}
