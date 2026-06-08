export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface DayMood {
  day: string;
  shortDay: string;
  mood: MoodLevel | null;
  isToday: boolean;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  color: string;
}

export interface DailyQuestion {
  question: string;
  options: string[];
}

export const userProfile = {
  name: "Léa",
  greeting: "Bonjour",
  streak: 12,
  avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
};

export const weekMoods: DayMood[] = [
  { day: "Lundi", shortDay: "Lun", mood: 4, isToday: false },
  { day: "Mardi", shortDay: "Mar", mood: 3, isToday: false },
  { day: "Mercredi", shortDay: "Mer", mood: 5, isToday: false },
  { day: "Jeudi", shortDay: "Jeu", mood: 2, isToday: false },
  { day: "Vendredi", shortDay: "Ven", mood: 4, isToday: true },
  { day: "Samedi", shortDay: "Sam", mood: null, isToday: false },
  { day: "Dimanche", shortDay: "Dim", mood: null, isToday: false },
];

export const moodEmojis: Record<MoodLevel, string> = {
  1: "😔",
  2: "😕",
  3: "😐",
  4: "🙂",
  5: "😊",
};

export const moodLabels: Record<MoodLevel, string> = {
  1: "Difficile",
  2: "Basse",
  3: "Neutre",
  4: "Bien",
  5: "Super",
};

export const moodColors: Record<MoodLevel, string> = {
  1: "#B0BEC5",
  2: "#90CAF9",
  3: "#ADD8E6",
  4: "#98FF98",
  5: "#66BB6A",
};

export const dailyQuestion: DailyQuestion = {
  question: "Comment te sens-tu ce matin ?",
  options: ["Stressé(e)", "Fatigué(e)", "Motivé(e)", "Serein(e)"],
};

export const resources: Resource[] = [
  {
    id: "1",
    title: "Gérer le stress des examens",
    description: "Techniques de respiration et organisation",
    category: "Stress",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
    color: "#ADD8E6",
  },
  {
    id: "2",
    title: "Sommeil et récupération",
    description: "Rituels du soir pour mieux dormir",
    category: "Sommeil",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2d05a55?w=600&h=400&fit=crop",
    color: "#E6E6FA",
  },
  {
    id: "3",
    title: "Relations et amitié",
    description: "Communiquer et poser ses limites",
    category: "Relations",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop",
    color: "#98FF98",
  },
  {
    id: "4",
    title: "Pleine conscience",
    description: "Exercices guidés de 5 minutes",
    category: "Bien-être",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop",
    color: "#C8E6C9",
  },
];

export const resourceCategories = [
  "Tous",
  "Stress",
  "Sommeil",
  "Relations",
  "Bien-être",
];

export const quickActions = [
  { id: "journal", label: "Journal", emoji: "📓", color: "#E6E6FA" },
  { id: "quiz", label: "Quiz", emoji: "🧩", color: "#ADD8E6" },
  { id: "breathe", label: "Respirer", emoji: "🌬️", color: "#98FF98" },
  { id: "talk", label: "Parler", emoji: "💬", color: "#FFE0B2" },
];

export const emergencyContacts = [
  { name: "3114", label: "Prévention suicide", number: "3114" },
  { name: "SOS Amitié", label: "Écoute anonyme", number: "09 72 39 40 50" },
];

export const navItems = [
  { id: "home", label: "Accueil", emoji: "🏠" },
  { id: "calendar", label: "Émotions", emoji: "📅" },
  { id: "resources", label: "Ressources", emoji: "📚" },
  { id: "profile", label: "Profil", emoji: "👤" },
];

export const moodTrend = [3, 4, 2, 4, 5, 3, 4];
