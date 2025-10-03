'use client';

import { useEffect } from 'react';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    type User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { logger } from '@/lib/logger';
import { useAuthStore } from '@/store/auth-store';
import type { UserProfile } from '@/types';

export function useAuth() {
    const { user, isLoading, isAuthenticated, setUser, setLoading, setError, logout } = useAuthStore();

    // Helper function to sync user profile in Firestore
    const syncUserProfile = async (firebaseUser: FirebaseUser): Promise<void> => {
        try {
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                // Create new user profile if it doesn't exist
                const newUserProfile: UserProfile = {
                    id: firebaseUser.uid,
                    email: firebaseUser.email!,
                    displayName: firebaseUser.displayName || undefined,
                    photoURL: firebaseUser.photoURL || undefined,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };

                await setDoc(userDocRef, newUserProfile);
                logger.info('User profile created', { userId: firebaseUser.uid });
            }
        } catch (error) {
            logger.error('Error syncing user profile', { error });
            // Don't throw - we can still authenticate even if profile sync fails
        }
    };

    useEffect(() => {
        setLoading(true);
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                await syncUserProfile(firebaseUser);
                setUser(firebaseUser);
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [setUser, setLoading]);

    const signIn = async (email: string, password: string) => {
        try {
            setLoading(true);
            setError(null);
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            await syncUserProfile(userCredential.user);
            setUser(userCredential.user);
            logger.info('User signed in', { userId: userCredential.user.uid });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Sign in failed';
            logger.error('Sign in error', { error });
            setError(errorMessage);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const signUp = async (email: string, password: string) => {
        try {
            setLoading(true);
            setError(null);
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await syncUserProfile(userCredential.user);
            setUser(userCredential.user);
            logger.info('User signed up', { userId: userCredential.user.uid });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Sign up failed';
            logger.error('Sign up error', { error });
            setError(errorMessage);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        try {
            await firebaseSignOut(auth);
            logout();
            logger.info('User signed out');
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Sign out failed';
            logger.error('Sign out error', { error });
            setError(errorMessage);
            throw error;
        }
    };

    return {
        user,
        isLoading,
        isAuthenticated,
        signIn,
        signUp,
        signOut,
    };
}
