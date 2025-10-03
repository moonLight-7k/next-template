'use client';

import { useState } from 'react';

export default function SettingsPage() {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    return (
        <div className="container py-8">
            <div className="mx-auto max-w-2xl space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">Settings</h1>
                    <p className="text-muted-foreground">
                        Manage your account settings and preferences
                    </p>
                </div>

                <div className="rounded-lg border p-6 space-y-6">
                    <div className="space-y-2">
                        <h2 className="text-xl font-semibold">Profile Information</h2>
                        <p className="text-sm text-muted-foreground">
                            Update your account profile information
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-md border px-3 py-2"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-md border px-3 py-2"
                                placeholder="Enter your email"
                            />
                        </div>

                        <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                            Save Changes
                        </button>
                    </div>
                </div>

                <div className="rounded-lg border border-destructive/50 p-6 space-y-4">
                    <div className="space-y-2">
                        <h2 className="text-xl font-semibold text-destructive">Danger Zone</h2>
                        <p className="text-sm text-muted-foreground">
                            Irreversible actions for your account
                        </p>
                    </div>

                    <button className="rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:bg-destructive/90">
                        Delete Account
                    </button>
                </div>
            </div>
        </div>
    );
}
