import { BeadBand } from "@/components/bead-band";
import { Booking } from "@/components/booking";
import { Footer, MobileBookBar } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Ingoma } from "@/components/ingoma";
import { LangProvider } from "@/components/lang";
import { Nav } from "@/components/nav";
import { Services } from "@/components/services";
import { Stages } from "@/components/stages";
import { VideoPlayerProvider } from "@/components/video-player";
import { Videos } from "@/components/videos";

export default function Home() {
  return (
    <LangProvider>
      <VideoPlayerProvider>
        <Nav />
        <main>
          <Hero />
          <BeadBand />
          <Ingoma />
          <Gallery />
          <Videos />
          <Stages />
          <Services />
          <Booking />
        </main>
        <Footer />
        <MobileBookBar />
      </VideoPlayerProvider>
    </LangProvider>
  );
}
