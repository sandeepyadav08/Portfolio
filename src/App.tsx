import React from 'react'
// import { useEffect } from 'react'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { Main } from './components/Main/Main'
import { Santa } from './components/Snow/Santa'
import { Snow } from './components/Snow/Snow'
import { SnowTools } from './components/Snow/SnowTools'
import { useEffects } from './components/Snow/useEffects'
import { GlobalStyle } from './styles/global'
import { Analytics } from "@vercel/analytics/react"

import 'react-toastify/dist/ReactToastify.css'
function App() {
  const effects = useEffects()

  return (
    <>
      <GlobalStyle></GlobalStyle>
      <Header tools={effects.hasSnow && <SnowTools isOn={effects.snowOn} toggle={effects.toggleSnow} />}></Header>
      <Main floatingIcons={effects.floatingIcons}></Main>
      <Analytics />
      <Footer></Footer>
      {effects.snowOn && <Snow></Snow>}
      {effects.santa && <Santa></Santa>}
    </>
  )
}

export default App
