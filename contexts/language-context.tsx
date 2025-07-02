"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "fr" | "tw" | "ha" | "ga"

interface LanguageContextType {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Existing translations
    dashboard: "Dashboard",
    apprenticeships: "Apprenticeships",
    applications: "Applications",
    learning: "Learning",
    digitalSkills: "Digital Skills",
    jobPortal: "Job Portal",
    employers: "Employers",
    institutions: "Institutions",
    messages: "Messages",
    analytics: "Analytics",
    search: "Search",
    settings: "Settings",
    ghanaApprenticeship: "Ghana Apprenticeship",
    home: "Home",
    about: "About",
    contact: "Contact",
    login: "Log in",
    register: "Register",
    // Add more translations as needed
  },
  fr: {
    // French translations
    dashboard: "Tableau de bord",
    apprenticeships: "Apprentissages",
    applications: "Candidatures",
    learning: "Apprentissage",
    digitalSkills: "Compétences numériques",
    jobPortal: "Portail d'emploi",
    employers: "Employeurs",
    institutions: "Institutions",
    messages: "Messages",
    analytics: "Analytique",
    search: "Recherche",
    settings: "Paramètres",
    ghanaApprenticeship: "Apprentissage Ghana",
    home: "Accueil",
    about: "À propos",
    contact: "Contact",
    login: "Connexion",
    register: "S'inscrire",
    // Add more translations as needed
  },
  tw: {
    // Twi translations
    dashboard: "Dashboard",
    apprenticeships: "Asuadwuma",
    applications: "Aplikeshɔn",
    learning: "Adesua",
    digitalSkills: "Digital Nimdeɛ",
    jobPortal: "Adwuma Portal",
    employers: "Adwumawuranom",
    institutions: "Sukuu",
    messages: "Nkrasɛm",
    analytics: "Nneɛma Nhwehwɛmu",
    search: "Hwehwɛ",
    settings: "Settings",
    ghanaApprenticeship: "Ghana Asuadwuma",
    home: "Fie",
    about: "Fa Yɛn Ho",
    contact: "Fa Ka Yɛn",
    login: "Kɔ Mu",
    register: "Kyerɛw Wo Din",
    // Add more translations as needed
  },
  ha: {
    // Hausa translations
    dashboard: "Dashboard",
    apprenticeships: "Horar da Aiki",
    applications: "Aikace-aikace",
    learning: "Koyo",
    digitalSkills: "Dabarun Dijital",
    jobPortal: "Hanyar Aiki",
    employers: "Ma'aikata",
    institutions: "Cibiyoyi",
    messages: "Saƙonni",
    analytics: "Nazarin Bayanai",
    search: "Bincika",
    settings: "Saituna",
    ghanaApprenticeship: "Horar da Aiki na Ghana",
    home: "Gida",
    about: "Game da Mu",
    contact: "Tuntuɓi Mu",
    login: "Shiga",
    register: "Yi Rijista",
    // Add more translations as needed
  },
  ga: {
    // Ga translations
    dashboard: "Dashboard",
    apprenticeships: "Nikasemɔ",
    applications: "Shia Niŋmɔi",
    learning: "Nikasemɔ",
    digitalSkills: "Digital Hesemɔ",
    jobPortal: "Nitsumɔ Portal",
    employers: "Nitsumɔ Hei",
    institutions: "Skul",
    messages: "Shiai",
    analytics: "Nɔŋŋ Nikasemɔ",
    search: "Taomɔ",
    settings: "Settings",
    ghanaApprenticeship: "Ghana Nikasemɔ",
    home: "Shia",
    about: "Wɔ He",
    contact: "Kɛ Wɔ Yana",
    login: "Bote Mli",
    register: "Ŋma Wo Gbɛi",
    // Add more translations as needed
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  // Load language preference from localStorage on client side
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && Object.keys(translations).includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }
  }, [])

  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem("language", language)
  }, [language])

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
