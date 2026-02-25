

export default function Contact() {
  
  
  
    return (
    <section className="bg-[#F4F9FC] py-16">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-[14px] font-medium text-[#C72535]">USER CONTACT</h2>
          <h3 className="text-[30px] font-semibold text-gray-800">
            Contact Us for those interested.
          </h3>
          <p className="text-gray-600">
            The standard chunk of Lorem Ipsum used since the is reproduced below for those interested.
          </p>
        </div>

        {/* Right form */}
        <div className="md:w-1/2 flex items-center space-x-4">
          <input
            type="email"
            autoComplete="off"
            placeholder="Enter your email address"
            className="flex-1 border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition">
            SUBSCRIBE
          </button>
        </div>
      </div>
    </section>
  );
}
