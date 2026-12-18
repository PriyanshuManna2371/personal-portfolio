import './App.css'

const skills = ['React', 'JavaScript', 'HTML & CSS', 'Redux', 'Git']

function Header() {
  return (
    <header className="header">
      <a className="logo" href="#home">AP</a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <p className="eyebrow">Hello, I'm</p>
      <h1>Priyanshu Manna</h1>
      <p className="intro">Frontend Developer focused on building accessible, responsive React applications.</p>
      <a className="primary-button" href="#contact">Get in touch</a>
    </section>
  )
}

function Section({ id, title, children, className = '' }) {
  return (
    <section className={`section ${className}`} id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function About() {
  return (
    <Section id="about" title="About Me">
      <p>I am a developer who enjoys turning ideas into polished, user-friendly web experiences. I am currently growing my skills in modern React development and responsive interface design.</p>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="card">
        <h3>Bachelor's Degree</h3>
        <p>Computer Science / Related field</p>
        <span>Currently pursuing</span>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title="Skills" className="skills-section">
      {skills.map((skill) => <span className="skill" key={skill}>{skill}</span>)}
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p>Email: <a href="mailto:priyanshu231001102371@technoindiaeducation.com">priyanshu231001102371@technoindiaeducation.com</a></p>
      <p>Phone: <a href="tel:+910000000000">+91 00000 00000</a></p>
      <p>Location: India</p>
    </Section>
  )
}

function Footer() {
  return <footer>© {new Date().getFullYear()} Priyanshu Manna. Built with React.</footer>
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
