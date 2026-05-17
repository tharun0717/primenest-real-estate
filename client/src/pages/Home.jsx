import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

function Home() {

  return (

    <div className="bg-[#0F0F10] min-h-screen overflow-x-hidden">

      <Navbar />

      {/* HERO SECTION */}

      <section className="relative h-screen">

        {/* BACKGROUND IMAGE */}

        <img
          src="https://images.pexels.com/photos/34188579/pexels-photo-34188579.jpeg"
          alt="Luxury Villa"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/70" />

        {/* CONTENT */}

        <div className="relative z-10 h-full flex items-center">

          <div className="max-w-[1700px] mx-auto w-full px-20">

            <div className="max-w-[850px] mt-20">

              {/* LABEL */}

              <p
                style={{
                  color: "#D6B67A",
                  letterSpacing: "0.45em",
                  fontSize: "18px",
                  marginBottom: "28px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                }}
              >

                Prime Luxury Collection

              </p>

              {/* HEADING */}

              <h1
                style={{
                  fontSize: "96px",
                  lineHeight: "0.95",
                  color: "#F8F5EF",
                  marginBottom: "38px",
                  fontWeight: "700",
                  textShadow:
                    "0 10px 40px rgba(0,0,0,0.45)",
                }}
              >

                Discover Elite
                <br />
                Luxury Living

              </h1>

              {/* DESCRIPTION */}

              <p
                style={{
                  color: "#E7DED2",
                  fontSize: "28px",
                  lineHeight: "1.8",
                  maxWidth: "760px",
                  marginBottom: "55px",
                  fontWeight: "400",
                }}
              >

                Explore premium villas,
                luxury penthouses,
                architectural masterpieces,
                and modern residences crafted
                for extraordinary lifestyles.

              </p>

              {/* BUTTONS */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                }}
              >

                <Link
                  to="/properties"
                  style={{
                    background: "#C8A96B",
                    color: "#111",
                    padding: "20px 38px",
                    borderRadius: "18px",
                    fontSize: "18px",
                    fontWeight: "700",
                    textDecoration: "none",
                    boxShadow:
                      "0 10px 30px rgba(0,0,0,0.3)",
                  }}
                >

                  Explore Properties

                </Link>

                <Link
                  to="/register"
                  style={{
                    border:
                      "2px solid rgba(255,255,255,0.3)",
                    color: "#F5F2EA",
                    padding: "20px 38px",
                    borderRadius: "18px",
                    fontSize: "18px",
                    fontWeight: "600",
                    textDecoration: "none",
                    background:
                      "rgba(0,0,0,0.25)",
                    backdropFilter: "blur(10px)",
                  }}
                >

                  Get Started

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;