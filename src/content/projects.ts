import type { Text } from "@/lib/i18n";
import type { Project, ProjectImage } from "@/types/content";

/** Screenshots use made-up data, because both apps hold private information. */
function desktopScreenshot(src: string, alt: Text): ProjectImage {
  return { src, alt, width: 1920, height: 1350 };
}

function phoneScreenshot(src: string, alt: Text): ProjectImage {
  return { src, alt, width: 780, height: 1688 };
}

/** The owner worked in the same way on both projects. */
const contributions: Text[] = [
  {
    en: "I planned the product and wrote an issue for each task, describing what I wanted.",
    pt: "Planeei o produto e escrevi uma issue para cada tarefa, com a descrição do que queria.",
  },
  {
    en: "I set up a workflow in which AI builds each task and opens a pull request.",
    pt: "Montei um processo em que a IA desenvolve cada tarefa e abre um pull request.",
  },
  {
    en: "I reviewed the pull requests, tested the product and suggested changes.",
    pt: "Revi os pull requests, testei o produto e sugeri alterações.",
  },
  {
    en: "I automated a second review by GitHub Copilot, whose suggestions are read and applied, so the work does not rely on a single AI model.",
    pt: "Automatizei uma segunda revisão pelo GitHub Copilot, cujas sugestões são lidas e aplicadas, para o trabalho não depender de um só modelo de IA.",
  },
];

/** The empty `learnings` are not provided by the owner yet. */
export const projects: Project[] = [
  {
    slug: "mimo",
    title: "mimo",
    category: { en: "Web app", pt: "Aplicação web" },
    date: "2026-12",
    description: {
      en: "A personal planner and health tracker that keeps to-dos, habits, goals and everyday life in one friendly place.",
      pt: "Uma agenda pessoal e de saúde que reúne tarefas, hábitos, objetivos e o dia a dia num só lugar acolhedor.",
    },
    technologies: [
      "HTML",
      "JavaScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Playwright",
    ],
    featured: true,
    cover: desktopScreenshot("/projects/mimo/home.webp", {
      en: "The mimo home page, with the progress of the day, a mood check, to-dos and the schedule",
      pt: "A página inicial da mimo, com o progresso do dia, o registo de humor, as tarefas e o horário",
    }),
    caseStudy: {
      overview: {
        en: "mimo is an invite-only web app that can be installed on a phone or computer. Its home page shows what is left to do today, and the other pages cover planning, health, habits, meals, money and life shared with a household.",
        pt: "A mimo é uma aplicação web, de acesso por convite, que pode ser instalada no telemóvel ou no computador. A página inicial mostra o que falta fazer hoje, e as outras páginas tratam do planeamento, da saúde, dos hábitos, das refeições, do dinheiro e da vida partilhada em casa.",
      },
      objectives: [
        {
          en: "Bring planning, health and home life together in one app.",
          pt: "Juntar o planeamento, a saúde e a vida em casa numa só aplicação.",
        },
        {
          en: "Keep each person's information private.",
          pt: "Manter privada a informação de cada pessoa.",
        },
        {
          en: "Stay useful without an internet connection.",
          pt: "Continuar útil sem ligação à internet.",
        },
      ],
      functionalities: [
        {
          en: "A planner with to-dos, a calendar and grocery lists",
          pt: "Uma agenda com tarefas, calendário e listas de compras",
        },
        {
          en: "Habits with streaks, and goals with a vision board",
          pt: "Hábitos com sequências de dias e objetivos com um quadro de visão",
        },
        {
          en: "Health, meals, money and a journal",
          pt: "Saúde, refeições, dinheiro e um diário",
        },
        {
          en: "Lists shared with the people at home",
          pt: "Listas partilhadas com as pessoas de casa",
        },
        {
          en: "Reminders as notifications, and widgets for iPhone",
          pt: "Lembretes por notificação e widgets para iPhone",
        },
        {
          en: "An optional AI assistant that adds nothing until the person says yes",
          pt: "Um assistente de IA opcional, que não acrescenta nada sem a pessoa aceitar",
        },
      ],
      contributions,
      implementation: {
        en: "The pages are plain HTML and JavaScript, styled with Tailwind CSS. Supabase provides sign-in and a PostgreSQL database, whose rules decide who can see each row. Automated tests cover the rules of the app, its pages in a browser, accessibility and the privacy of the database.",
        pt: "As páginas são feitas em HTML e JavaScript, com estilos em Tailwind CSS. O Supabase trata do início de sessão e da base de dados PostgreSQL, cujas regras decidem quem pode ver cada registo. Testes automáticos verificam as regras da aplicação, as páginas num navegador, a acessibilidade e a privacidade da base de dados.",
      },
      challenges: [
        {
          challenge: {
            en: "Changes made without a connection",
            pt: "Alterações feitas sem ligação",
          },
          solution: {
            en: "Most changes wait on the device and are sent when the connection returns. Money data is never kept on the device.",
            pt: "A maioria das alterações espera no dispositivo e é enviada quando a ligação volta. Os dados de dinheiro nunca ficam guardados no dispositivo.",
          },
        },
        {
          challenge: {
            en: "Keeping accounts apart",
            pt: "Separar as contas",
          },
          solution: {
            en: "Every table has its own access rules, and a test checks that one account cannot read or change what belongs to another.",
            pt: "Cada tabela tem as suas regras de acesso, e um teste confirma que uma conta não consegue ler nem alterar o que pertence a outra.",
          },
        },
      ],
      learnings: [],
      screenshots: [
        desktopScreenshot("/projects/mimo/planner.webp", {
          en: "The planner, with to-dos and a calendar",
          pt: "A agenda, com tarefas e calendário",
        }),
        desktopScreenshot("/projects/mimo/habits.webp", {
          en: "The habits page, with the days each habit was done",
          pt: "A página de hábitos, com os dias em que cada um foi cumprido",
        }),
        desktopScreenshot("/projects/mimo/insights.webp", {
          en: "The insights page, with charts of recent progress",
          pt: "A página de análise, com gráficos do progresso recente",
        }),
        phoneScreenshot("/projects/mimo/home-phone.webp", {
          en: "The home page on a phone",
          pt: "A página inicial no telemóvel",
        }),
      ],
    },
  },
  {
    slug: "our-family-kitchen",
    title: "Our Family Kitchen",
    category: {
      en: "Web and mobile app",
      pt: "Aplicação web e móvel",
    },
    date: "2026-12",
    description: {
      en: "A private cookbook where a family collects its recipes, plans the week and shares what it cooked.",
      pt: "Um livro de receitas privado onde uma família junta as suas receitas, planeia a semana e partilha o que cozinhou.",
    },
    technologies: [
      "TypeScript",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    featured: true,
    cover: desktopScreenshot("/projects/our-family-kitchen/recipes.webp", {
      en: "The recipe book, with a search field, filters and recipe cards",
      pt: "O livro de receitas, com pesquisa, filtros e cartões de receitas",
    }),
    caseStudy: {
      overview: {
        en: "Our Family Kitchen is an invite-only cookbook in English and Portuguese. One project produces the website and the apps for iPhone and Android, so the family can use it on any device.",
        pt: "Our Family Kitchen é um livro de receitas em inglês e português, de acesso por convite. Um único projeto dá origem ao site e às aplicações para iPhone e Android, para a família o poder usar em qualquer dispositivo.",
      },
      objectives: [
        {
          en: "Keep a family's recipes, and the stories behind them, in one place.",
          pt: "Guardar num só lugar as receitas de uma família e as histórias por trás delas.",
        },
        {
          en: "Help with the whole meal, from planning to shopping and cooking.",
          pt: "Ajudar em toda a refeição, do planeamento às compras e à cozinha.",
        },
        {
          en: "Work in both languages and on every device.",
          pt: "Funcionar nas duas línguas e em todos os dispositivos.",
        },
      ],
      functionalities: [
        {
          en: "Recipes with search, categories, ratings and comments",
          pt: "Receitas com pesquisa, categorias, avaliações e comentários",
        },
        {
          en: "New recipes from a link or from a photo of a recipe",
          pt: "Novas receitas a partir de uma ligação ou da fotografia de uma receita",
        },
        {
          en: "A weekly meal planner that builds the shopping list",
          pt: "Um plano semanal de refeições que cria a lista de compras",
        },
        {
          en: "Ingredient amounts for any number of people, and swap ideas",
          pt: "Quantidades para qualquer número de pessoas e ideias de substituição",
        },
        {
          en: "A cooking view with timers",
          pt: "Um modo de cozinha com temporizadores",
        },
        {
          en: "A feed where the family shares what it cooked",
          pt: "Um mural onde a família partilha o que cozinhou",
        },
      ],
      contributions: [
        ...contributions,
        {
          en: "I created and refined the logo with Google Stitch, and used it to explore ideas for the design of the website.",
          pt: "Criei e melhorei o logótipo com o Google Stitch, que usei também para explorar ideias para o design do site.",
        },
      ],
      implementation: {
        en: "The app is written in TypeScript with React Native and Expo. Supabase handles sign-in, photos and a PostgreSQL database that only shows a family its own recipes. Small server functions import, scan and translate recipes.",
        pt: "A aplicação é escrita em TypeScript, com React Native e Expo. O Supabase trata do início de sessão, das fotografias e de uma base de dados PostgreSQL que só mostra a cada família as suas receitas. Pequenas funções no servidor importam, digitalizam e traduzem receitas.",
      },
      challenges: [
        {
          challenge: {
            en: "The same ingredient written in different ways",
            pt: "O mesmo ingrediente escrito de formas diferentes",
          },
          solution: {
            en: "Each wording gets one standard name, so the shopping list shows a single line for it in the language of the app.",
            pt: "Cada forma de escrever recebe um nome comum, e a lista de compras mostra uma só linha, na língua da aplicação.",
          },
        },
      ],
      learnings: [],
      screenshots: [
        desktopScreenshot("/projects/our-family-kitchen/recipe.webp", {
          en: "A recipe, with its rating, actions and ingredients",
          pt: "Uma receita, com a avaliação, as ações e os ingredientes",
        }),
        desktopScreenshot("/projects/our-family-kitchen/planner.webp", {
          en: "The meal planner for one week",
          pt: "O plano de refeições de uma semana",
        }),
        desktopScreenshot("/projects/our-family-kitchen/shopping-list.webp", {
          en: "The shopping list made from the planned meals",
          pt: "A lista de compras criada a partir das refeições planeadas",
        }),
        phoneScreenshot("/projects/our-family-kitchen/home-phone.webp", {
          en: "The home page on a phone",
          pt: "A página inicial no telemóvel",
        }),
      ],
    },
  },
];
