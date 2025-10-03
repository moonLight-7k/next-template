// Custom User Profile types (extends Firebase Auth User)
export interface UserProfile {
    id: string;
    email: string;
    displayName?: string;
    photoURL?: string;
    createdAt: string;
    updatedAt: string;
}