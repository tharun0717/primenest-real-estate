import Navbar from "../components/Navbar";

function Dashboard() {

  const savedProperties =
    JSON.parse(
      localStorage.getItem(
        "savedProperties"
      )
    ) || [];

  return (

    <div className="bg-[#0F0F10] min-h-screen text-[#F5F2EA]">

      <Navbar />

      <section className="pt-[160px] px-12">

        <div className="max-w-[1700px] mx-auto">

          {/* HEADER */}

          <div className="mb-16">

            <p className="text-[#C8A96B] uppercase tracking-[0.4em] text-sm mb-5">

              User Dashboard

            </p>

            <h1 className="text-[72px] leading-none mb-6">

              Welcome Back

            </h1>

            <p className="text-[#B8B1A6] text-xl">

              Manage your saved luxury properties.

            </p>

          </div>

          {/* STATS */}

          <div className="grid grid-cols-3 gap-10 mb-20">

            <div className="bg-[#18181B] border border-[#2A2A2D] rounded-[30px] p-10">

              <p className="text-[#B8B1A6] mb-4">

                Saved Properties

              </p>

              <h2 className="text-[72px] text-[#C8A96B]">

                {savedProperties.length}

              </h2>

            </div>

            <div className="bg-[#18181B] border border-[#2A2A2D] rounded-[30px] p-10">

              <p className="text-[#B8B1A6] mb-4">

                Active Inquiries

              </p>

              <h2 className="text-[72px] text-[#C8A96B]">

                0

              </h2>

            </div>

            <div className="bg-[#18181B] border border-[#2A2A2D] rounded-[30px] p-10">

              <p className="text-[#B8B1A6] mb-4">

                Scheduled Visits

              </p>

              <h2 className="text-[72px] text-[#C8A96B]">

                0

              </h2>

            </div>

          </div>

          {/* SAVED PROPERTY LIST */}

          <div>

            <h2 className="text-5xl mb-12">

              Saved Properties

            </h2>

            {savedProperties.length === 0 ? (

              <div className="bg-[#18181B] border border-[#2A2A2D] rounded-[30px] p-12 text-center">

                <p className="text-[#B8B1A6] text-xl">

                  No saved properties yet.

                </p>

              </div>

            ) : (

              <div className="grid grid-cols-3 gap-10">

                {savedProperties.map((property) => (

                  <div
                    key={property._id}
                    className="bg-[#18181B] border border-[#2A2A2D] rounded-[28px] overflow-hidden"
                  >

                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-[250px] object-cover"
                    />

                    <div className="p-6">

                      <h3 className="text-3xl mb-3">

                        {property.title}

                      </h3>

                      <p className="text-[#B8B1A6] mb-5">

                        {property.location}

                      </p>

                      <h4 className="text-[#C8A96B] text-4xl">

                        {property.price}

                      </h4>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </section>

    </div>

  );
}

export default Dashboard;