import healingImage from "@/assets/healing-hands.jpg";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const services = [
    {
      title: "Roots & Origin Identification",
      description: "Helping individuals and communities discover and reconnect with their ancestral heritage and cultural identity.",
      icon: "🌳"
    },
    {
      title: "Community Trauma Healing",
      description: "Facilitating healing processes that address historical and contemporary trauma within communities.",
      icon: "🤝"
    },
    {
      title: "Natural Law Appreciation",
      description: "Teaching and practicing the wisdom of natural laws that govern sustainable living and harmony.",
      icon: "🍃"
    },
    {
      title: "Agroecology & Landscaping",
      description: "Transforming landscapes through sustainable agricultural practices that honor traditional knowledge.",
      icon: "🌱"
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-gradient-nature">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Sacred Work
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Ziva Kwawakabva Trust is dedicated to helping people rediscover their roots 
            while fostering healing, sustainability, and connection to the natural world.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={healingImage} 
              alt="Hands nurturing seedlings representing growth and healing"
              className="rounded-2xl shadow-earth w-full h-96 object-cover"
            />
          </div>
          <div className="text-white">
            <h3 className="text-3xl font-bold mb-6">
              Going Back to Roots Organically
            </h3>
            <p className="text-lg leading-relaxed mb-6 opacity-90">
              In a world that often disconnects us from our heritage, we believe that 
              true healing begins with understanding where we come from. Our approach 
              combines traditional wisdom with modern understanding to create pathways 
              for authentic reconnection.
            </p>
            <p className="text-lg leading-relaxed opacity-90">
              Through community-centered practices, we foster environments where 
              people can explore their identity, heal from trauma, and build 
              sustainable relationships with the land and each other.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h4 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h4>
                <p className="text-white/80 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;