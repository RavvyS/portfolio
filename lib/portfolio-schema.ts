import { z } from "zod";

const short = z.string().trim().min(1).max(240);
const text = z.string().trim().min(1).max(6000);
const web = z.string().max(2048).url().refine(value => /^https?:\/\//i.test(value), "Use an http or https URL");
const asset = z.string().min(1).max(2048).refine(value => {
  if (value.startsWith("/")) return !value.startsWith("//") && !/[\\\s]/.test(value);
  try { return new URL(value).protocol === "https:"; } catch { return false; }
}, "Use a local /path or a valid https URL");
export const profileSchema = z.object({
  name: short, greeting: short, headline: short, headlineAccent: short,
  role: short, company: short, bio: text, bioMore: text, location: short,
  education: short, portrait: asset, cv: asset,
  github: web, linkedin: web, medium: web, email: z.string().email().max(254), website: web,
  contactIntro: text,
}).strict();
export const projectSchema = z.object({
  title: short, description: text, tech: z.array(short).min(1).max(40),
  github: web, medium: web.nullable(), emoji: z.string().max(20),
  status: z.enum(["completed", "in-progress", "planned"]), featured: z.boolean(),
}).strict();
export const timelineSchema = z.object({
  period: short, title: short, org: short, location: z.string().max(240).nullable(),
  description: text, type: z.enum(["job", "education"]), current: z.boolean(),
}).strict();
export const skillSchema = z.object({ label: short, emoji: z.string().max(20), category: short }).strict();
export const articleSchema = z.object({ title: short, description: text, url: web, tag: short, emoji: z.string().max(20) }).strict();
export const portfolioSchema = z.object({
  profile: profileSchema, projects: z.array(projectSchema).max(100),
  timeline: z.array(timelineSchema).max(50), skills: z.array(skillSchema).max(200),
  articles: z.array(articleSchema).max(100),
}).strict();
export type Portfolio = z.infer<typeof portfolioSchema>;
export type Profile = Portfolio["profile"];
export type Project = Portfolio["projects"][number];
export type CareerEntry = Portfolio["timeline"][number];
export type Skill = Portfolio["skills"][number];
export type Article = Portfolio["articles"][number];
export type ContentSnapshot = { revision: string; updatedAt: string | null; content: Portfolio };
