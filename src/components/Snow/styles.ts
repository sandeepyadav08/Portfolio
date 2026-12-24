import styled, { keyframes } from "styled-components";

export const Canvas = styled.canvas`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 50;
  color: #FFF;

  /* Keeps white flakes visible on the light theme too */
  &.flakes{
    mix-blend-mode: difference;
  }
`

const fly = keyframes`
  from{ transform: translate(-100%, 7vh) rotate(-3deg); }
  50%{ transform: translate(calc(50vw - 50%), 1vh) rotate(-1deg); }
  to{ transform: translate(100vw, 3vh) rotate(2deg); }
`
const bob = keyframes`
  from{ transform: translateY(-4px); }
  to{ transform: translateY(4px); }
`
const gallop = keyframes`
  from{ transform: rotate(-20deg); }
  to{ transform: rotate(24deg); }
`
const wave = keyframes`
  from{ transform: rotate(-12deg); }
  to{ transform: rotate(14deg); }
`
const twinkle = keyframes`
  from{ opacity: 0.15; }
  to{ opacity: 1; }
`

export const Sky = styled.div`
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 51;

  .flight{
    position: absolute;
    top: 8.5rem;
    left: 0;
    width: 46rem;
    animation: ${fly} 12s linear 1.5s both;
  }

  svg{
    display: block;
    width: 100%;
    overflow: visible;
    animation: ${bob} 0.9s ease-in-out infinite alternate;
  }

  .leg, .wave{
    transform-box: fill-box;
  }

  .leg{
    transform-origin: 50% 0;
    animation: ${gallop} 0.32s ease-in-out infinite alternate;

    &.back{
      animation-direction: alternate-reverse;
    }
  }

  .wave{
    transform-origin: 100% 100%;
    animation: ${wave} 0.5s ease-in-out infinite alternate;
  }

  .spark, .glow{
    animation: ${twinkle} 0.5s ease-in-out infinite alternate;
  }

  .late{
    animation-delay: -0.5s;
  }

  .glow{
    fill-opacity: 0.35;
  }

  @media (max-width: 600px){
    .flight{
      width: 27rem;
      animation-duration: 9s;
    }
  }
`

// Sits in the header, next to the theme switch
export const Tools = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.4rem;

  button{
    width: 3.6rem;
    height: 3.6rem;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: none;
    color: inherit;

    &:hover{
      background-color: #80808040;
    }

    &:focus-visible{
      outline: 2px solid var(--green);
      outline-offset: 2px;
    }

    &[aria-pressed="false"] svg{
      opacity: 0.45;
    }
  }

  svg{
    width: 2rem;
    height: 2rem;
  }

  /* Phones have room for the on/off button only */
  @media (max-width: 600px){
    .clear{
      display: none;
    }
  }
`
