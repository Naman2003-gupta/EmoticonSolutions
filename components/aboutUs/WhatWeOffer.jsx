import React from 'react'

function whatWeOffer() {


    const services = [
        { title: "Web & Mobile Development", icon: "💻", borderColor: "#22c55e" },
        { title: "Product Management", icon: "📧", borderColor: "#3b82f6" },
        { title: "Fast Customer Support", icon: "📞", borderColor: "#f97316" },
        { title: "Human Resources", icon: "🔔", borderColor: "#000000" },
        { title: "Design and Creatives", icon: "📑", borderColor: "#6b7280" },
        { title: "Marketing and Communication", icon: "📈", borderColor: "#ef4444" },
        { title: "Business Development", icon: "💼", borderColor: "#71717a" },
        { title: "04 More Service", icon: "↗️", borderColor: "#eab308" },
      ];


  return (
    <div>
                <section className="py-16 text-center">
          <h2 className="text-3xl font-bold mb-10">
            Managing your business with our <span className="text-[#FFAB00]">best service</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mx-auto max-w-screen-lg">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-6 rounded-lg shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                style={{
                  borderBottom: '4px solid transparent',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = service.borderColor)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'transparent')}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold">{service.title}</h3>
                {service.highlighted && (
                  <div className="mt-4 h-1 w-full transition-all duration-300" />
                )}
              </div>
            ))}
          </div>
        </section>
    </div>
  )
}

export default whatWeOffer