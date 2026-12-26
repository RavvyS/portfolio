// All the words on the site live here. Change them, save, and the page updates.
import type { GlyphName } from "./glyphs"

export const me = {
  name: "Ravindu Hemachandra",
  email: "ravindusdc@gmail.com",
  github: "https://github.com/RavvyS",
  linkedin: "https://www.linkedin.com/in/ravindu-s-hemachandra-ba750425a/",
  medium: "https://medium.com/@ravindusdc",
}

export type Project = {
  glyph: GlyphName
  title: string
  name: string
  text: string
  tools: string
  code: string
  story?: string
}

export const projects: Project[] = [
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
    text: "It picks up raw weather data, cleans it, and puts it away neatly in a database. Each step starts when the last one is done.",
    tools: "Python, Airflow, PostgreSQL",
    code: "https://github.com/RavvyS/ETL-Pipeline",
    story: "https://medium.com/@ravindusdc/etl-pipeline-c5567e7c77b3",
  },
  {
    glyph: "paw",
    title: "Find a pet a home",
    name: "PetHomez",
    text: "An Android app that makes adopting a pet simple. I drew every screen first, then built the whole thing.",
    tools: "Kotlin, Android, Figma",
    code: "https://github.com/RavvyS/PetHomez",
  },
  {
    glyph: "boat",
    title: "Book a boat safari",
    name: "Boat Safari Trip Management",
    text: "One place for a boat safari business to plan trips, take bookings and run the day.",
    tools: "PHP, JavaScript, SQL",
    code: "https://github.com/RavvyS/BoatSafariTripManagementSYSTEM",
  },
  {
    glyph: "film",
    title: "What are we watching?",
    name: "MovieAPI",
    text: "Look up a film, see what’s new, and keep a list of the ones you love.",
    tools: "JavaScript, HTML, CSS",
    code: "https://github.com/RavvyS/MovieAPI",
  },
  {
    glyph: "pump",
    title: "Keep the fuel station moving",
    name: "Vehicle Service and Fuel Station System",
    text: "Service bookings, bills and fuel, all looked after in one place.",
    tools: "Java, JavaScript, MySQL",
    code: "https://github.com/RavvyS/Online-Vehicle-Service-and-Fuel-Station-Management-System",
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
    text: "Websites and Android apps, from the first sketch to buttons that work.",
    tools: "React, Next.js, JavaScript, Kotlin, Java, PHP, Figma",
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
