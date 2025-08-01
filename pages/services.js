import Head from "next/head";
import styles from "@/styles/Services.module.css";

export default function Services() {
  return (
    <>
      <Head>
        <title>Services - SurajApp</title>
        <meta name="description" content="Our services at SurajApp - Web Development, Mobile Development, and Consulting" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className={styles.container}>
        <main className={styles.main}>
          <h1 className={styles.title}>Our Services</h1>
          
          <p className={styles.description}>
            We offer comprehensive solutions to help your business thrive in the digital world.
          </p>
          
          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <h3>Web Development</h3>
              <p>
                Modern, responsive websites and web applications built with the latest technologies. 
                We create fast, secure, and scalable solutions for your business needs.
              </p>
              <ul>
                <li>React.js & Next.js Development</li>
                <li>E-commerce Solutions</li>
                <li>Custom Web Applications</li>
                <li>API Development</li>
              </ul>
            </div>
            
            <div className={styles.serviceCard}>
              <h3>Mobile Development</h3>
              <p>
                Native and cross-platform mobile applications that provide excellent user experience 
                across all devices and platforms.
              </p>
              <ul>
                <li>iOS & Android Development</li>
                <li>React Native Applications</li>
                <li>Progressive Web Apps</li>
                <li>App Maintenance & Updates</li>
              </ul>
            </div>
            
            <div className={styles.serviceCard}>
              <h3>Consulting</h3>
              <p>
                Strategic technology consulting to help you make informed decisions about your 
                digital transformation journey.
              </p>
              <ul>
                <li>Technology Strategy</li>
                <li>Digital Transformation</li>
                <li>Performance Optimization</li>
                <li>Security Audits</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </>
  );
} 