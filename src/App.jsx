
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import TestingExpertise from './components/TestingExpertise'
import Education from './components/Education'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main id="home">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <TestingExpertise />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Zachary Maroney. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
