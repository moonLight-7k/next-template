'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useFirestore } from '@/hooks/use-firestore';
import { logger } from '@/lib/logger';
import type { Project } from '@/types';

export function ProjectList() {
    const { getProjects } = useFirestore();

    const { data: projects, isLoading, error } = useQuery({
        queryKey: ['projects'],
        queryFn: async () => {
            try {
                const data = await getProjects();
                logger.info('Projects fetched successfully', { count: data.length });
                return data;
            } catch (err) {
                logger.error('Failed to fetch projects', { error: err });
                throw err;
            }
        },
    });

    if (isLoading) {
        return (
            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Projects</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="animate-pulse">
                            <CardHeader>
                                <div className="h-6 bg-muted rounded" />
                            </CardHeader>
                            <CardContent>
                                <div className="h-4 bg-muted rounded" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-md bg-destructive/15 p-4 text-destructive">
                <h3 className="font-semibold">Error loading projects</h3>
                <p className="text-sm">{error instanceof Error ? error.message : 'Unknown error'}</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Projects</h2>
                <span className="text-sm text-muted-foreground">
                    {projects?.length || 0} {projects?.length === 1 ? 'project' : 'projects'}
                </span>
            </div>

            {projects && projects.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <Card key={project.id} className="hover:shadow-md transition-shadow">
                            <CardHeader>
                                <CardTitle className="text-lg">{project.name}</CardTitle>
                                <CardDescription>{project.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">
                                        Status: <span className="font-medium">{project.status}</span>
                                    </span>
                                    {project.createdAt && (
                                        <span className="text-muted-foreground">
                                            {new Date(project.createdAt).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card>
                    <CardContent className="py-8 text-center">
                        <p className="text-muted-foreground">No projects found</p>
                        <p className="text-sm text-muted-foreground mt-2">
                            Create your first project to get started
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
