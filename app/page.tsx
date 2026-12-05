"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Language = "pt" | "en";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState<Language>("pt");
  const [languageOpen, setLanguageOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);

  const languageMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const savedLanguage = localStorage.getItem(
      "language"
    ) as Language | null;

    if (savedTheme === "light") {
      setDarkMode(false);
    }

    if (savedLanguage === "pt" || savedLanguage === "en") {
      setLanguage(savedLanguage);
    } else {
      const browserLanguage = navigator.language.toLowerCase();

      if (!browserLanguage.startsWith("pt")) {
        setLanguage("en");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language === "pt" ? "pt-PT" : "en";
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target as Node)
      ) {
        setLanguageOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const copyText = async (label: string, value: string) => {
    await navigator.clipboard.writeText(value);

    setCopied(label);

    setTimeout(() => {
      setCopied(null);
    }, 1800);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const translations = {
    pt: {
      nav: {
        menu: "Menu",
        about: "Sobre",
        education: "Formação",
        experience: "Experiência",
        projects: "Projetos",
        knowledge: "Conhecimentos",
        contact: "Contacto",
      },

      hero: {
        eyebrow: "Estudante de Engenharia Informática",

        description:
          "Estudante de Engenharia Informática na UTAD, interessado em tecnologia, desenvolvimento de software e novas oportunidades para aprender, criar e evoluir.",

        download: "Download CV",
        github: "GitHub",
      },

      about: {
        label: "Sobre mim",

        title: "Curioso por tecnologia e sempre disposto a aprender.",

        paragraphs: [
          "Sou estudante de Engenharia Informática na Universidade de Trás-os-Montes e Alto Douro.",

          "Considero-me uma pessoa responsável, organizada, carismática e com facilidade em trabalhar em equipa.",

          "Procuro oportunidades onde possa continuar a aprender, aplicar os conhecimentos adquiridos no curso e desenvolver experiência profissional.",
        ],
      },

      education: {
        label: "Formação",

        title: "Percurso académico",

        computerEngineering: "Licenciatura em Engenharia Informática",

        university: "Universidade de Trás-os-Montes e Alto Douro",

        universityDate: "2023 — Atual",

        secondaryCourse: "Curso de Ciências Socioeconómicas",

        secondarySchool: "Escola Secundária São Pedro",

        secondaryDate: "2020 — 2023",
      },

      experience: {
        label: "Experiência",

        title: "Experiência profissional",

        items: [
          {
            role: "Operador de Loja",
            company: "Worten — Vila Real",
            year: "2025 — Atual",
          },

          {
            role: "Operador de Loja",
            company: "SportZone — Vila Real",
            year: "2025",
          },

          {
            role: "Voluntariado Jovem para a Natureza e Florestas",
            company: "IPDJ",
            year: "2022 — 2024",
          },
        ],
      },

      projects: {
        label: "Projetos",

        title: "Alguns projetos que desenvolvi.",

        github: "Ver GitHub",

        items: [
          {
            number: "01",
            title: "Moodle CSV Tool",

            description:
              "Aplicação desenvolvida para importar perguntas em CSV, converter conteúdos para Moodle XML e gerir quizzes.",

            tech: ["Python", "Flask"],
          },

          {
            number: "02",
            title: "Text Normalizer",

            description:
              "Ferramenta para extrair, limpar e normalizar texto de documentos, com deteção de idioma e processamento de conteúdo.",

            tech: ["Python", "Streamlit"],
          },

          {
            number: "03",
            title: "Portfolio Website",

            description:
              "Portfolio pessoal criado para apresentar formação, experiência e projetos através de uma experiência web moderna.",

            tech: ["Next.js", "TypeScript"],
          },
        ],
      },

      knowledge: {
        label: "Conhecimentos",

        title: "Áreas abordadas ao longo da licenciatura.",

        items: [
          {
            number: "01",

            title: "Programação & Algoritmos",

            description:
              "Programação procedural, orientada a objetos e funcional, algoritmos e estruturas de dados.",
          },

          {
            number: "02",

            title: "Software & Desenvolvimento",

            description:
              "Engenharia de software, planeamento e desenvolvimento, gestão de projetos e programação multiplataforma.",
          },

          {
            number: "03",

            title: "Dados & Sistemas",

            description:
              "Bases de dados, introdução à ciência dos dados, sistemas operativos e redes de dados.",
          },

          {
            number: "04",

            title: "Computação & Interfaces",

            description:
              "Computação gráfica, interação pessoa-computador e fundamentos de compiladores.",
          },

          {
            number: "05",

            title: "Fundamentos Computacionais",

            description:
              "Matemática discreta, métodos computacionais, métodos estatísticos, álgebra linear e análise matemática.",
          },
        ],
      },

      languages: {
        label: "Idiomas",

        items: [
          {
            language: "Português",
            level: "Nativo",
          },

          {
            language: "Inglês",
            level: "Intermédio",
          },

          {
            language: "Espanhol",
            level: "Básico",
          },

          {
            language: "Francês",
            level: "Básico",
          },
        ],
      },

      contact: {
        label: "Contacto",

        title: "Vamos falar.",

        description:
          "Estou disponível para novas oportunidades, projetos e desafios na área da tecnologia.",

        email: "Email",

        phone: "Telefone",

        location: "Localização",

        github: "GitHub",

        copy: "Copiar",

        copied: "Copiado ✓",

        locationValue: "Vila Real, Portugal",
      },

      themeTitle: "Alterar tema",

      topTitle: "Voltar ao topo",
    },

    en: {
      nav: {
        menu: "Menu",
        about: "About",
        education: "Education",
        experience: "Experience",
        projects: "Projects",
        knowledge: "Knowledge",
        contact: "Contact",
      },

      hero: {
        eyebrow: "Computer Engineering Student",

        description:
          "Computer Engineering student at UTAD, interested in technology, software development and new opportunities to learn, build and grow.",

        download: "Download CV",

        github: "GitHub",
      },

      about: {
        label: "About me",

        title: "Curious about technology and always willing to learn.",

        paragraphs: [
          "I am a Computer Engineering student at the University of Trás-os-Montes and Alto Douro.",

          "I consider myself responsible, organized, approachable and comfortable working as part of a team.",

          "I am looking for opportunities where I can continue learning, apply the knowledge gained throughout my degree and build professional experience.",
        ],
      },

      education: {
        label: "Education",

        title: "Academic background",

        computerEngineering: "Bachelor's Degree in Computer Engineering",

        university: "University of Trás-os-Montes and Alto Douro",

        universityDate: "2023 — Current",

        secondaryCourse: "Socioeconomic Sciences",

        secondarySchool: "São Pedro Secondary School",

        secondaryDate: "2020 — 2023",
      },

      experience: {
        label: "Experience",

        title: "Professional experience",

        items: [
          {
            role: "Retail Assistant",
            company: "Worten — Vila Real",
            year: "2025 — Current",
          },

          {
            role: "Retail Assistant",
            company: "SportZone — Vila Real",
            year: "2025",
          },

          {
            role: "Youth Volunteer for Nature and Forests",
            company: "IPDJ",
            year: "2022 — 2024",
          },
        ],
      },

      projects: {
        label: "Projects",

        title: "Some projects I have developed.",

        github: "View GitHub",

        items: [
          {
            number: "01",

            title: "Moodle CSV Tool",

            description:
              "Application developed to import questions from CSV files, convert content into Moodle XML and manage quizzes.",

            tech: ["Python", "Flask"],
          },

          {
            number: "02",

            title: "Text Normalizer",

            description:
              "Tool designed to extract, clean and normalize text from documents, including language detection and content processing.",

            tech: ["Python", "Streamlit"],
          },

          {
            number: "03",

            title: "Portfolio Website",

            description:
              "Personal portfolio created to present my education, experience and projects through a modern web experience.",

            tech: ["Next.js", "TypeScript"],
          },
        ],
      },

      knowledge: {
        label: "Knowledge",

        title: "Areas covered throughout my degree.",

        items: [
          {
            number: "01",

            title: "Programming & Algorithms",

            description:
              "Procedural, object-oriented and functional programming, algorithms and data structures.",
          },

          {
            number: "02",

            title: "Software & Development",

            description:
              "Software engineering, planning and development, project management and cross-platform programming.",
          },

          {
            number: "03",

            title: "Data & Systems",

            description:
              "Databases, introduction to data science, operating systems and data networks.",
          },

          {
            number: "04",

            title: "Computing & Interfaces",

            description:
              "Computer graphics, human-computer interaction and compiler fundamentals.",
          },

          {
            number: "05",

            title: "Computational Foundations",

            description:
              "Discrete mathematics, computational methods, statistics, linear algebra and mathematical analysis.",
          },
        ],
      },

      languages: {
        label: "Languages",

        items: [
          {
            language: "Portuguese",
            level: "Native",
          },

          {
            language: "English",
            level: "Intermediate",
          },

          {
            language: "Spanish",
            level: "Basic",
          },

          {
            language: "French",
            level: "Basic",
          },
        ],
      },

      contact: {
        label: "Contact",

        title: "Let's talk.",

        description:
          "I am open to new opportunities, projects and challenges in the technology field.",

        email: "Email",

        phone: "Phone",

        location: "Location",

        github: "GitHub",

        copy: "Copy",

        copied: "Copied ✓",

        locationValue: "Vila Real, Portugal",
      },

      themeTitle: "Change theme",

      topTitle: "Back to top",
    },
  };

  const t = translations[language];

  const theme = darkMode
    ? {
        page: "bg-[#080808] text-[#f5f5f5]",

        header: "bg-[#080808]/95 border-white/10",

        card: "bg-[#111111] border-white/10",

        muted: "text-zinc-400",

        subtle: "text-zinc-500",

        border: "border-white/10",

        secondaryButton:
          "border-white/15 text-white hover:border-[#9A6B4A] hover:bg-[#9A6B4A]/15",

        dropdown: "bg-[#111111] border-white/10",

        dropdownHover: "hover:bg-white/5",
      }
    : {
        page: "bg-[#F7F5F2] text-[#171717]",

        header: "bg-[#F7F5F2]/95 border-black/10",

        card: "bg-white border-black/10",

        muted: "text-zinc-600",

        subtle: "text-zinc-500",

        border: "border-black/10",

        secondaryButton:
          "border-black/15 text-black hover:border-[#9A6B4A] hover:bg-[#9A6B4A]/10",

        dropdown: "bg-white border-black/10",

        dropdownHover: "hover:bg-black/5",
      };

  const circleRadius = 22;

  const circleCircumference = 2 * Math.PI * circleRadius;

  const circleOffset =
    circleCircumference - (scrollProgress / 100) * circleCircumference;

  const sectionClass = `
    mx-5 max-w-[calc(100%-2.5rem)]
    scroll-mt-28
    border-t
    py-12

    sm:mx-6
    sm:max-w-[calc(100%-3rem)]
    sm:py-20

    md:mx-auto
    md:max-w-6xl
    md:scroll-mt-20
    md:px-6
    md