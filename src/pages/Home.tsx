import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { AboutSection } from '../components/sections/AboutSection';
import { AlbumSection } from '../components/sections/AlbumSection';
import { ContactSection } from '../components/sections/ContactSection';
import { EpSection } from '../components/sections/EpSection';
import { HeroSection } from '../components/sections/HeroSection';
import { TracksPreview } from '../components/sections/TracksPreview';
import { StoreTeaser } from '../components/sections/StoreTeaser';

export default function Home() {
  return <><Navbar /><main><HeroSection /><EpSection /><TracksPreview /><AboutSection /><StoreTeaser /><AlbumSection /><ContactSection /></main><Footer /></>;
}
