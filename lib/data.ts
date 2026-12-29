export type Project = { id: string; slug?: string; title: string; description: string; tags: string[]; details: string; demo_url?: string; repo_url?: string; featured?: boolean };
export type Post = { id: string; title: string; slug: string; excerpt: string; content: string; category: string; created_at: string; views?: number };
export const starterProjects: Project[] = [
 { id:"p1", slug:"personal-portfolio", title:"Personal Portfolio", description:"A responsive portfolio with projects, writing and a contact form.", tags:["Next.js","TypeScript","UI"], details:"A full-stack portfolio starter with database-backed content and a protected admin area.", repo_url:"https://github.com/ahnabbd-jpg/personal-portfolio", featured:true },
 { id:"p2", slug:"coming-soon", title:"Coming Soon", description:"A new project will be added here.", tags:["Web"], details:"Add your project details from the admin dashboard." }
];
export const starterPosts: Post[] = [{id:"b1",title:"Welcome to my portfolio",slug:"welcome",excerpt:"A little introduction and what I am learning.",content:"## Hello!\n\nWelcome to my portfolio. I will share projects, ideas and things I learn here.",category:"Updates",created_at:new Date().toISOString(),views:0}];
