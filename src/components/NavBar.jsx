import { NavLink } from 'react-router-dom';
import { Home, Shirt, Plus, Undo2, Redo2, Palette, Download } from 'lucide-react';
import { useCloset } from '@/state/ClosetContext.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover.jsx';
import ThemePanel from './ThemePanel.jsx';
import BackupMenu from './BackupMenu.jsx';
import { cn } from '@/lib/utils';

const LINKS = [['/', 'Home', Home], ['/dress', 'Dressing room', Shirt], ['/add', 'Add item', Plus]];
const Label = ({ children }) => <span className="hidden lg:inline">{children}</span>;

export default function NavBar() {
  const { undo, redo, canUndo, canRedo } = useCloset();
  return (
    <header className="flex flex-wrap items-center gap-2 border-b bg-card px-4 py-2 text-card-foreground shadow">
      <span className="mr-4 font-['Silkscreen'] text-lg">My wardrobe</span>
      <nav className="flex gap-1" aria-label="Pages">
        {LINKS.map(([to, text, Icon]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => cn('inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium', isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary')}>
            <Icon className="h-4 w-4" />{text}
          </NavLink>
        ))}
      </nav>
      <div className="ml-auto flex gap-1">
        <Button variant="outline" onClick={undo} disabled={!canUndo} aria-label="Undo"><Undo2 className="h-4 w-4" /> </Button>
        <Button variant="outline" onClick={redo} disabled={!canRedo} aria-label="Redo"><Redo2 className="h-4 w-4" /> </Button>
        <Popover>
          <PopoverTrigger asChild><Button variant="outline" aria-label="Theme"><Palette className="h-4 w-4" /><Label>Theme</Label></Button></PopoverTrigger>
          <PopoverContent align="end"><ThemePanel /></PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild><Button variant="outline" aria-label="Backup"><Download className="h-4 w-4" /><Label>Backup</Label></Button></PopoverTrigger>
          <PopoverContent align="end"><BackupMenu /></PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
