import { Routes, Route } from 'react-router-dom';
import Background from '@/components/Background.jsx';
import NavBar from '@/components/NavBar.jsx';
import Closet from '@/pages/Closet.jsx';
import DressingRoom from '@/pages/DressingRoom.jsx';
import AddItem from '@/pages/AddItem.jsx';

export default function App() {
  return (
    <div className="flex h-screen flex-col">
      <Background />
      <NavBar />
      
      <main className="min-h-0 flex-1 overflow-auto">
        <div className="mx-auto grid min-h-full max-w-[1800px] lg:h-full lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)_minmax(0,1fr)]">
          <aside aria-hidden className="hidden lg:block" />
          <div className="min-h-0">
            <Routes>
              <Route path="/" element={<Closet />} />
              <Route path="/dress" element={<DressingRoom />} />
              <Route path="/add" element={<AddItem />} />
            </Routes>
          </div>
          <aside aria-hidden className="hidden lg:block" />
        </div>
      </main>
    </div>
  );
}
