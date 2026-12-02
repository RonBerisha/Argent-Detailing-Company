import { Hero } from "@/components/Hero";
import { IndexTiles } from "@/components/IndexTiles";
import { Marquee } from "@/components/Marquee";
import { Statement } from "@/components/Statement";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <IndexTiles />
      <Statement />
    </>
  );
}
