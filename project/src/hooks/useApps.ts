import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, doc, increment, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';
import { AppData } from '../types/App';

export const useApps = () => {
  const [apps, setApps] = useState<AppData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchApps = async () => {
    try {
      const appsCollection = collection(db, 'apps');
      const q = query(appsCollection, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const appsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as AppData[];
      setApps(appsData);
    } catch (error) {
      console.error('Error fetching apps:', error);
    } finally {
      setLoading(false);
    }
  };

  const addApp = async (appData: Omit<AppData, 'id' | 'downloads' | 'createdAt' | 'updatedAt'>, user: any) => {
    if (!user) throw new Error('Authentication required');
    const newApp = {
      ...appData,
      downloads: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await addDoc(collection(db, 'apps'), newApp);
    await fetchApps();
  };

  const updateApp = async (id: string, appData: Partial<AppData>, user: any) => {
    if (!user) throw new Error('Authentication required');
    const appRef = doc(db, 'apps', id);
    await updateDoc(appRef, {
      ...appData,
      updatedAt: new Date(),
    });
    await fetchApps();
  };

  const incrementDownload = async (id: string) => {
    const appRef = doc(db, 'apps', id);
    await updateDoc(appRef, {
      downloads: increment(1),
      updatedAt: new Date(),
    });
    await fetchApps();
  };

  useEffect(() => {
    fetchApps();
  }, []);

  return {
    apps,
    loading,
    addApp,
    updateApp,
    incrementDownload,
    refreshApps: fetchApps
  };
};