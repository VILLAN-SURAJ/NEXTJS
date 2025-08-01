import Head from "next/head";
import styles from "@/styles/About.module.css";

export default function About() {
  return (
    <>
      <Head>
        <title>About - SurajApp</title>
        <meta name="description" content="About SurajApp - Learn more about our services" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className={styles.container}>
        <main className={styles.main}>
          <h1 className={styles.title}>About Us</h1>
          
          <p className={styles.description}>
            Welcome to SurajApp! We are passionate about creating innovative solutions 
            for modern businesses. Our team specializes in web development, mobile applications, 
            and digital consulting services.
          </p>
          
          <div className={styles.content}>
            <h2>Our Mission</h2>
            <p>
              To provide cutting-edge technology solutions that help businesses grow and succeed 
              in the digital age. We believe in delivering quality, scalable, and user-friendly 
              applications that make a difference.
            </p>
            
            <h2>Our Values</h2>
            <ul>
              <li>Innovation and creativity</li>
              <li>Quality and reliability</li>
              <li>Customer satisfaction</li>
              <li>Continuous learning</li>
            </ul>
          </div>
        </main>
      </div>
    </>
  );
} 