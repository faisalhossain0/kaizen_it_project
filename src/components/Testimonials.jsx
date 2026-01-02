import React from "react";

const testimonials = [
  {
    name: "Dianne Russell",
    role: "Starbucks",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra.",
  },
  {
    name: "Kristin Watson",
    role: "Louis Vuitton",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra.",
  },
  {
    name: "Kathryn Murphy",
    role: "McDonald's",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra.",
  },
];

const App = () => {
  return (
    <div id="testimonials" className="bg-[#F5FCFF] py-24 rounded-lg border border-gray-100 h-full flex flex-col">
      <div className="container mx-auto flex flex-col items-center mb-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-gray-600 font-medium">Clients Feedback</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Customer testimonials
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg p-6 bg-transparent shadow-sm hover:shadow-md transition"
            >
              {/* Stars */}
              <div className="flex text-teal-700 mb-4">
                {Array(5)
                  .fill()
                  .map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.858 1.52 8.223L12 18.896 4.544 23.387l1.52-8.223L0 9.306l8.332-1.151z"
                      />
                    </svg>
                  ))}
              </div>

              {/* Review */}
              <p className="text-gray-700 mb-6">"{item.review}"</p>

              {/* User */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
