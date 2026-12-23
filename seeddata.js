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
  Reviews,
  UserDetails,
  UserRoles,
  Users,
} from "./src/models/schemaModal.js";

const exactCategories = [
  "Data Science & Analytics",
  "AI/ML Engineering",
  "Digital Marketing With AI",
  "Banking & Finance",
  "The Marketing Garage",
  "Software Development Courses",
  "DSA Courses",
  "Video Editing",
];

const courseSeed = [
  ["Data Science & Analytics", "Data Analytics with Excel, SQL & Power BI", "data-analytics-excel-sql-power-bi", "beginner", "Live + Recorded", 5999, "Learn data cleaning, SQL querying, dashboard design, and business reporting through practical analytics projects.", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85", ["Analytics Foundations", "Excel for Data", "SQL Queries", "Power BI Dashboards", "Business Case Studies", "Analytics Capstone"]],
  ["Data Science & Analytics", "Python for Data Science", "python-for-data-science", "intermediate", "Live Interactive", 8999, "Build Python data workflows for EDA, visualization, statistics, machine learning, and portfolio-ready reports.", "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=85", ["Python Data Foundations", "NumPy and Pandas", "Visualization", "Statistics", "Machine Learning Basics", "Data Science Project"]],
  ["AI/ML Engineering", "Applied AI & Machine Learning", "applied-ai-machine-learning", "intermediate", "Live + Recorded", 11999, "Train, evaluate, and deploy practical machine learning systems with scikit-learn, Python, and MLOps fundamentals.", "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85", ["ML Foundations", "Feature Engineering", "Model Training", "Evaluation", "Deployment", "Production ML Project"]],
  ["AI/ML Engineering", "Generative AI Application Engineering", "generative-ai-app-engineering", "advanced", "Live Interactive", 13999, "Create production-minded AI applications using LLM APIs, RAG pipelines, prompt patterns, agents, and safety checks.", "https://images.unsplash.com/photo-1676299081847-7d18d0b3c1c7?auto=format&fit=crop&w=1200&q=85", ["LLM Fundamentals", "Prompt Engineering", "RAG Pipelines", "AI Agents", "Evaluation and Safety", "Generative AI Capstone"]],
  ["Digital Marketing With AI", "AI-Powered Digital Marketing", "ai-powered-digital-marketing", "beginner", "Live + Recorded", 4999, "Plan SEO, content, social media, and paid campaigns with responsible AI workflows and clear performance measurement.", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85", ["Marketing Fundamentals", "AI for Research", "SEO Strategy", "Social Campaigns", "Performance Ads", "Campaign Analytics"]],
  ["Digital Marketing With AI", "Social Media Growth & Content AI", "social-media-growth-content-ai", "beginner", "Live Interactive", 4499, "Build audience-first content systems, short-form campaigns, creator workflows, and AI-assisted reporting.", "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=85", ["Audience Research", "Content Strategy", "Short-Form Content", "AI Creative Workflow", "Community Growth", "Growth Project"]],
  ["Banking & Finance", "Banking Operations & Compliance", "banking-operations-compliance", "beginner", "Live + Recorded", 6999, "Understand retail banking operations, customer service, KYC, AML, risk controls, and regulatory processes.", "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=85", ["Indian Banking Landscape", "Accounts and Payments", "KYC and AML", "Risk and Compliance", "Customer Operations", "Banking Simulation"]],
  ["Banking & Finance", "Financial Analysis & Wealth Planning", "financial-analysis-wealth-planning", "intermediate", "Live Interactive", 7999, "Analyze financial statements, investments, mutual funds, insurance, taxes, and goal-based wealth plans.", "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85", ["Personal Finance", "Financial Statements", "Investment Products", "Tax Planning", "Risk Profiling", "Client Plan Project"]],
  ["The Marketing Garage", "Brand Building Bootcamp", "brand-building-bootcamp", "beginner", "Live + Recorded", 3999, "Create memorable brands through positioning, identity systems, storytelling, launch strategy, and audience research.", "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1200&q=85", ["Brand Strategy", "Positioning", "Visual Identity", "Brand Storytelling", "Launch Planning", "Brand Project"]],
  ["The Marketing Garage", "Performance Marketing Garage", "performance-marketing-garage", "intermediate", "Live Interactive", 6499, "Execute measurable paid media campaigns across funnels, audiences, creative testing, attribution, and optimization.", "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=85", ["Performance Funnel", "Tracking Setup", "Audience Strategy", "Creative Testing", "Campaign Optimization", "Media Plan Project"]],
  ["Software Development Courses", "Frontend Development", "frontend-development", "beginner", "Live + Recorded", 4999, "Build accessible, responsive interfaces with HTML, CSS, JavaScript, React, and deployment-focused project work.", "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85", ["HTML and Accessibility", "Modern CSS", "JavaScript", "React Foundations", "Responsive Projects", "Frontend Deployment"]],
  ["Software Development Courses", "Backend Development", "backend-development", "intermediate", "Live + Recorded", 5999, "Create secure REST APIs and server systems using Node.js, Express, MongoDB, authentication, testing, and deployment.", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85", ["Node.js", "Express APIs", "Data Modeling", "Authentication", "Testing and Security", "Backend Deployment"]],
  ["Software Development Courses", "Full Stack Development", "full-stack-development", "intermediate", "Live Interactive", 12999, "Ship complete MERN applications from responsive UI and APIs to database design, testing, deployment, and career interviews.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85", ["Full Stack Foundations", "React Frontend", "Express Backend", "MongoDB Data", "Testing and DevOps", "Capstone and Interview Prep"]],
  ["DSA Courses", "DSA Fundamentals in Python", "dsa-fundamentals-python", "beginner", "Live + Recorded", 5499, "Master arrays, strings, recursion, sorting, searching, trees, graphs, and coding interview problem-solving patterns.", "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85", ["Complexity Analysis", "Arrays and Strings", "Recursion", "Sorting and Searching", "Trees and Graphs", "Interview Patterns"]],
  ["DSA Courses", "Competitive Programming Foundations", "competitive-programming-foundations", "advanced", "Live Interactive", 7499, "Improve contest performance with graph algorithms, dynamic programming, greedy strategies, and optimized implementations.", "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85", ["C++ Essentials", "Greedy Algorithms", "Dynamic Programming", "Advanced Graphs", "Number Theory", "Contest Practice"]],
];

const learnerNames = [
  ["Aarav Sharma", "Final-year Student"], ["Neha Kapoor", "Marketing Professional"], ["Riya Mehta", "Data Analyst"],
  ["Kabir Singh", "Software Engineer"], ["Ananya Verma", "Career Switcher"], ["Vikram Patel", "Banking Professional"],
  ["Sneha Iyer", "Product Designer"], ["Arjun Nair", "Full Stack Learner"], ["Meera Joshi", "Business Graduate"],
  ["Rahul Gupta", "Content Creator"], ["Pooja Rao", "AI Enthusiast"], ["Dev Malhotra", "Finance Analyst"],
  ["Isha Bhat", "Frontend Developer"], ["Aditya Jain", "Engineering Student"], ["Tara Deshmukh", "Video Creator"], ["Kunal Das", "Aspiring Developer"],
];

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing in .env");
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected.");

  const instructorRole = await UserRoles.findOneAndUpdate(
    { user_type: "instructor" },
    { $set: { description: "VELHU course instructor" }, $setOnInsert: { user_type: "instructor" } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );
  const studentRole = await UserRoles.findOneAndUpdate(
    { user_type: "student" },
    { $set: { description: "VELHU seeded learner" }, $setOnInsert: { user_type: "student" } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );

  const instructor = await Users.findOneAndUpdate(
    { email: "mentor@velhu.in" },
    { $set: { name: "VELHU Expert Mentor", role_id: instructorRole._id, isEmailVerified: true } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: { password: await bcrypt.hash("Velhu@Seeder123", 12) } },
  );
  await UserDetails.findOneAndUpdate(
    { user_id: instructor._id },
    { $set: { bio: "Industry-focused VELHU educator.", phone: "+91 97944 03924", username: "velhu-expert-mentor", instructorStatus: "approved" } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );

  const categories = {};
  for (const name of exactCategories) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    categories[name] = await Categories.findOneAndUpdate(
      { $or: [{ name }, { slug }] },
      { $set: { name, slug, description: `Practical VELHU programs in ${name}.`, isActive: true } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
  }

  const removedCourse = await Courses.findOne({ slug: "professional-video-editing" }).select("_id").lean();
  if (removedCourse) {
    await CourseDetails.deleteMany({ courseId: removedCourse._id });
    await Modules.deleteMany({ courseId: removedCourse._id });
    await Lessons.deleteMany({ courseId: removedCourse._id });
    await Quizzes.deleteMany({ courseId: removedCourse._id });
    await Reviews.deleteMany({ courseId: removedCourse._id });
    await Courses.deleteOne({ _id: removedCourse._id });
    console.log("Removed Professional Video Editing.");
  }

  for (let index = 0; index < courseSeed.length; index += 1) {
    const [categoryName, title, slug, level, format, price, description, thumbnail, moduleTitles] = courseSeed[index];
    const course = await Courses.findOneAndUpdate(
      { slug },
      {
        $set: {
          title, description, shortDescription: description, thumbnail, previewVideo: "",
          instructorId: instructor._id, categoryId: categories[categoryName]._id,
          level, format, courseLanguage: "English", price, discount: 0, totalFee: price,
          currency: "INR", partialPaymentEnabled: price > 0, minimumPayment: Math.round(price * 0.25),
          duration: { hours: format === "Live Interactive" ? 48 : 36, minutes: 0 },
          requirements: ["Basic computer literacy", "Stable internet connection", "Interest in practical projects"],
          whatYouWillLearn: moduleTitles, tags: moduleTitles.map((item) => item.toLowerCase()),
          status: "published", isPublished: true, publishedAt: new Date(),
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );

    await CourseDetails.findOneAndUpdate(
      { courseId: course._id },
      {
        $set: {
          courseId: course._id, instructorId: instructor._id, detailedDescription: description,
          courseOutline: `${format} VELHU program with structured modules, projects, mentor support, and certification.`,
          teacherName: instructor.name, teacherDesignation: "VELHU Expert Mentor",
          teacherBio: "Industry-focused educator delivering practical, career-ready learning at VELHU.",
          teacherImg: "", demoVideo: "",
          syllabus: moduleTitles.map((moduleTitle, moduleIndex) => ({
            title: `Module ${String(moduleIndex + 1).padStart(2, "0")}`,
            description: `Explore ${moduleTitle} through guided lessons, examples, and practical application.`,
          })),
          faqs: [
            { question: "Is this course beginner friendly?", answer: level === "advanced" ? "Some prior subject knowledge is recommended; foundational concepts are refreshed before advanced work." : "Yes. The course progresses step by step and includes practical exercises." },
            { question: "Does the course include certification?", answer: "Yes. Eligible learners receive a VELHU completion certificate after completing the course requirements." },
          ],
          targetAudience: ["Students", "Working professionals", "Career switchers"],
          prerequisites: ["Basic computer literacy", "Stable internet connection"],
          certificateEnabled: true,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );

    let finalLesson = null;
    for (let moduleIndex = 0; moduleIndex < moduleTitles.length; moduleIndex += 1) {
      const moduleTitle = `Module ${String(moduleIndex + 1).padStart(2, "0")}`;
      const module = await Modules.findOneAndUpdate(
        { courseId: course._id, order: moduleIndex + 1 },
        {
          $set: {
            title: moduleTitle,
            description: `Explore ${moduleTitles[moduleIndex]} through guided instruction, demonstrations, and practical application.`,
            isPublished: true,
          },
        },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: { courseId: course._id, order: moduleIndex + 1 } },
      );
      finalLesson = await Lessons.findOneAndUpdate(
        { courseId: course._id, moduleId: module._id, order: 1 },
        {
          $set: {
            title: moduleTitles[moduleIndex],
            description: `Learn and apply ${moduleTitles[moduleIndex]} with a mentor-reviewed practice task.`,
            content: `${moduleTitles[moduleIndex]}\n\nComplete the practical exercise and apply the concept to the course project.`,
            videoUrl: "", completed: false, isPublished: true,
          },
        },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: { courseId: course._id, moduleId: module._id, order: 1 } },
      );
    }
    await Quizzes.findOneAndUpdate(
      { courseId: course._id, title: `${title} Knowledge Check` },
      {
        $set: {
          userId: instructor._id,
          lessonId: finalLesson._id,
          type: "mcq",
          content: `Which learning method best supports mastery of ${title}?`,
          options: [
            { text: "Structured lessons with practical projects and mentor feedback", isCorrect: true },
            { text: "Watching without completing exercises", isCorrect: false },
            { text: "Skipping assessments", isCorrect: false },
            { text: "Avoiding real-world application", isCorrect: false },
          ],
          explanation: "Practical projects and mentor feedback turn concepts into career-ready skills.",
          points: 5, difficulty: "medium", isAnswered: false,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: { courseId: course._id, title: `${title} Knowledge Check` } },
    );

    const [learnerName, roleTag] = learnerNames[index];
    const learner = await Users.findOneAndUpdate(
      { email: `learner${index + 1}@velhu.in` },
      { $set: { name: learnerName, role_id: studentRole._id, isEmailVerified: true } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: { password: await bcrypt.hash("VelhuLearner@2026", 12) } },
    );
    await UserDetails.findOneAndUpdate(
      { user_id: learner._id },
      { $set: { phone: "", username: `learner-${index + 1}`, instructorStatus: "none" } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
    await Reviews.findOneAndUpdate(
      { userId: learner._id, courseId: course._id },
      {
        $set: {
          rating: 4.5 + ((index % 3) * 0.25),
          comment: `${title} helped me understand the concepts step by step and apply them to a useful portfolio project.`,
          learnerName, roleTag, categoryName, isApproved: true,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
    console.log(`Seeded ${title}`);
  }

  console.log(`VELHU seed completed: ${courseSeed.length} courses across ${exactCategories.length} categories.`);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error("VELHU seed data failed:", error);
  await mongoose.disconnect().catch(() => { });
  process.exit(1);
});
