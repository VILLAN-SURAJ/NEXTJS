import Head from "next/head";
import styles from "@/styles/Contact.module.css";

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact - SurajApp</title>
        <meta name="description" content="Contact SurajApp - Get in touch with us" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className={styles.container}>
        <main className={styles.main}>
          <h1 className={styles.title}>Contact Us</h1>
          
          <p className={styles.description}>
            Get in touch with us to discuss your project requirements and how we can help you succeed.
          </p>
          
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <h3>Get In Touch</h3>
              <div className={styles.infoItem}>
                <strong>Email:</strong>
                <p>hello@surajapp.com</p>
              </div>
              <div className={styles.infoItem}>
                <strong>Phone:</strong>
                <p>+1 (555) 123-4567</p>
              </div>
              <div className={styles.infoItem}>
                <strong>Address:</strong>
                <p>123 Tech Street<br />Digital City, DC 12345</p>
              </div>
            </div>
            
            <div className={styles.contactForm}>
              <h3>Send us a Message</h3>
              <form className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" required />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" required />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" name="subject" required />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required></textarea>
                </div>
                
                <button type="submit" className={styles.submitButton}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  );
} 