import { Container } from './styles'
import { BrowserRouter as Router } from 'react-router-dom'
import { NavHashLink, HashLink } from 'react-router-hash-link'
import { ReactNode, useEffect, useState } from 'react'
import home from '../../content/home.json'

function getSavedTheme() {
  try {
    return localStorage.getItem('theme') === 'light'
  } catch {
    return false
  }
}

export function Header({ tools }: { tools?: ReactNode }) {
  const [isActive, setActive] = useState(false)
  const [isLight, setLight] = useState(getSavedTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight)
    try {
      localStorage.setItem('theme', isLight ? 'light' : 'dark')
    } catch {}
  }, [isLight])

  function toggleTheme() {
    setLight(!isLight)
  }
  function closeMenu() {
    setActive(false)
  }
  return (
    <Container className="header-fixed">
      <Router>
        <HashLink smooth to="#home" className="logo">
          <span>{"<Sandeep "}</span>
          <span>{" Yadav/>"}</span>
        </HashLink>
        {tools}
        <input
          onChange={toggleTheme}
          checked={isLight}
          className="container_toggle"
          type="checkbox"
          id="switch"
          name="mode"
        />
        <label htmlFor="switch">{isLight ? 'Switch to dark theme' : 'Switch to light theme'}</label>
        <nav id="main-nav" className={isActive ? 'active' : ''}>
          <NavHashLink smooth to="#home" onClick={closeMenu}>
            Home
          </NavHashLink>
          <NavHashLink smooth to="#about" onClick={closeMenu}>
            About me
          </NavHashLink>
          <NavHashLink smooth to="#experience" onClick={closeMenu}>
            Experience
          </NavHashLink>
          <NavHashLink smooth to="#project" onClick={closeMenu}>
            Project
          </NavHashLink>
          <NavHashLink smooth to="#contact" onClick={closeMenu}>
            Contact
          </NavHashLink>
           <a href={home.resume} download="Sandeep_Yadav_Resume.pdf" className="button">
            Resume
          </a>
        </nav>
        <button
          type="button"
          aria-controls="main-nav"
          aria-expanded={isActive}
          aria-label={isActive ? 'Close menu' : 'Open menu'}
          className={isActive ? 'menu active' : 'menu'}
          onClick={() => {
            setActive(!isActive)
          }}
        ></button>
      </Router>
    </Container>
  )
}
