import feature from "@/data/feature";
export default function Event() {
  return (
   <section className="w-full bg-[#00FFFF]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">

    {/* Heading */}
    <div className="mb-6">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-[#1D4DF4]">
       Event Agenda
      </h2>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {feature.map((item, index) => (
        <div
          key={index}
          className="bg-white
          border border-gray-200
          rounded-sm
          p-6
          aspect-[390/310]
          shadow-[0px_4px_34px_0px_#00000026]"
        >
          <div>
            {/* Image + title */}
            <div className="flex items-center gap-3">
              <h3 className="font-bold text-lg text-[#1D4DF4]">
                {Array.isArray(item.title) ? (
                item.title.map((line, i) => (
                <span key={i} className="block">
                {line}
                </span>
               ))
               ) : (
               item.title
               )}
              </h3>
            </div>
             <p className="mt-3 text-base font-semibold text-[#000000]">
              {item.name}
            </p>
            {/* Description */}
            <p className="mt-3 text-base font-medium text-[#000000]">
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