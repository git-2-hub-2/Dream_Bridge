import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="container min-h-[calc(100vh-8rem)]">
      <div className="hidden space-y-6 p-10 pb-16 md:block">
        <div className="space-y-0.5">
          <h2 className="text-2xl font-bold tracking-tight font-headline">Dashboard</h2>
          <p className="text-muted-foreground">
            Your personal hub for career exploration and progress tracking.
          </p>
        </div>
        <Separator className="my-6" />
        <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
          <aside className="-mx-4 lg:w-1/5">
            <SidebarNav />
          </aside>
          <div className="flex-1 lg:max-w-4/5">{children}</div>
        </div>
      </div>
       <div className="md:hidden p-4">
        {children}
       </div>
    </div>
  );
}
