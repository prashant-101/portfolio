
import Image from "next/image";
import "./HomeIntro.scss";
const skills = [
  { name: "ESP32", category: "Embedded Systems" },
  { name: "Arduino", category: "Electronics" },
  { name: "C / C++", category: "Programming" },
  { name: "Python", category: "Programming" },
  { name: "Next.js", category: "Web Development" },
  { name: "MongoDB", category: "Database" },
  { name: "Robotics", category: "Engineering" },
  { name: "Sensors", category: "Hardware" },
  { name: "Git & GitHub", category: "Tools" },
];

const socials = [
  { name: "LinkedIn", label: "in", url: "YOUR_LINKEDIN_URL" },
  { name: "GitHub", label: "GH", url: "YOUR_GITHUB_URL" },
  { name: "Email", label: "@", url: "mailto:YOUR_EMAIL" },
];

const gallery = [
  "/images/profile/gallery-1.jpg",
  "/images/profile/gallery-2.jpg",
  "/images/profile/gallery-3.jpg",
  "/images/profile/gallery-4.jpg",
  "/images/profile/gallery-5.jpg",
  "/images/profile/gallery-6.jpg",
];

export default function HomeIntro() {
  return (
    <div className="homeIntro">

      {/* HERO */}
      <section className="hero" id="home">

        <div className="heroContent">
          <span className="heroGreeting">HELLO, I'M</span>

          <h1>
            Prashant
            <span> Subedi.</span>
          </h1>

          <h2>
            Electronics & Robotics Enthusiast
          </h2>

          <p>
            Exploring technology, building ideas, and
            turning imagination into real-world
            engineering projects.
          </p>

          

          <div className="heroSocials">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.name === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={social.name}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="heroImage">
  <div className="imageAccent" />

  <Image
    src="/images/portrait.png"
    alt="Prashant Subedi"
    fill
    priority
    sizes="(max-width: 768px) 80vw, 45vw"
  />

  <a href="#timeline" className="heroJourney">
    <span>EXPLORE</span>
    <strong>My Journey</strong>
    <span className="heroJourneyArrow">↓</span>
  </a>
</div>

      </section>

      {/* ABOUT */}
      <section className="aboutSection" id="about">
        <div className="sectionHeading">
          <span>01 / INTRODUCTION</span>
          <h2>About Me<span>.</span></h2>
        </div>

        <div className="aboutContent">
          <p>
            I am Prashant Subedi, a student and technology
            enthusiast passionate about electronics,
            embedded systems, robotics and innovation.
          </p>

          <p>
            My journey involves experimenting with
            microcontrollers, developing hardware
            prototypes, participating in competitions,
            and helping others explore robotics through
            workshops and collaborative projects.
          </p>

          <p>
            I enjoy understanding how things work,
            learning through experimentation, and
            transforming ideas into functional projects.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skillsSection" id="skills">
        <div className="sectionHeading centered">
          <span>02 / WHAT I WORK WITH</span>
          <h2>My Skills<span>.</span></h2>
        </div>

        <div className="skillsGrid">
          {skills.map((skill, index) => (
            <div className="skillCard" key={skill.name}>
              <span className="skillNumber">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{skill.name}</h3>
              <p>{skill.category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL LINKS */}
      <section className="connectSection" id="connect">
        <div className="sectionHeading">
          <span>03 / FIND ME ONLINE</span>
          <h2>Let's Connect<span>.</span></h2>
        </div>

        <div className="socialGrid">
          {socials.map((social) => (
            <a
              href={social.url}
              key={social.name}
              target={social.name === "Email" ? undefined : "_blank"}
              rel="noreferrer"
            >
              <span>{social.label}</span>
              <h3>{social.name}</h3>
              <b>↗</b>
            </a>
          ))}
        </div>
      </section>

     

    </div>
  );
}
