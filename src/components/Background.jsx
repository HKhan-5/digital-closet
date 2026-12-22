import { useCloset } from '@/state/ClosetContext.jsx';
import leopard from '@/assets/leopard-print-bg.jpg';

// The page background is a real image. "color" themes use a flat colour instead.
export default function Background() {
  const { theme } = useCloset().present;
  const bg = theme.background ?? 'leopard';
  if (bg === 'color') return <div className="fixed inset-0 -z-10" style={{ backgroundColor: theme.page }} />;
  return <img className="fixed inset-0 -z-10 h-full w-full object-cover" src={bg === 'leopard' ? leopard : bg} alt="" />;
}
