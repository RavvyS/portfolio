// All the words on the site live here. Change them, save, and the page updates.
import type { GlyphName } from "./glyphs"

export const me = {
  name: "Ravindu Hemachandra",
  email: "ravindusdc@gmail.com",
  github: "https://github.com/RavvyS",
  linkedin: "https://www.linkedin.com/in/ravindu-s-hemachandra-ba750425a/",
  medium: "https://medium.com/@ravindusdc",
  cv: "/Ravindu_Hemachandra.pdf",
  photo: "/ravindu-portrait.jpg",
}

export type Project = {
  glyph: GlyphName // the dot picture, see lib/glyphs.ts
  title: string
  name: string
  text: string
  tools?: string
  team?: string
  live?: string
  code?: string
  story?: string
}

// Projects Ravindu built alone
export const solo: Project[] = [
  {
    glyph: "mac",
    title: "Clean your Mac, keep your files",
    name: "Mactimize",
    text: "A Mac app that finds the junk. You check the list before anything goes, cleaned files land in the Trash first, and protected ones are left alone.",
    live: "https://mactimize-website.vercel.app/",
  },
  {
    glyph: "lungs",
    title: "Get your breath back",
    name: "BreathBack",
    text: "For people who want to quit smoking. Keep a small promise each day and watch a pair of lungs clear and blossom. When a craving hits, it helps you breathe through it.",
    tools: "Flutter, Dart, SQLite",
  },
  {
    glyph: "paw",
    title: "Find a pet a home",
    name: "PetHomez",
    text: "Search for pets near you, apply to adopt, and chat with the shelter. Shelter staff get their own tools for health records, visits and feeding.",
    tools: "React Native, Next.js, Supabase, PostgreSQL",
    live: "https://pet-homez-v2-gy63.vercel.app/",
  },
  {
    glyph: "room",
    title: "Find a room near campus",
    name: "CampusHostel",
    text: "See the rent, the photos and how far it is from your lectures, then call or WhatsApp the owner yourself. It’s free for students.",
    live: "https://campushostel-lk.vercel.app/",
  },
  {
    glyph: "bowl",
    title: "Stop waving at the waiter",
    name: "Menu කඩේ",
    text: "Scan the code on your table, pick your food, and the kitchen sees it with your table number. Can’t decide? Ask the menu.",
    tools: "Next.js, Supabase, Gemini",
    live: "https://menu-kade.vercel.app/",
  },
]

// Leave out "url" when there is nothing public to open
export const moreSolo: { name: string; url?: string }[] = [
  { name: "GroceryPlan" },
  { name: "Weather Prediction", url: "https://github.com/RavvyS/WeatherPredictLive-ML" },
  { name: "ETL Pipeline", url: "https://github.com/RavvyS/ETL-Pipeline" },
  { name: "PetHomez for Android", url: "https://github.com/RavvyS/PetHomez" },
  { name: "MovieAPI", url: "https://github.com/RavvyS/MovieAPI" },
]

// Projects built with other people
export const together: Project[] = [
  {
    glyph: "heart",
    title: "See a doctor from the sofa",
    name: "MediCare",
    text: "Book a doctor, talk by video, and keep your prescriptions and records in one place.",
    tools: "React, Java, Spring Boot, Docker, Kubernetes",
    team: "Team of 4",
    code: "https://github.com/RavvyS/Healthcare-platform",
  },
  {
    glyph: "panel",
    title: "Share the sunshine",
    name: "SolarGrid",
    text: "Got spare solar power? Find a station near you, book a slot, and drop it off with a QR code.",
    tools: "ASP.NET Core, React, Kotlin, MongoDB",
    team: "Team of 4",
    code: "https://github.com/EAD-smart-solar-microgrid-system/smart-solar-microgrid-system",
  },
  {
    glyph: "bin",
    title: "Which bin does this go in?",
    name: "WasteWise",
    text: "Point your camera at something, find out if it can be recycled, and see where to take it.",
    tools: "React Native, Node.js, PostgreSQL, Gemini",
    team: "Team of 4",
    code: "https://github.com/RavvyS/wastewise_V2",
  },
  {
    glyph: "book",
    title: "A library in your pocket",
    name: "Booksnest",
    text: "Borrow books, join the waiting list, and pick up where you left off. Librarians keep an eye on what goes in.",
    tools: "React, Node.js, MongoDB, Playwright",
    team: "Team of 4",
    code: "https://github.com/RavvyS/Booksnest",
  },
  {
    glyph: "boat",
    title: "Book a boat safari",
    name: "WildWaves",
    text: "Pick a Madu River trip, book it, and say how it went. The people running it get their own dashboard.",
    tools: "PHP, MySQL, JavaScript",
    team: "Group project",
    code: "https://github.com/RavvyS/BoatSafariTripManagementSYSTEM",
  },
]

export const moreTogether: { name: string; url?: string }[] = [
  { name: "Workforce Management", url: "https://github.com/RavvyS/workForceManagementSystem" },
  { name: "Vehicle Service and Fuel Station", url: "https://github.com/RavvyS/Online-Vehicle-Service-and-Fuel-Station-Management-System" },
]

export const research = {
  title: "Making state land easier to lease",
  text: "Three teammates and I are researching a better way to lease state land in Sri Lanka. The goal is a process that’s quicker, and open enough that people can see how each decision was made.",
  part: "My part is the money side. I teach the system to read bank statements and credit reports, work out if a lease is affordable, and help write the proposal.",
  partners: ["Ministry of Digital Economy", "GovTech Sri Lanka", "Land Department"],
}

// "from" and "to" draw the timeline. Leave "to" out for the job you have now.
export const work: { when: string; from: string; to?: string; title: string; place: string; text: string; tools: string }[] = [
  {
    when: "March 2026 to now",
    from: "2026-03",
    title: "Associate Software Engineer",
    place: "Team Collaboro",
    text: "I build and look after web features, from the button you press to the data behind it. I also talk with clients to work out what they really need.",
    tools: "React, Next.js, Node.js, SQL",
  },
  {
    when: "October 2025 to March 2026",
    from: "2025-10",
    to: "2026-03",
    title: "Software Engineer Intern",
    place: "OneData Software Solutions",
    text: "I built app features, hunted down bugs, and learned how a team gets work out in short rounds.",
    tools: ".NET Core, React, REST APIs, WSO2",
  },
  {
    when: "October 2025 to January 2026",
    from: "2025-10",
    to: "2026-01",
    title: "Data Analyst",
    place: "Insighture",
    text: "I made the data clean-up run by itself, then built dashboards that anyone could read.",
    tools: "Python, SQL, Power BI, Microsoft Fabric",
  },
  {
    when: "February 2023 to February 2027",
    from: "2023-02",
    to: "2027-02",
    title: "BSc (Hons) in Software Engineering",
    place: "SLIIT",
    text: "The studying part. I also wrote for the MS Club while I was at it.",
    tools: "",
  },
]

export const help = [
  {
    title: "Sort out your data",
    text: "I collect it, clean it, and put it somewhere people can actually use it.",
    tools: "Python, pandas, scikit-learn, SQL, PostgreSQL, Airflow",
  },
  {
    title: "Build the thing",
    text: "Websites and phone apps, from the first sketch to buttons that work.",
    tools: "React, React Native, Next.js, Node.js, Java, Kotlin, Figma",
  },
  {
    title: "Get it out the door",
    text: "I set things up so every update goes out the same way, without the nerves.",
    tools: "Docker, Jenkins, Git, CI/CD",
  },
]

export const notes = [
  {
    title: "Security Doesn’t Have to Be Scary",
    text: "Ten common ways apps get hacked, and how to stop them.",
    url: "https://medium.com/@ravindusdc/security-doesnt-have-to-be-scary-think-of-these-as-the-10-most-common-ways-apps-get-hacked-and-how-77ac35d45722",
  },
  {
    title: "What is Docker? Why??",
    text: "What it does and why people keep talking about it.",
    url: "https://medium.com/@ravindusdc/what-is-docker-why-ddb992be10ff",
  },
  {
    title: "Python vs Go",
    text: "Two good languages. Here’s how to pick one.",
    url: "https://medium.com/ms-club-of-sliit/python-vs-go-choosing-the-right-language-for-your-future-e523d368f854",
  },
  {
    title: "CI Pipelines with Jenkins",
    text: "Let a machine do the boring checks.",
    url: "https://medium.com/@ravindusdc/ci-pipelines-with-jenkins-pipeline-as-code-blue-ocean-git-branching-models-docker-integration-8891901f50be",
  },
  {
    title: "Multiple GitHub Accounts on One Mac",
    text: "Keep work and personal apart.",
    url: "https://medium.com/@ravindusdc/multiple-github-accounts-with-ssh-on-macos-d26a3d80f314",
  },
  {
    title: "Docker Desktop Issue on macOS",
    text: "It broke after an update. This is how I tracked it down.",
    url: "https://medium.com/@ravindusdc/docker-desktop-issue-on-macos-6b4097892264",
  },
]
