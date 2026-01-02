
'use client';

import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { AdminDashboard } from '@/components/admin/admin-dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Wait until the user loading state is resolved.
    if (isUserLoading) {
      return;
    }

    // If there's no user, redirect to login immediately.
    if (!user) {
      router.push('/login');
      return;
    }

    // If there is a user, check their role.
    const checkAdminStatus = async () => {
      const userDocRef = doc(firestore, 'users', user.uid);
      try {
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists() && userDoc.data().role === 'admin') {
          setIsAdmin(true);
        } else {
          // If the user is not an admin, redirect them to the homepage.
          router.push('/');
        }
      } catch (error) {
        console.error("Error checking admin status:", error);
        router.push('/'); // Redirect on error as a fallback
      } finally {
        setIsLoading(false);
      }
    };

    checkAdminStatus();
  }, [user, isUserLoading, firestore, router]);
  
  // Show a loading spinner while we verify the user's role.
  if (isLoading || isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-secondary">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }
  
  // If the user is an admin, show the dashboard.
  if (isAdmin) {
    return <AdminDashboard />;
  }

  // If the user is not an admin, show an access denied message before redirecting.
  return (
     <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-secondary p-4">
      <Card className="w-full max-w-md text-center">
          <CardHeader>
              <CardTitle className="text-2xl font-bold text-destructive">Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
              <p>You do not have permission to view this page. Redirecting...</p>
          </CardContent>
      </Card>
    </div>
  );
}
