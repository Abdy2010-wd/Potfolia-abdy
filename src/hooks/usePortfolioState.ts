import { useEffect, useState } from 'react';
import {
  DEFAULT_PHOTOS,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
} from '../data/defaultPortfolio';
import type { PhotoItem, ProfileInfo, ProjectItem } from '../types/portfolio';

const STORAGE_KEYS = {
  profile: 'kg_portfolio_profile_v5',
  projects: 'kg_portfolio_projects_v2',
  photos: 'kg_portfolio_photos_v3',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function usePortfolioState() {
  const [profile, setProfile] = useState<ProfileInfo>(() =>
    readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    readStorage(STORAGE_KEYS.projects, DEFAULT_PROJECTS)
  );
  const [photos, setPhotos] = useState<PhotoItem[]>(() =>
    readStorage(STORAGE_KEYS.photos, DEFAULT_PHOTOS)
  );
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser storage is full — changes remain active for this session.'
      );
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      setStorageWarning(
        'Browser storage is full — new projects remain active for this session.'
      );
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.photos, JSON.stringify(photos));
    } catch {
      setStorageWarning(
        'Browser storage is full — try removing an older uploaded photo to save more.'
      );
    }
  }, [photos]);

  const updateProfile = (next: Partial<ProfileInfo>) => {
    setProfile((prev) => ({ ...prev, ...next }));
  };

  const addProject = (project: Omit<ProjectItem, 'id' | 'isCustom'>) => {
    const item: ProjectItem = {
      ...project,
      id: `custom-project-${Date.now()}`,
      isCustom: true,
    };
    setProjects((prev) => [item, ...prev]);
  };

  const removeProject = (id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  };

  const addPhoto = (photo: Omit<PhotoItem, 'id' | 'isCustom'>) => {
    const item: PhotoItem = {
      ...photo,
      id: `custom-photo-${Date.now()}`,
      isCustom: true,
    };
    setPhotos((prev) => [item, ...prev]);
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((item) => item.id !== id));
  };

  const resetAll = () => {
    setProfile(DEFAULT_PROFILE);
    setProjects(DEFAULT_PROJECTS);
    setPhotos(DEFAULT_PHOTOS);
    setStorageWarning(null);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.profile);
      window.localStorage.removeItem(STORAGE_KEYS.projects);
      window.localStorage.removeItem(STORAGE_KEYS.photos);
    } catch {
      // ignore
    }
  };

  return {
    profile,
    projects,
    photos,
    storageWarning,
    updateProfile,
    addProject,
    removeProject,
    addPhoto,
    removePhoto,
    resetAll,
  };
}
