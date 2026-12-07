import { useState } from 'react';
import { AboutContactSection } from './components/AboutContactSection';
import { AddProjectModal } from './components/AddProjectModal';
import { EditProfileModal } from './components/EditProfileModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhotographySection } from './components/PhotographySection';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectsSection } from './components/ProjectsSection';
import { UploadPhotoModal } from './components/UploadPhotoModal';
import { usePortfolioState } from './hooks/usePortfolioState';
import type { PhotoItem, ProjectItem } from './types/portfolio';

export default function App() {
  const {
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
  } = usePortfolioState();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    index: number;
    list: PhotoItem[];
  } | null>(null);

  const [showUploadPhoto, setShowUploadPhoto] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  const handleDeletePhoto = (id: string) => {
    removePhoto(id);
    setLightboxState((prev) => {
      if (!prev) return null;
      const nextList = prev.list.filter((item) => item.id !== id);
      if (nextList.length === 0) return null;
      return {
        list: nextList,
        index: Math.min(prev.index, nextList.length - 1),
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111113] flex flex-col">
      <Navbar wordmark={profile.wordmark} />

      {storageWarning && (
        <div
          role="status"
          className="bg-amber-50 border-b border-amber-200 px-5 py-2 text-center text-xs text-amber-900"
        >
          {storageWarning}
        </div>
      )}

      <main className="flex-1">
        <HeroSection
          profile={profile}
          projectCount={projects.length}
          photoCount={photos.length}
          onUpdatePortrait={(portraitUrl, portraitCaption) =>
            updateProfile({
              portraitUrl,
              ...(portraitCaption ? { portraitCaption } : {}),
            })
          }
          onOpenEditProfile={() => setShowEditProfile(true)}
        />

        <ProjectsSection
          projects={projects}
          githubUsername={profile.githubUsername}
          onChangeGithubUsername={(nextUsername) =>
            updateProfile({
              githubUsername: nextUsername,
              ...(nextUsername
                ? { github: `https://github.com/${encodeURIComponent(nextUsername)}` }
                : {}),
            })
          }
          onSelectProject={setSelectedProject}
          onOpenAddProject={() => setShowAddProject(true)}
        />

        <PhotographySection
          photos={photos}
          onSelectPhoto={(index, list) => setLightboxState({ index, list })}
          onOpenUploadPhoto={() => setShowUploadPhoto(true)}
        />

        <AboutContactSection
          profile={profile}
          onOpenEditProfile={() => setShowEditProfile(true)}
          onResetAll={resetAll}
        />
      </main>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDeleteProject={removeProject}
      />

      {lightboxState && (
        <PhotoLightbox
          photos={lightboxState.list}
          currentIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
          onNavigate={(index) =>
            setLightboxState((prev) => (prev ? { ...prev, index } : null))
          }
          onDeletePhoto={handleDeletePhoto}
        />
      )}

      <UploadPhotoModal
        open={showUploadPhoto}
        onClose={() => setShowUploadPhoto(false)}
        onAddPhoto={addPhoto}
      />

      <AddProjectModal
        open={showAddProject}
        onClose={() => setShowAddProject(false)}
        onAddProject={addProject}
      />

      <EditProfileModal
        open={showEditProfile}
        profile={profile}
        onClose={() => setShowEditProfile(false)}
        onSave={updateProfile}
      />
    </div>
  );
}
