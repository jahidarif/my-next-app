import HeaderLayout from "@/HeaderLayout";
import Image from "next/image";
import styles from "@/styles/About.module.css";

export default function About() {
  return (
    <>
      <HeaderLayout currentPage="About" />
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Blog Section */}
          <div className={styles.blog}>
            <h2>About BIDA</h2>
            <p>
              The Bangladesh Investment Development Authority (BIDA) is the premier
              government agency responsible for promoting and facilitating investment
              in Bangladesh. It serves as a one-stop service center for investors,
              streamlining regulatory processes and supporting business growth. BIDA
              also provides guidance on investment opportunities, economic policies,
              and incentives. Through strategic planning and active promotion, BIDA
              aims to attract sustainable and productive investments to foster
              national development.
            </p>
          </div>

          {/* Image Section */}
          <div className={styles.imageWrapper}>
            <Image
              src="/Bida.png"
              alt="BIDA"
              width={600}
              height={400}
              className={styles.image}
            />
          </div>
        </div>
      </main>
    </>
  );
}
