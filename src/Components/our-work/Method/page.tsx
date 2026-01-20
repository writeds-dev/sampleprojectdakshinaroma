import React from 'react';
const workData = [
  {
    id: 1,
    title: "Thirst Project to Build a Freshwater Well in Uganda",
    content: (
      <>
        <p className="mb-4">
          Shivi Jain and Sahil Jain initiated a creative approach to <strong>support the Thirst Project's mission</strong> of constructing a freshwater well in Uganda.
        </p>
        <p>
          They organized cooking classes featuring a variety of authentic dishes, with each class admission priced at $25 for two individuals. Through their dedicated efforts, they successfully generated more than $6000 within just five months, demonstrating the power of innovative fundraising for vital causes.
        </p>
      </>
    ),
    image: "/Home/6.webp",
    alt: "Water Crisis in Uganda - People carrying buckets",
    reverse: false,
  },
  {
    id: 2,
    title: "Raised Money for Ekal Vidyalaya",
    content: (
      <>
        <p className="mb-4">
          Ekal Vidyalaya is an organization on a mission to bring basic education to every child across rural India. Shivi baked chocolate lava cakes for Tabla Indian Restaurant and donated the profits to Ekal Vidyalaya.
        </p>
        <p>
          Furthermore, to create awareness for raising money for Ekal, Shivi, and Scott Joseph collaborated together to teach how to make handmade chicken curry and rice.
        </p>
      </>
    ),
    image: "/Home/7.webp",
    alt: "Children holding signs asking for help with education",
    reverse: true,
  },
  {
    id: 3,
    title: "Charity for Faine House Residents to provide Sustainable Garden",
    content: (
      <>
        <p className="mb-4">
          Shivi was motivated to support the Faine House after learning about it from her mother. A transitional living facility called The Faine House helps young adults who leave group homes and foster care in their move to independence.
        </p>
        <p>
          In order to give the residents of Faine House a healthy diet and a relaxing activity to help them relax, she is collaborating with Feed Hunger Now to develop a sustainable garden.
        </p>
      </>
    ),
    image: "/Home/8.webp",
    alt: "Group photo at a dinner event",
    reverse: false,
  },
  {
    id: 4,
    title: "Cooking for Cause Hosted its first Post-Covid Cooking Class",
    content: (
      <>
        <p className="mb-4">
          We are happy to announce that Cooking for Cause Hosted an amazing Cooking Class in Tabla Indian Restaurant Ballroom, a huge success. This remarkable event took place at the spacious and elegant Tabla Indian Restaurant Ballroom, resulting in a resounding success.
        </p>
        <p>
          The event's success was a collective achievement, highlighting the dedication of our team, the enthusiasm of participants, and the support of our partners. Stay tuned for upcoming Cooking for Cause gatherings that blend the joys of cooking with the power of making a positive impact.
        </p>
      </>
    ),
    image: "/Home/5.webp",
    alt: "Large group cooking class in a ballroom",
    reverse: true,
  },
];

const OurWork = () => {
  return (
    <div className="bg-white min-h-screen py-12 font-sans text-gray-800">

      {/* --- HEADER SECTION --- */}
      <div className="max-w-4xl mx-auto text-center px-4 mb-16">
        <h1 className="text-4xl font-bold uppercase mb-8">
          <span className="text-orange-500">Our</span> <span className="text-gray-900">Work</span>
        </h1>

        <p className="text-sm md:text-base mb-4 leading-relaxed font-medium">
          Cooking for Cause was founded in 2019 by Shivi Jain to serve the most vulnerable people on earth via purposeful relief and development.
        </p>

        <p className="text-sm md:text-base leading-relaxed text-gray-600">
          The major challenges facing a community, such as lack of access to water, debilitating socioeconomic problems, and child hunger, are addressed in collaboration with local leaders.
        </p>
      </div>

      {/* --- CONTENT SECTIONS (Zig-Zag Layout) --- */}
      <div className="max-w-6xl mx-auto px-4 space-y-20">
        {workData.map((section) => (
          <div
            key={section.id}
            className={`flex flex-col ${section.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-start gap-8 md:gap-12`}
          >
            {/* Text Side */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {section.title}
              </h2>
              <div className="text-sm md:text-base text-gray-700 leading-relaxed text-justify">
                {section.content}
              </div>
            </div>

            {/* Image Side */}
            <div className="flex-1 w-full">
              <div className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img
                  src={section.image}
                  alt={section.alt}
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default OurWork;