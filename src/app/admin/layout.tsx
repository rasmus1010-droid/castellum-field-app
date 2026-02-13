
import { Navbar } from '@/components/layout/Navbar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar role="Admin" />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
