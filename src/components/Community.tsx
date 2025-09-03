import communityImage from "@/assets/community-healing.jpg";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Community = () => {
  const testimonials = [
    {
      quote: "Through Ziva Kwawakabva, I discovered not just my ancestry, but my purpose in healing our community.",
      author: "Tendai M.",
      role: "Community Leader"
    },
    {
      quote: "The agroecology training transformed how we farm and how we see our relationship with the land.",
      author: "Grace N.",
      role: "Farmer & Educator"
    },
    {
      quote: "The trauma healing circles have brought peace to wounds I didn't know needed healing.",
      author: "Joseph K.",
      role: "Youth Coordinator"
    }
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Community Voices
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Hear from those whose lives have been transformed through our work together.
          </p>
        </div>

        {/* Main Image & Text */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 lg:order-1">
            <h3 className="text-3xl font-bold text-foreground mb-6">
              Healing in Unity
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Our community healing circles bring people together to share stories, 
              process trauma, and build stronger bonds. These gatherings honor traditional 
              practices while addressing contemporary challenges.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Through shared experiences and mutual support, we create spaces where 
              healing becomes a collective journey rather than an individual struggle.
            </p>
            <Button variant="nature" size="lg">
              Join Our Community
            </Button>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src={communityImage} 
              alt="Community gathering under an acacia tree for healing ceremony"
              className="rounded-2xl shadow-soft w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-gradient-warm border-none shadow-soft">
              <CardContent className="p-6">
                <blockquote className="text-lg italic text-white mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="text-white/90">
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm opacity-80">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Community;