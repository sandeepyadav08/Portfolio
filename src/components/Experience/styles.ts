import styled from "styled-components";

export const Container = styled.section`
  margin-top: 15rem;

  h2{
    text-align: center;
    font-size: 4rem;
    margin-bottom: 3rem;
  }

  .job{
    max-width: 90rem;
    margin: 0 auto 3rem;
    line-height: 1.6;
  }

  .job-heading{
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.4rem 2rem;
  }

  h3{
    font-size: 2.2rem;
    color: var(--green);
  }

  p{
    font-weight: 500;
    margin-bottom: 1.6rem;
  }

  li{
    list-style: disc;
    margin: 0 0 0.8rem 2rem;

    &::marker{
      color: var(--green);
    }
  }
`
