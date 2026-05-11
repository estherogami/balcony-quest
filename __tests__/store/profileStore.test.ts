import { useProfileStore } from "@/lib/store/profileStore";
import type { Profile } from "@/lib/types/profile";

const mockProfile: Profile = {
  nombre: "Esther",
  hemisferio: "norte",
  zona: "España mediterránea",
  tipoBalcon: "sol-pleno",
  numMacetas: 3,
  experiencia: "algo-experiencia",
};

beforeEach(() => {
  useProfileStore.setState({ profile: null, isOnboarded: false });
  localStorage.clear();
});

describe("profileStore", () => {
  it("estado inicial: profile null, isOnboarded false", () => {
    const { profile, isOnboarded } = useProfileStore.getState();
    expect(profile).toBeNull();
    expect(isOnboarded).toBe(false);
  });

  it("setProfile actualiza profile e isOnboarded a true", () => {
    useProfileStore.getState().setProfile(mockProfile);
    const { profile, isOnboarded } = useProfileStore.getState();
    expect(profile).toEqual(mockProfile);
    expect(isOnboarded).toBe(true);
  });

  it("clearProfile resetea el estado", () => {
    useProfileStore.getState().setProfile(mockProfile);
    useProfileStore.getState().clearProfile();
    const { profile, isOnboarded } = useProfileStore.getState();
    expect(profile).toBeNull();
    expect(isOnboarded).toBe(false);
  });
});
