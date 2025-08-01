import Head from "next/head";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>SurajApp - Welcome</title>
        <meta name="description" content="Welcome to SurajApp - My Next.js application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className={styles.container}>
        <main className={styles.main}>
          <h1 className={styles.title}>
            Hello everyone Welcome to my page
          </h1>
          
          <p className={styles.description}>
            This is the home page of My app. Here you can find all the information you need. 
            I have made this project for showcasing my skills in Next.js and development skill.
          </p>
        </main>
      </div>
    </>
  );
}
