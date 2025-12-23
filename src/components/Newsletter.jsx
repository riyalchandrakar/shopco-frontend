export default function Newsletter() {
  return (
    <section className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-black mb-6">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <input
            className="px-6 py-3 rounded-full text-black w-full md:w-80"
            placeholder="Enter your email address"
          />
          <button className="bg-white text-black px-8 py-3 rounded-full">
            Subscribe to Newsletter
          </button>
        </div>
      </div>
    </section>
  );
}
