import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Dashboard',
    description: 'Your application dashboard',
};

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="border-b">
                <div className="container flex h-16 items-center px-4">
                    <nav className="flex items-center space-x-4 lg:space-x-6">
                        <a href="/dashboard" className="text-sm font-medium transition-colors hover:text-primary">
                            Dashboard
                        </a>
                        <a href="/settings" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                            Settings
                        </a>
                    </nav>
                    <div className="ml-auto flex items-center space-x-4">
                        <span className="text-sm text-muted-foreground">User Menu</span>
                    </div>
                </div>
            </header>
            <main className="flex-1">{children}</main>
        </div>
    );
}
