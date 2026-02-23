import type { Core } from "@strapi/strapi";

const projects = [
  {
    slug: "eazydata",
    title: { tr: "EazyData", en: "EazyData" },
    description: {
      tr: "Modern, güvenli ve ölçeklenebilir envanter yönetim sistemi. JWT kimlik doğrulama, PostgreSQL/SQLite veritabanı desteği, Docker ile konteynerizasyon, GitHub Actions ile CI/CD, Winston ile loglama, Google Gemini AI entegrasyonu ve React ile admin paneli.",
      en: "Modern, secure, and scalable inventory management system. JWT authentication, PostgreSQL/SQLite database support, Docker containerization, CI/CD with GitHub Actions, Winston logging, Google Gemini AI integration, and React admin panel.",
    },
    technologies: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "React",
      "Docker",
      "JWT",
      "Gemini AI",
      "WebSocket",
    ],
    language: "JavaScript",
    githubUrl: "https://github.com/alisanakbass/EazyData",
    featured: true,
    year: "2025",
  },
  {
    slug: "softt-learn-api",
    title: { tr: "SoftLearn API", en: "SoftLearn API" },
    description: {
      tr: "Eğitim platformu backend API'si. JWT tabanlı kimlik doğrulama, Student/Teacher/Admin rol yetkilendirmesi, Zod validasyon, Prisma ORM ile PostgreSQL yönetimi. TypeScript ile tam tip güvenliği sağlanmıştır.",
      en: "Education platform backend API. JWT-based authentication, Student/Teacher/Admin role authorization, Zod validation, PostgreSQL management with Prisma ORM. Full type safety with TypeScript.",
    },
    technologies: [
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Zod",
      "RBAC",
    ],
    language: "TypeScript",
    githubUrl: "https://github.com/alisanakbass/Softt_Learn_Api",
    featured: true,
    year: "2025",
  },
  {
    slug: "libraly-api",
    title: { tr: "LibralyApi", en: "LibralyApi" },
    description: {
      tr: "Kütüphane yönetim sistemi RESTful API. Kitap, yazar ve kategori yönetimi, okuma durumu takibi, değerlendirme sistemi. Express v5, Prisma ORM, PostgreSQL ve TypeScript ile geliştirilmiştir.",
      en: "Library management RESTful API. Book, author, and category management, reading status tracking, rating system. Built with Express v5, Prisma ORM, PostgreSQL, and TypeScript.",
    },
    technologies: [
      "TypeScript",
      "Express v5",
      "Prisma",
      "PostgreSQL",
      "Node.js",
    ],
    language: "TypeScript",
    githubUrl: "https://github.com/alisanakbass/LibralyApi",
    featured: true,
    year: "2025",
  },
  {
    slug: "aydin-mimar",
    title: { tr: "Günerler Mimarlık", en: "Günerler Mimarlık" },
    description: {
      tr: "Mimarlık ofisi için geliştirilen full-stack web sitesi. React (Vite) frontend, Node.js (Express) backend, JSON tabanlı veri yönetimi ve admin paneli. AWS EC2 üzerinde canlı yayında.",
      en: "Full-stack website for an architecture firm. React (Vite) frontend, Node.js (Express) backend, JSON-based data management and admin panel. Live on AWS EC2.",
    },
    technologies: ["React", "Vite", "Node.js", "Express", "AWS EC2"],
    language: "JavaScript",
    githubUrl: "https://github.com/alisanakbass/aydin-mimar",
    liveUrl: "http://35.158.106.113:3000",
    featured: true,
    year: "2026",
  },
  {
    slug: "web-veri-analizi",
    title: { tr: "Web Veri Analizi", en: "Web Data Analysis" },
    description: {
      tr: "Python ile geliştirilen web veri analizi ve scraping araçları. E-ticaret platformlarından veri çekimi, işleme ve analiz.",
      en: "Web data analysis and scraping tools built with Python. Data extraction, processing, and analysis from e-commerce platforms.",
    },
    technologies: ["Python", "Selenium", "BeautifulSoup", "Data Analysis"],
    language: "Python",
    githubUrl: "https://github.com/alisanakbass/Web-Veri-Analizi",
    featured: false,
    year: "2024",
  },
  {
    slug: "ayg-portal",
    title: { tr: "AYG Portal", en: "AYG Portal" },
    description: {
      tr: "C# ile geliştirilen kurumsal portal uygulaması. İş süreçleri yönetimi ve veri takibi.",
      en: "Enterprise portal application built with C#. Business process management and data tracking.",
    },
    technologies: ["C#", ".NET", "MSSQL"],
    language: "C#",
    githubUrl: "https://github.com/alisanakbass/AYG_PORTAL",
    featured: false,
    year: "2023",
  },
  {
    slug: "base-api",
    title: { tr: "Base API", en: "Base API" },
    description: {
      tr: "Yeni projeler için hazırlanmış backend API şablonu. Hızlı başlangıç için temel yapı ve konfigürasyon.",
      en: "Backend API boilerplate template for new projects. Basic structure and configuration for quick start.",
    },
    technologies: ["Node.js", "JavaScript", "Express"],
    language: "JavaScript",
    githubUrl: "https://github.com/alisanakbass/Base-Api",
    featured: false,
    year: "2025",
  },
];

const skills = [
  { name: "TypeScript", icon: "🔷", category: "Backend", level: 90 },
  { name: "Node.js", icon: "🟢", category: "Backend", level: 90 },
  { name: "Go", icon: "🐹", category: "Backend", level: 60 },
  { name: "JavaScript", icon: "🟡", category: "Backend", level: 85 },
  { name: "Python", icon: "🐍", category: "Backend", level: 70 },
  { name: "C#", icon: "🟣", category: "Backend", level: 55 },
  { name: "Prisma ORM", icon: "🔺", category: "Backend", level: 85 },
  { name: "Zod", icon: "🛡️", category: "Backend", level: 80 },
  { name: "Next.js", icon: "▲", category: "Frontend", level: 65 },
  { name: "React", icon: "⚛️", category: "Frontend", level: 60 },
  { name: "Tailwind CSS", icon: "🎨", category: "Frontend", level: 70 },
  { name: "PostgreSQL", icon: "🐘", category: "DevOps", level: 85 },
  { name: "MongoDB", icon: "🍃", category: "DevOps", level: 70 },
  { name: "Redis", icon: "🔴", category: "DevOps", level: 60 },
  { name: "MSSQL", icon: "📊", category: "DevOps", level: 60 },
  { name: "Git / GitHub", icon: "🔧", category: "DevOps", level: 85 },
  { name: "CI/CD", icon: "🔄", category: "DevOps", level: 55 },
  { name: "Clean Architecture", icon: "🏛️", category: "Other", level: 80 },
  { name: "JWT / RBAC", icon: "🔐", category: "Other", level: 80 },
  { name: "MQTT", icon: "📡", category: "Other", level: 60 },
  { name: "Socket.IO", icon: "🔌", category: "Other", level: 65 },
  { name: "Selenium", icon: "🤖", category: "Other", level: 70 },
];

const experiences = [
  {
    company: "TELAS Lastik Ar-Ge",
    role: { tr: "Backend Geliştirici", en: "Backend Developer" },
    startDate: "2024-01-01",
    endDate: "2024-10-31",
    description: {
      tr: "Node.js ve TypeScript ile type-safe RESTful API'ler geliştirdim. Zod şema doğrulama entegrasyonu ile runtime hatalarını önemli ölçüde azalttım. Prisma ORM ile PostgreSQL veri modellerini optimize ettim. Clean Architecture ve Layered Architecture prensiplerini uyguladım.",
      en: "Built type-safe RESTful APIs using Node.js and TypeScript, significantly reducing runtime errors. Integrated Zod schema validation to enforce strict request/response contracts. Optimized relational data models using Prisma ORM with PostgreSQL. Applied Clean Architecture and Layered Architecture principles.",
    },
    isCurrent: false,
  },
];

const education = [
  {
    school: "İskenderun Teknik Üniversitesi",
    degree: { tr: "Lisans", en: "B.S." },
    field: { tr: "Bilgisayar Mühendisliği", en: "Computer Engineering" },
    startDate: "2020",
    endDate: "2024",
    gpa: "3.00/4.00",
  },
];

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    console.log("--- STRAPI BOOTSTRAP STARTING ---");

    // 0. Ensure TR locale exists
    try {
      const locales = await strapi.query("plugin::i18n.locale").findMany();
      const hasTr = locales.some((l: any) => l.code === "tr");
      if (!hasTr) {
        console.log("Adding TR locale...");
        await strapi.query("plugin::i18n.locale").create({
          data: { name: "Turkish (tr)", code: "tr" },
        });
      }
    } catch (err) {
      console.error("Failed to ensure TR locale:", err.message);
    }

    strapi.log.info("--- Checking for data to migrate ---");

    // 1. Projects Migration
    console.log(
      `Searching for existing projects... count in code: ${projects.length}`,
    );
    for (const project of projects) {
      try {
        // 1a. Check/Create TR version
        let trRes = await strapi.documents("api::project.project").findFirst({
          filters: { slug: project.slug },
          locale: "tr",
        });

        if (!trRes) {
          console.log(`  Creating TR version for ${project.slug}`);
          trRes = await strapi.documents("api::project.project").create({
            data: {
              title: project.title.tr,
              slug: project.slug,
              description: project.description.tr,
              technologies: project.technologies,
              githubUrl: project.githubUrl,
              liveUrl: project.liveUrl,
              featured: project.featured,
              year: project.year,
              language: project.language,
              locale: "tr",
              status: "published",
            },
          });
        }

        // 1b. Check/Create EN version
        let enRes = await strapi.documents("api::project.project").findFirst({
          filters: { slug: project.slug },
          locale: "en",
        });

        if (!enRes && trRes) {
          console.log(
            `  Creating EN version for ${project.slug} (docId: ${trRes.documentId})`,
          );
          await strapi.documents("api::project.project").create({
            data: {
              documentId: trRes.documentId,
              title: project.title.en,
              slug: project.slug,
              description: project.description.en,
              technologies: project.technologies,
              githubUrl: project.githubUrl,
              liveUrl: project.liveUrl,
              featured: project.featured,
              year: project.year,
              language: project.language,
              locale: "en",
              status: "published",
            },
          });
        }
      } catch (err) {
        console.error(`Error migrating project ${project.slug}:`, err);
      }
    }

    // 2. Skills Migration
    for (const skill of skills) {
      const existing = await strapi.documents("api::skill.skill").findFirst({
        filters: { name: skill.name },
      });

      if (!existing) {
        strapi.log.info(`Creating skill: ${skill.name}`);
        await strapi.documents("api::skill.skill").create({
          data: {
            name: skill.name,
            icon: skill.icon,
            category: skill.category as any,
            level: skill.level,
            status: "published",
          },
        });
      }
    }

    // 3. Experience Migration
    for (const exp of experiences) {
      const existing = await strapi
        .documents("api::experience.experience")
        .findFirst({
          filters: { company: exp.company },
        });

      if (!existing) {
        strapi.log.info(`Creating experience: ${exp.company}`);
        const created = await strapi
          .documents("api::experience.experience")
          .create({
            data: {
              company: exp.company,
              role: exp.role.tr,
              startDate: exp.startDate,
              endDate: exp.endDate,
              description: exp.description.tr,
              isCurrent: exp.isCurrent,
              locale: "tr",
              status: "published",
            },
          });

        await strapi.documents("api::experience.experience").update({
          documentId: created.documentId,
          data: {
            role: exp.role.en,
            description: exp.description.en,
            locale: "en",
            status: "published",
          },
        });
      }
    }

    // 4. Education Migration
    for (const edu of education) {
      const existing = await strapi
        .documents("api::education.education")
        .findFirst({
          filters: { school: edu.school, startDate: edu.startDate },
        });

      if (!existing) {
        strapi.log.info(`Creating education: ${edu.school}`);
        const created = await strapi
          .documents("api::education.education")
          .create({
            data: {
              school: edu.school,
              degree: edu.degree.tr,
              field: edu.field.tr,
              startDate: edu.startDate,
              endDate: edu.endDate,
              gpa: edu.gpa,
              locale: "tr",
              status: "published",
            },
          });

        await strapi.documents("api::education.education").update({
          documentId: created.documentId,
          data: {
            degree: edu.degree.en,
            field: edu.field.en,
            locale: "en",
            status: "published",
          },
        });
      }
    }

    strapi.log.info("--- Migration check completed ---");

    // 5. Auto-assign Public Permissions
    try {
      const publicRole = await strapi
        .query("plugin::users-permissions.role")
        .findOne({ where: { type: "public" } });

      if (publicRole) {
        const permissionsToEnable = [
          "api::project.project.find",
          "api::project.project.findOne",
          "api::skill.skill.find",
          "api::skill.skill.findOne",
          "api::experience.experience.find",
          "api::experience.experience.findOne",
          "api::education.education.find",
          "api::education.education.findOne",
          "api::blog-post.blog-post.find",
          "api::blog-post.blog-post.findOne",
        ];

        for (const permission of permissionsToEnable) {
          const [api, type, controller, action] = permission.split(".");
          const actionParam = `${api}.${type}.${action}`;

          const existingPermission = await strapi
            .query("plugin::users-permissions.permission")
            .findOne({
              where: { action: actionParam, role: publicRole.id },
            });

          if (!existingPermission) {
            await strapi.query("plugin::users-permissions.permission").create({
              data: {
                action: actionParam,
                role: publicRole.id,
              },
            });
            strapi.log.info(`Enable permission: ${actionParam}`);
          }
        }
      }
    } catch (error) {
      strapi.log.error("Failed to set public permissions:", error.message);
    }
  },
};
