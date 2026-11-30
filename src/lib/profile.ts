import type { LanguageCode } from "@/data/types";
import type { UserProfile } from "@/store/types";

export const avatarColors = ["#0E5E63", "#3858A5", "#BE5436", "#157A4A", "#6B4FA0", "#925806", "#B82630", "#1E6F8A"];

/** Perfil vazio, usado no formulário do perfil e no perfil de demonstração. */
export function defaultProfile(locale: LanguageCode, name = ""): UserProfile {
  return {
    name, stage: "exploring", area: "other", workType: "other", destination: "", regions: [], timeframe: "undecided", concerns: [],
    languages: [locale], experience: "none", interests: [], mentor: false, bio: "", avatarColor: avatarColors[0],
    privacy: { visibility: "community", showLocation: true, allowMessages: true, showProgress: false }, createdAt: new Date().toISOString(),
  };
}
