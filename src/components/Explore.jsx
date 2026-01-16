import features from "@/data/features";

export default function Explore() {
  return (
   <section className="w-full bg-[#D2E1FF80]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">

    {/* Heading */}
    <div className="mb-6">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-[#F5AB40]">
        What You’ll Gain
      </h2>

      <p className="mt-2 text-lg max-w-2xl font-semibold text-black">
        The critical shifts every enterprise must plan for:
      </p>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((item, index) => (
        <div
          key={index}
          className="bg-white
          border border-gray-200
          rounded-sm
          p-6
          aspect-[390/190]
          shadow-[0px_4px_34px_0px_#00000026]"
        >
          <div>
            {/* Image + title */}
            <div className="flex items-center gap-3">
              <img src={item.icon} className="w-10 h-10" />
              <h3 className="font-semibold text-lg">
                {item.title}
              </h3>
            </div>

            {/* Description */}
            <p className="mt-3 text-base font-medium text-gray-700">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
  );
}
