import styled from "styled-components";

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
