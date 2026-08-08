import Navbar from "./components/Navbar"
import Hero from "./sections/Hero"
import AboutMe from "./sections/AboutMe"
import Projects from "./sections/Projects"
import Contact from "./sections/Contact"

function App() {
  return (

    <>
      <main className="bg-zinc-950 text-zinc-100">
        <Navbar />
        <Hero />
        <AboutMe />
        <Projects />
        <Contact />
      </main>

    </>
  )
}

export default App
