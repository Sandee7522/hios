import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import {
  Categories,
  CourseDetails,
  Courses,
  Lessons,
  Modules,
  Quizzes,
  UserDetails,
  UserRoles,
  Users,
} from "./src/models/schemaModal.js";

const courses = [
  {
    title: "Frontend Development",
    slug: "frontend-development",
    category: "Development",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    level: "beginner",
    price: 4999,
    format: "Live + Recorded",
    description: "Build responsive interfaces with HTML5, CSS3, JavaScript, React.js, real-world projects, and a completion certificate.",
    shortDescription: "Master modern frontend development and responsive React interfaces.",
    requirements: ["Basic computer skills", "A modern browser", "No prior coding experience required"],
    whatYouWillLearn: ["Semantic HTML5", "Modern CSS3", "JavaScript fundamentals", "React.js", "Responsive UI", "Project deployment"],
    tags: ["frontend", "html", "css", "javascript", "react"],
    modules: [
      ["Introduction", "Understand frontend development and the VELHU learning workflow."],
      ["HTML5 Foundations", "Build accessible page structure with semantic HTML5."],
      ["CSS3 Styling", "Create polished layouts using modern CSS and responsive techniques."],
      ["Modern JavaScript", "Learn variables, functions, DOM APIs, events, and asynchronous code."],
      ["React.js Development", "Build reusable components, stateful interfaces, and routed applications."],
      ["Responsive Projects", "Create portfolio-ready responsive projects for the real world."],
      ["Final Project & Certificate", "Complete the final assessment and submit the course project."],
    ],
  },
  {
    title: "Backend Development",
    slug: "backend-development",
    category: "Development",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    level: "intermediate",
    price: 5999,
    format: "Live + Recorded",
    description: "Create secure APIs and scalable server applications using Node.js, Express, SQL/MongoDB, authentication, and deployment.",
    shortDescription: "Build REST APIs and secure backend systems with Node.js.",
    requirements: ["JavaScript basics", "Understanding of HTTP", "A code editor"],
    whatYouWillLearn: ["Node.js", "Express", "REST APIs", "SQL and MongoDB", "Authentication", "Deployment"],
    tags: ["backend", "nodejs", "express", "mongodb", "sql"],
    modules: [
      ["Introduction", "Understand backend architecture and the course roadmap."],
      ["Node.js Fundamentals", "Build server-side programs with Node.js and the npm ecosystem."],
      ["Express & Middleware", "Create clean routes, middleware, validation, and API responses."],
      ["REST API Development", "Design resource-based APIs and implement CRUD operations."],
      ["Databases", "Model and integrate SQL and MongoDB data."],
      ["Authentication & Security", "Implement login, authorization, password security, and API protection."],
      ["Deployment & Certificate", "Test, deploy, document, and submit a backend capstone."],
    ],
  },
  {
    title: "Full Stack Development",
    slug: "full-stack-development",
    category: "Development",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    level: "beginner",
    price: 12999,
    format: "Live Interactive",
    description: "Learn complete MERN/full-stack development with end-to-end capstones, Git, deployment, doubt sessions, career assistance, and certificate.",
    shortDescription: "Build complete web applications from interface to deployment.",
    requirements: ["Basic computer skills", "Interest in web development", "Commitment to weekly projects"],
    whatYouWillLearn: ["Complete MERN stack", "Frontend and backend integration", "Git and deployment", "Capstone projects", "Career assistance"],
    tags: ["full-stack", "mern", "react", "nodejs", "mongodb"],
    modules: [
      ["Introduction", "Set learning goals and understand the full-stack workflow."],
      ["Frontend Foundations", "Build responsive React interfaces and reusable components."],
      ["Backend Foundations", "Create Express services, REST APIs, and secure authentication."],
      ["Database Integration", "Connect applications to MongoDB and structure application data."],
      ["Git & Testing", "Use version control and test features throughout the project."],
      ["Deployment", "Publish and monitor a complete full-stack application."],
      ["Capstone & Career Support", "Complete an end-to-end project and prepare for interviews."],
    ],
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    category: "Marketing",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    level: "beginner",
    price: 3999,
    format: "Live + Recorded",
    description: "Master SEO, social media growth, performance ads, content strategy, analytics, campaign planning, and a completion certificate.",
    shortDescription: "Build practical skills across organic and performance marketing.",
    requirements: ["Basic understanding of social media", "Curiosity about brands and audiences", "No prior marketing experience required"],
    whatYouWillLearn: ["SEO", "Social media growth", "Performance ads", "Content strategy", "Analytics", "Campaign planning"],
    tags: ["seo", "social-media", "performance-ads", "content", "analytics"],
    modules: [
      ["Introduction", "Understand the digital marketing funnel and campaign landscape."],
      ["SEO Fundamentals", "Learn keyword research, on-page optimization, and technical SEO basics."],
      ["Social Media Growth", "Create audience-led content plans and organic growth strategies."],
      ["Performance Advertising", "Structure, launch, test, and optimize paid campaigns."],
      ["Content Strategy", "Plan useful content and build a consistent brand voice."],
      ["Analytics & Reporting", "Measure traffic, engagement, conversions, and campaign performance."],
      ["Campaign Project & Certificate", "Create a complete campaign plan and earn the certificate."],
    ],
  },
  {
    title: "Free Webinars with Certificate",
    slug: "free-webinars-with-certificate",
    category: "Free",
    thumbnail: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=85",
    level: "beginner",
    price: 0,
    format: "Live Session",
    description: "Attend free expert-led live workshops on coding, AI tools, and career growth and receive an instant participation certificate.",
    shortDescription: "Join free live learning sessions and earn a participation certificate.",
    requirements: ["A modern browser", "Stable internet connection", "Curiosity to learn"],
    whatYouWillLearn: ["Coding fundamentals", "Modern AI tools", "Career planning", "Live mentor interaction", "Certificate participation"],
    tags: ["free", "webinar", "certificate", "ai", "career"],
    modules: [
      ["Introduction", "Understand webinar expectations and join the VELHU learning community."],
      ["Coding Essentials Webinar", "Explore practical coding concepts and developer workflows."],
      ["AI Tools Webinar", "Learn how to use AI tools responsibly for study and productivity."],
      ["Career Growth Webinar", "Build a focused action plan for a technology career."],
      ["Certificate Participation", "Complete the participation activity and receive the webinar certificate."],
    ],
  },
];

function slugify(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function seed() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing in .env");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected.");

  let instructorRole = await UserRoles.findOne({ user_type: "instructor" });
  if (!instructorRole) {
    instructorRole = await UserRoles.create({
      user_type: "instructor",
      description: "VELHU course instructor",
    });
  }

  let instructor = await Users.findOne({ email: "mentor@velhu.in" });
  if (!instructor) {
    instructor = await Users.create({
      name: "VELHU Expert Mentor",
      email: "mentor@velhu.in",
      password: await bcrypt.hash("Velhu@Seeder123", 12),
      role_id: instructorRole._id,
      isEmailVerified: true,
    });
  }

  await UserDetails.findOneAndUpdate(
    { user_id: instructor._id },
    {
      $set: {
        bio: "Expert educator and mentor at VELHU.",
        phone: "+91 83684 27931",
        username: "velhu-expert-mentor",
        instructorStatus: "approved",
      },
    },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );

  const categories = {};
  for (const name of ["Development", "Marketing", "Free"]) {
    categories[name] = await Categories.findOneAndUpdate(
      { slug: slugify(name) },
      {
        $set: {
          name,
          description: name === "Free" ? "Free VELHU webinars and certificate workshops" : `${name} courses at VELHU`,
          isActive: true,
        },
        $setOnInsert: { slug: slugify(name) },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
  }

  const exactSlugs = courses.map((course) => course.slug);
  const unrelatedCourses = await Courses.find(
    { slug: { $nin: exactSlugs } },
    { _id: 1 },
  ).lean();
  const unrelatedCourseIds = unrelatedCourses.map((course) => course._id);
  if (unrelatedCourseIds.length > 0) {
    await CourseDetails.deleteMany({ courseId: { $in: unrelatedCourseIds } });
    await Quizzes.deleteMany({ courseId: { $in: unrelatedCourseIds } });
    await Lessons.deleteMany({ courseId: { $in: unrelatedCourseIds } });
    await Modules.deleteMany({ courseId: { $in: unrelatedCourseIds } });
    await Courses.deleteMany({ _id: { $in: unrelatedCourseIds } });
  }

  for (const data of courses) {
    const oldCourse = await Courses.findOne({ slug: data.slug });
    if (oldCourse) {
      await CourseDetails.deleteMany({ courseId: oldCourse._id });
      await Quizzes.deleteMany({ courseId: oldCourse._id });
      await Lessons.deleteMany({ courseId: oldCourse._id });
      await Modules.deleteMany({ courseId: oldCourse._id });
      await Courses.deleteOne({ _id: oldCourse._id });
    }

    const course = await Courses.create({
      title: data.title,
      slug: data.slug,
      description: data.description,
      shortDescription: data.shortDescription,
      thumbnail: data.thumbnail,
      previewVideo: "",
      instructorId: instructor._id,
      categoryId: categories[data.category]._id,
      level: data.level,
      courseLanguage: "English",
      price: data.price,
      discount: 0,
      totalFee: data.price,
      currency: "INR",
      partialPaymentEnabled: data.price > 0,
      minimumPayment: data.price > 0 ? Math.round(data.price * 0.25) : 0,
      duration: { hours: data.price === 0 ? 6 : data.title === "Full Stack Development" ? 120 : data.title === "Backend Development" ? 56 : data.title === "Frontend Development" ? 48 : 40, minutes: 0 },
      requirements: data.requirements,
      whatYouWillLearn: data.whatYouWillLearn,
      tags: data.tags,
      status: "published",
      isPublished: true,
      publishedAt: new Date(),
    });

    await CourseDetails.create({
      courseId: course._id,
      instructorId: instructor._id,
      detailedDescription: data.description,
      courseOutline: `${data.format} VELHU program with structured modules, hands-on projects, mentor support, and a completion certificate.`,
      teacherName: instructor.name,
      teacherDesignation: "VELHU Expert Mentor",
      teacherBio: "Industry-focused educator delivering practical, career-ready learning at VELHU.",
      teacherImg: "",
      demoVideo: "",
      syllabus: data.modules.map(([title, description]) => ({ title, description })),
      faqs: [
        {
          question: "Is this course suitable for beginners?",
          answer: data.level === "intermediate" ? "Some prior JavaScript or programming fundamentals are recommended." : "Yes. The course starts with foundational concepts and progresses step by step.",
        },
        {
          question: "Does this course include a certificate?",
          answer: "Yes. Eligible learners receive a VELHU completion or participation certificate.",
        },
      ],
      targetAudience: ["Students", "Working professionals", "Career switchers"],
      prerequisites: data.requirements,
      certificateEnabled: true,
    });

    let finalLesson = null;

    for (let index = 0; index < data.modules.length; index += 1) {
      const [moduleName, moduleDescription] = data.modules[index];
      const module = await Modules.create({
        courseId: course._id,
        title: `Module ${String(index + 1).padStart(2, "0")}`,
        description: moduleName === "Introduction" ? `Introduction: ${moduleDescription}` : moduleDescription,
        order: index + 1,
        isPublished: true,
      });

      finalLesson = await Lessons.create({
        courseId: course._id,
        moduleId: module._id,
        title: moduleName,
        description: moduleDescription,
        content: `${moduleName}\n\n${moduleDescription}\n\nComplete the practical exercise and review the mentor feedback.`,
        videoUrl: "",
        order: 1,
        completed: false,
        isPublished: true,
      });
    }

    const quizQuestions = [
      {
        title: `${data.title} Knowledge Check 1`,
        content: `Which outcome best reflects the goal of ${data.title}?`,
        options: [
          { text: "Build practical skills through structured learning and projects", isCorrect: true },
          { text: "Memorize definitions without practice", isCorrect: false },
          { text: "Avoid mentor and peer support", isCorrect: false },
          { text: "Skip assessments and project work", isCorrect: false },
        ],
        explanation: "VELHU learning combines structured lessons, practical projects, mentor support, and assessments.",
        difficulty: "easy",
      },
      {
        title: `${data.title} Knowledge Check 2`,
        content: `Which learning activity is most important for mastering ${data.title}?`,
        options: [
          { text: "Complete hands-on projects and apply feedback", isCorrect: true },
          { text: "Watch lessons only once", isCorrect: false },
          { text: "Ignore practical exercises", isCorrect: false },
          { text: "Skip the course modules", isCorrect: false },
        ],
        explanation: "Hands-on projects help learners convert concepts into practical, career-ready skills.",
        difficulty: "medium",
      },
      {
        title: `${data.title} Knowledge Check 3`,
        content: `Which VELHU learning resource supports progress in ${data.title}?`,
        options: [
          { text: "Mentor support and a completion certificate", isCorrect: true },
          { text: "Unstructured study only", isCorrect: false },
          { text: "No project review", isCorrect: false },
          { text: "No final assessment", isCorrect: false },
        ],
        explanation: "Mentor guidance, practical projects, assessments, and certificates provide measurable learning outcomes.",
        difficulty: "medium",
      },
    ];

    for (const question of quizQuestions) {
      await Quizzes.create({
        userId: instructor._id,
        lessonId: finalLesson._id,
        courseId: course._id,
        type: "mcq",
        title: question.title,
        content: question.content,
        options: question.options,
        explanation: question.explanation,
        points: 5,
        difficulty: question.difficulty,
        isAnswered: false,
      });
    }

    console.log(`Seeded ${data.title}`);
  }

  console.log("VELHU seed data completed successfully.");
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error("VELHU seed data failed:", error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
