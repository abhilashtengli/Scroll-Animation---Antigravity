import { WorkstationScroll } from './components/WorkstationScroll';
import { Navbar } from './components/Navbar';
import { Features } from './components/Features';
import { Specifications } from './components/Specifications';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="w-full min-h-screen bg-[#050505] text-white selection:bg-white/20">
      <Navbar />
      <WorkstationScroll />
      <Features />
      <Specifications />
      <Footer />
    </div>
  );
}

export default App;
