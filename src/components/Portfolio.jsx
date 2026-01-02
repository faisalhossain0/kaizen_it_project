import React from 'react'

const ProjectCard = ({ image, title, description, link }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-64 object-cover transition-transform hover:scale-105 duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <a 
          href={link} 
          className="inline-flex items-center text-gray-700 hover:text-primary transition-colors"
        >
          View in Dribbble
          <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </div>
  )
}

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80',
      title: 'Ahuse',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.',
      link: 'https://dribbble.com'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80',
      title: 'App Dashboard',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.',
      link: 'https://dribbble.com'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80',
      title: 'Easy Rent',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.',
      link: 'https://dribbble.com'
    }
  ]

  return (
    <section className="py-16 bg-gray-50" id="portfolio">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <div>
            <p className="text-gray-700 mb-2">Recent Projects</p>
            <h2 className="text-3xl md:text-4xl font-bold">My Portfolio</h2>
          </div>
          <a 
            href="https://dribbble.com" 
            className="hidden md:flex items-center bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073-.244-.563-.497-1.125-.767-1.68 2.31-1 4.165-2.358 5.548-4.082 1.35 1.594 2.197 3.619 2.322 5.835zm-3.842-7.282c-1.205 1.554-2.868 2.783-4.986 3.68-1.016-1.861-2.178-3.676-3.488-5.438.779-.197 1.591-.314 2.43-.314 2.275 0 4.368.779 6.044 2.072zm-8.228-1.49c1.331 1.742 2.511 3.538 3.537 5.381-2.43.715-5.331 1.082-8.684 1.105.692-2.835 2.601-5.193 5.147-6.486zm-5.816 8.519c0-.054.003-.108.004-.161 3.754-.036 7.068-.456 9.865-1.308.274.558.538 1.116.788 1.677-3.13.789-5.925 2.294-8.254 4.517-1.488-1.469-2.427-3.43-2.403-5.725zm3.324 6.871c2.1-2.002 4.697-3.289 7.66-3.936.898 2.366 1.899 4.779 3.001 7.252-1.668.903-3.633 1.406-5.692 1.406-1.833 0-3.547-.489-5.017-1.35.027-.127.052-.283.048-.372zm10.516 1.932c-1.022-2.312-1.945-4.576-2.79-6.795 1.866-.573 3.944-.601 6.279-.077-.283 2.461-1.548 4.612-3.489 6.872z" />
            </svg>
            Visit My Dribbble
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard 
              key={project.id}
              image={project.image}
              title={project.title}
              description={project.description}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio