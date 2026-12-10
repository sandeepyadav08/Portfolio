import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg"
import { Form } from "../Form/Form";


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <h2>Contact </h2>
        <p>I’d love to hear from you.</p>
        <p>Feel free to reach out.</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:yadavsandeepjk@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="mailto:yadavsandeepjk@gmail.com">Email me</a>
        </div>
        <div>
        <a href="tel:+918209599454"><img src={phoneIcon} alt="Phone No" /></a>
          <a href="tel:+918209599454">(+91) 8209599454</a>
        </div>  
      </div>
      <Form></Form>
    </Container>
  )
}
