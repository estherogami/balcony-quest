import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Profile } from "@/lib/types/profile";

interface ProfileStore {
  profile: Profile | null;
  isOnboarded: boolean;
  setProfile: (profile: Profile) => void;
  clearProfile: () => void;
}

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      profile: null,
      isOnboarded: false,
      setProfile: (profile) => set({ profile, isOnboarded: true }),
      clearProfile: () => set({ profile: null, isOnboarded: false }),
    }),
    { name: "gq_profile" }
  )
);
