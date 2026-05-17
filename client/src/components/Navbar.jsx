import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (

    <header className="fixed top-0 left-0 w-full z-50">

      <div className="bg-[#111827]/95 backdrop-blur-md border-b border-white/10">

        <div className="max-w-[1800px] h-[92px] mx-auto px-16 flex items-center justify-between">

          {/* LEFT LOGO */}

          <div className="w-[320px] flex items-center">

            <Link
              to="/"
              className="flex items-center gap-4"
            >

              <div className="w-14 h-14 rounded-xl bg-[#C8A96B] flex items-center justify-center text-black text-2xl font-bold">

                P

              </div>

              <div>

                <h1 className="text-[34px] text-[#F5F2EA] leading-none">

                  PrimeNest

                </h1>

                <p className="text-[#C8A96B] text-[11px] uppercase tracking-[0.35em] mt-2">

                  Luxury Real Estate

                </p>

              </div>

            </Link>

          </div>

          {/* CENTER NAV */}

          <nav className="flex-1 flex justify-center">

            <div style={{ display: "flex", alignItems: "center", gap: "64px",}}>

              <Link
                to="/"
                className="text-[#F5F2EA] text-[16px] tracking-wide hover:text-[#C8A96B] transition"
              >

                Home

              </Link>

              <Link
                to="/properties"
                className="text-[#F5F2EA] text-[16px] tracking-wide hover:text-[#C8A96B] transition"
              >

                Properties

              </Link>

              {user && (

                <>
                  <Link
                    to="/dashboard"
                    className="text-[#F5F2EA] text-[16px] tracking-wide hover:text-[#C8A96B] transition"
                  >

                    Dashboard

                  </Link>

                  <Link
                    to="/add-property"
                    className="text-[#F5F2EA] text-[16px] tracking-wide hover:text-[#C8A96B] transition"
                  >

                    Add Property

                  </Link>
                </>

              )}

              <Link
                to="/about"
                className="text-[#F5F2EA] text-[16px] tracking-wide hover:text-[#C8A96B] transition"
              >

                About

              </Link>

              <Link
                to="/contact"
                className="text-[#F5F2EA] text-[16px] tracking-wide hover:text-[#C8A96B] transition"
              >

                Contact

              </Link>

            </div>

          </nav>

          {/* RIGHT ACTIONS */}

          <div
            style={{
              width: "320px",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: "20px",
            }}
          >

            {!user ? (

              <>
                <Link
                  to="/register"
                  className="border border-[#C8A96B] text-[#F5F2EA] px-7 py-3 rounded-xl hover:bg-[#C8A96B] hover:text-black transition"
                >

                  Register

                </Link>

                <Link
                  to="/login"
                  className="bg-[#C8A96B] text-black px-8 py-3 rounded-xl font-semibold hover:bg-[#d6b67a] transition"
                >

                  Login

                </Link>
              </>

            ) : (

              <>
                <span className="text-[#F5F2EA] text-[16px]">

                  {user?.name}

                </span>

                <button
                  onClick={logout}
                  className="bg-[#C8A96B] text-black px-8 py-3 rounded-xl font-semibold hover:bg-[#d6b67a] transition"
                >

                  Logout

                </button>
              </>

            )}

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;