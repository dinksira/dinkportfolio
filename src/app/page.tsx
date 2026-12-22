import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ScrollProvider } from '@/components/kairo/ScrollProvider';
import Hero from '@/components/sections/Hero';
import Stay from '@/components/sections/Stay';
import TwoFaces from '@/components/sections/TwoFaces';
import Passage from '@/components/sections/Passage';
import Capabilities from '@/components/sections/Capabilities';
import Foundations from '@/components/sections/Foundations';
import Expedition from '@/components/sections/Expedition';

export default function Home() {
  return (
    <ScrollProvider>
      <Header />
      <main>
        <Hero />
        <Stay />
        <TwoFaces />
        <Passage />
        <Capabilities />
        <Foundations />
        <Expedition />
      </main>
      <Footer />
    </ScrollProvider>
  );
}
