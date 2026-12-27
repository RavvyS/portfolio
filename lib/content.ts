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
  glyph: GlyphName
  title: string
  name: string
  text: string
  tools: string
  team?: string
  code?: string
  story?: string
}

// Projects Ravindu built alone
export const solo: Project[] = [
  {
    glyph: "paw",
    title: "Find a pet a home",
    name: "PetHomez V2",
    text: "Search for pets near you, apply to adopt, and chat with the shelter. Shelter staff get their own tools for health records, visits and feeding.",
    tools: "React Native, Next.js, Supabase, PostgreSQL",
  },
  {
    glyph: "cup",
    title: "What’s on the coffee menu?",
    name: "BrewBean",
    text: "A website for a coffee shop. Look through the menu, scan a QR code, and get updates from the shop.",
    tools: "Next.js, TypeScript, Supabase",
  },
  {
    glyph: "sun",
    title: "Will it be hot tomorrow?",
    name: "Weather Prediction",
    text: "I gave a computer weather records going back to 1970 and asked it to guess tomorrow’s high. Then I tested its guesses on days that had already happened.",
    tools: "Python, pandas, scikit-learn",
    code: "https://github.com/RavvyS/WeatherPredictLive-ML",
    story: "https://medium.com/@ravindusdc/weather-prediction-using-ridge-regression-ml-4f8d9f43343b",
  },
  {
    glyph: "bars",
    title: "Weather data that tidies itself",
    name: "ETL Pipeline",
    text: "It picks up raw weather data, cleans it, and puts it away neatly in a database.",
    tools: "Python, Airflow, PostgreSQL",
    code: "https://github.com/RavvyS/ETL-Pipeline",
    story: "https://medium.com/@ravindusdc/etl-pipeline-c5567e7c77b3",
  },
]

// Leave out "url" when the code is not public
export const moreSolo: { name: string; url?: string }[] = [
  { name: "Campus Hostel" },
  { name: "Grocery Plans" },
  { name: "Smoke Quit" },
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

export const work = [
  {
    when: "March 2026 to now",
    title: "Associate Software Engineer",
    place: "Team Collaboro",
    text: "I build and look after web features, from the button you press to the data behind it. I also talk with clients to work out what they really need.",
    tools: "React, Next.js, Node.js, SQL",
  },
  {
    when: "October 2025 to March 2026",
    title: "Software Engineer Intern",
    place: "OneData Software Solutions",
    text: "I built app features, hunted down bugs, and learned how a team gets work out in short rounds.",
    tools: ".NET Core, React, REST APIs, WSO2",
  },
  {
    when: "October 2025 to January 2026",
    title: "Data Analyst",
    place: "Insighture",
    text: "I made the data clean-up run by itself, then built dashboards that anyone could read.",
    tools: "Python, SQL, Power BI, Microsoft Fabric",
  },
  {
    when: "February 2023 to February 2027",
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
