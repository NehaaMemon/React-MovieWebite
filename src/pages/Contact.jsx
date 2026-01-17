import { Form } from "react-router-dom";

export const contactData =  async({request}) =>{
  try{

    const res = await request.formData();
     const data = Object.fromEntries(res);
    console.log(data);
  }
  catch(error){
    console.log(error);
  }
}

export default function Contact() {

  return (
    <section id="contact" className="contact-section">
      <h2>Contact Us</h2>
      <Form className="contact-form"  method="Post" action="/contact">
        <input type="text" placeholder="Your Name" name="name"   required />
        <input type="email" placeholder="Your Email" name="email"  required />
        <textarea placeholder="Your Message" rows="5"  name="message" required></textarea>
        <button type="submit" className="btn">Send Message</button>
      </Form>
    </section>
  );
}
