import { Container } from "./styles";
import ScrollAnimation from "react-animate-on-scroll";
import about from "../../content/about.json";

export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <ScrollAnimation animateIn="fadeInLeft">
          <h2>About me</h2>
        </ScrollAnimation>
        {about.paragraphs.map((paragraph, index) => (
          <ScrollAnimation
            key={index}
            animateIn="fadeInLeft"
            delay={(index + 1) * 100}
            style={index > 0 ? { marginTop: "2rem" } : undefined}
          >
            <p>{paragraph}</p>
          </ScrollAnimation>
        ))}
        <ScrollAnimation animateIn="fadeInLeft" delay={0.4 * 1000}>
          <h3>Here are my main skills:</h3>
        </ScrollAnimation>
        <div className="hard-skills">
          {about.skills.map((skill, index) => (
            <div className="hability" key={skill.name}>
              <ScrollAnimation animateIn="fadeInUp" delay={100 + index * 20}>
                <img src={skill.icon} alt="" />
                <span>{skill.name}</span>
              </ScrollAnimation>
            </div>
          ))}
        </div>
      </div>
      <div className="about-image">
        <ScrollAnimation animateIn="fadeInRight" delay={0.20 * 1000}>
          <img src={about.photo} alt="Sandeep Yadav" />
        </ScrollAnimation>
      </div>
    </Container>
  )
}
