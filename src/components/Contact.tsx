import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import JoinForm from "./JoinForm";

const Contact = () => {
  const contactMethods = [
    {
      icon: "📧",
      title: "Email Us",
      content: "enquiries@zivakwawakabva.co.zw",
      description: "Reach out for inquiries about our programs"
    },
    {
      icon: "📱",
      title: "Follow Us",
      content: "Facebook: zkwawakabva",
      description: "Stay updated with our latest activities"
    },
    {
      icon: "🌍",
      title: "Visit Us",
      content: "Zimbabwe",
      description: "Connect with our local community"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-earth">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Connect With Us
        </h2>
        <p className="text-xl text-white/90 mb-12 leading-relaxed">
          Ready to begin your journey of discovery and healing? 
          We're here to walk alongside you.
        </p>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contactMethods.map((method, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/20 transition-all duration-300">
              <CardHeader>
                <div className="text-4xl mb-2">{method.icon}</div>
                <CardTitle className="text-white">{method.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white font-semibold mb-2">{method.content}</p>
                <p className="text-white/80 text-sm">{method.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-4">
            Start Your Journey Today
          </h3>
          <p className="text-white/90 mb-6 leading-relaxed">
            Whether you're seeking to understand your roots, heal from trauma, 
            or learn sustainable practices, we invite you to connect with our community.
          </p>
          <JoinForm
            trigger={
              <button className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium border-2 border-white text-white rounded-md hover:bg-white hover:text-primary transition-all duration-300">
                Get Started
              </button>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;