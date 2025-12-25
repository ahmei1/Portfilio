import luminetImage from "../assets/luminet.png";
import unilakImage from "../assets/unilak.png";
import taskManagerImage from "../assets/taskmanager.png";

export const NAV_LINKS = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
];

export const HERO_CONTENT = {
    greeting: "Hi! I'm Ahmed Abdelrahman",
    role: "Frontend Developer",
    description:
        "A frontend developer and software engineering student passionate about building clean, responsive, and user-friendly web applications. I enjoy turning ideas into real products.",
    cta: "Contact Me",
};

export const ABOUT_CONTENT = {
    title: "About Me",
    text: "I'm Ahmed, a frontend developer and software engineering student passionate about building clean, responsive, and user friendly web applications. I've graduated from ALX Frontend Development program, where I gained experience on building modern web technologies like HTML, CSS, JavaScript, and React. I enjoy turning ideas into real products, learning continuously, and improving both my technical and problem-solving skills. My goal is to become a professional software engineer and contribute to impactful digital solutions.",
};

export const SERVICES = [
    {
        title: "Frontend Web Development",
        description: "Building responsive and interactive user interfaces.",
    },
    {
        title: "Responsive Website Design",
        description: "Ensuring websites look great on all devices.",
    },
    {
        title: "React Web Applications",
        description: "Creating dynamic single-page applications.",
    },
    {
        title: "UI Implementation from Figma",
        description: "Translating designs into pixel-perfect code.",
    },
    {
        title: "Website Performance Optimization",
        description: "Improving load times and user experience.",
    },
    {
        title: "Bug Fixing & Code Refactoring",
        description: "Maintain and improve existing codebases.",
    },
];

export const SKILLS = [
    { name: "HTML5", icon: "🌐" },
    { name: "CSS3", icon: "🎨" },
    { name: "JavaScript (ES6+)", icon: "⚡" },
    { name: "React.js", icon: "⚛️" },
    { name: "Tailwind CSS", icon: "💨" },
    { name: "Git & GitHub", icon: "📦" },
    { name: "REST APIs", icon: "🔗" },
    { name: "Problem Solving", icon: "🧩" },
];

export const PROJECTS = [
    {
        title: "Luminet Fitness App",
        description:
            "Luminet was created to make fitness simple, motivating, and personal. Whether you’re training at the gym or working out at home, Luminet helps you plan routines, track calories, and stay on top of your goals.",
        image: luminetImage,
        link: "https://luminet-fitness.vercel.app/",
        github: "https://github.com/ahmei1/LuminetFitness",
        tech: ["React", "Tailwind CSS", "JavaScript"],
    },
    {
        title: "Task Manager Web App",
        description:
            "A simple task management application that allows users to add, update, and delete tasks. Built to practice state management and component-based architecture.",
        image: taskManagerImage,
        link: "#",
        github: "https://github.com/ahmei1/advancedtodo",
        tech: ["React", "JavaScript", "CSS"],
    },
    {
        title: "UNILAK Claim & Recorrection System",
        description:
            "The Digital Academic Marks Review & Re-correction System is a web-based system designed to make the marks claim process more transparent, organized, and less stressful for both students and lecturers.",
        image: unilakImage,
        link: "#", // Coming Soon
        github: "#", // Not provided
        tech: ["React", "Context API", "Supabase", "Tailwind CSS"],
    },
];

export const CONTACT_INFO = {
    email: "ahmedabdulrahmanm2001@gmail.com",
    phone: "", // Not provided
    address: "", // Not provided
    socials: {
        github: "https://github.com/ahmei1",
        linkedin: "https://www.linkedin.com/in/ahmed-abdelrahman-8ba7b9389/",
        twitter: "", // Not provided
    },
};
