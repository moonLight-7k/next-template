'use client';

import { ProjectList } from '@/components/features/project-list';

export default function DashboardPage() {
    return (
        <div className="container py-8">
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Welcome to your application dashboard
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-lg border p-4">
                        <h3 className="font-semibold">Total Projects</h3>
                        <p className="text-2xl font-bold">12</p>
                    </div>
                    <div className="rounded-lg border p-4">
                        <h3 className="font-semibold">Active Users</h3>
                        <p className="text-2xl font-bold">24</p>
                    </div>
                    <div className="rounded-lg border p-4">
                        <h3 className="font-semibold">Tasks Completed</h3>
                        <p className="text-2xl font-bold">156</p>
                    </div>
                    <div className="rounded-lg border p-4">
                        <h3 className="font-semibold">Revenue</h3>
                        <p className="text-2xl font-bold">$12,345</p>
                    </div>
                </div>

                <ProjectList />
            </div>
        </div>
    );
}
