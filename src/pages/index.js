import Head from "next/head";
import Image from "next/image";
import HeaderLayout from "@/HeaderLayout"; // <-- directly from src, not a components folder
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Bangladesh Investment</title>
        <meta name="description" content="Bangladesh Investment Development Authority" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Full Screen Video Section */}
      <section className={styles["full-screen-wrapper"]}>
        <video autoPlay muted loop playsInline className={styles["bg-video"]}>
          <source src="/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className={styles["overlay-content"]}>
          {/* Use the layout from src */}
          <HeaderLayout currentPage="Home" />

          <section className={styles["header-text-section"]}>
            <h1>Bangladesh Investment</h1>
            <h2>Ecosystem Indices</h2>
          </section>

          <section className={styles["card-slider-section"]}>
            <div className={styles["slider-container"]}>
              <div className={styles["slider-viewport"]}>
                <div className={styles["slider-track"]}>
                  <div className={styles["slider-card"]}>BBX</div>
                  <div className={styles["slider-card"]}>LPI</div>
                  <div className={styles["slider-card"]}>CPPI</div>
                  <div className={styles["slider-card"]}>WTO</div>
                  <div className={styles["slider-card"]}>GDP</div>
                  <div className={styles["slider-card"]}>MPL</div>
                  <div className={styles["slider-card"]}>THK</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Municipality & Graph Section */}
      <section className={styles.split}>
        <section className={styles["municipality-section"]}>
          <div className="container">
            <h2>MCI 2024 Scores</h2>
            <p>Overall Score: 55.86</p>
          </div>

          <section className={styles["Graph-Creation"]}>
            <div className={styles["Content-Wrapper"]}>
              <section className={styles.graphsection}>
                <div className={styles["bar-container"]}>
                  <span className={styles["bar-label"]}>75.33</span>
                  <div className={styles.bar} style={{ height: "75%" }}></div>
                </div>
                <div className={styles["bar-container"]}>
                  <span className={styles["bar-label"]}>40.12</span>
                  <div className={styles.bar} style={{ height: "40%" }}></div>
                </div>
                <div className={styles["bar-container"]}>
                  <span className={styles["bar-label"]}>41.96</span>
                  <div className={styles.bar} style={{ height: "42%" }}></div>
                </div>
                <div className={styles["bar-container"]}>
                  <span className={styles["bar-label"]}>75.50</span>
                  <div className={styles.bar} style={{ height: "76%" }}></div>
                </div>
                <div className={styles["bar-container"]}>
                  <span className={styles["bar-label"]}>46.40</span>
                  <div className={styles.bar} style={{ height: "46%" }}></div>
                </div>
              </section>

              <section className={styles.belowsection}>
                <div className={styles.line}></div>
              </section>

              <section className={styles.Text}>
                <div className={styles.txt}>
                  <h6>Regulatory</h6>
                  <h6>Service</h6>
                  <h6>Delivery</h6>
                </div>
                <div className={styles.txt}>
                  <h6>Regulatory</h6>
                  <h6>Governance</h6>
                  <h6>& Institutional</h6>
                  <h6>Efficiencies</h6>
                </div>
                <div className={styles.txt}>
                  <h6>Services</h6>
                </div>
                <div className={styles.txt}>
                  <h6>Technology</h6>
                  <h6>Adoption</h6>
                </div>
                <div className={styles.txt}>
                  <h6>Economic</h6>
                  <h6>Potential &</h6>
                  <h6>Sectors</h6>
                </div>
              </section>
            </div>
          </section>
        </section>

        <section className={styles.Map}>
          <Image
            src="/mapBD.webp"
            alt="Bangladesh Map"
            className={styles["My-desh-Image"]}
            width={600}
            height={400}
          />
        </section>
      </section>
    </>
  );
}
