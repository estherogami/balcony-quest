"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProfileStore } from "@/lib/store/profileStore";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const isOnboarded = useProfileStore((s) => s.isOnboarded);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && isOnboarded) {
      router.replace("/garden");
    }
  }, [mounted, isOnboarded, router]);

  if (!mounted || isOnboarded) return null;

  return <OnboardingFlow />;
}
