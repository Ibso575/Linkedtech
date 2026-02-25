import heroimg from "../assets/hero-img.png"


export default function Hero() {
  
  
    return (
    <section className="bg-white py-16">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        
        {/* Left content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-red-600 uppercase font-bold text-lg">
            FAVORITE BRANDS
          </h2>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="text-blue-600">An exciting place</span>
            <br />
            <span className="text-black">for the whole family to shop.</span>
          </h1>
          <div className="w-32 border-b-4 border-dotted border-blue-600"></div>
          <p className="text-gray-600 max-w-md">
            The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested.
          </p>
          <div className="flex items-center space-x-6">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition">
              SHOP NOW
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-3xl font-bold text-black">$249.99</span>
              <span className="text-gray-400 line-through">$249.99</span>
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src={heroimg}
            alt="Bluetooth Speaker"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}
