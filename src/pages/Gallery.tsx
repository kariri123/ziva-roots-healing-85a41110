import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import community2 from "@/assets/gallery/community2.jpg";
import community from "@/assets/gallery/community.jpg";
import seeds1 from "@/assets/gallery/seeds1.jpg";
import seeds2 from "@/assets/gallery/seeds2.jpg";
import naturalLaw1 from "@/assets/gallery/healing-1.jpg";
import naturalLaw2 from "@/assets/gallery/natural-law-2.jpg";
import  manure1 from "@/assets/gallery/manure1.jpg"; // New image 1
import holistic from "@/assets/gallery/holistic.jpg"; // New image 2
import comm3 from "@/assets/gallery/comm2.jpg";
import hllm from "@/assets/gallery/hllmtraining.jpg";
import hllm2 from "@/assets/gallery/bomafence.jpg";
import seeds3 from "@/assets/gallery/crop2.jpg";
import crops from "@/assets/gallery/h2.jpg";
import crops2 from "@/assets/gallery/zk3.jpg";
import crops3 from "@/assets/gallery/zk6.jpg";
import comm4 from "@/assets/gallery/commengage.jpg";
import hllm3 from "@/assets/gallery/hllmtraining3.jpg";
import hllm4 from "@/assets/gallery/water table recharchiging.jpg";
import hllm5 from "@/assets/gallery/hllmvisit.jpg";
import hllm6 from "@/assets/gallery/demonstration.jpg";
import school from "@/assets/gallery/school.jpg";
import school2 from "@/assets/gallery/schcool2.jpg";



const categories = [
  {
    id: "roots",
    name: "Community",
    images: [
      { src: community2, alt: "Discovering ancestral heritage through community dialogue" },
      { src: community, alt: "Elders in the community" },
        { src: comm3, alt: " community training" },
        { src: comm4, alt: " community engagement" },
        { src:school, alt: " community engagement" },
        { src:school2, alt: " community engagement" },


    ],
  },
  {
    id: "healing",
    name: "Seeds and crops ",
    images: [
      { src: seeds1, alt: "Community seed showcasing" },
      { src: seeds2, alt: "variety seeds showcasing" },
        { src: seeds3, alt: "variety seeds showcasing" },
        { src: crops, alt: "field showcasing" },
        { src: crops2, alt: "maize field showcasing" },
        { src: crops3, alt: "organic honey" },

    ],
  },
  {
    id: "natural-law",
    name: "Natural Law Appreciation",
    images: [
      { src: naturalLaw1, alt: "Learning from nature in forest setting" },
      { src: naturalLaw2, alt: "Nature meditation and connection" },
    ],
  },
  {
    id: "agroecology",
    name: "Landscaping & Holistic Management",
    images: [
      { src: manure1, alt: "Regenerative organic manure" },
        { src: hllm, alt: "HLLM Training" },
      { src: holistic, alt: "Permaculture " },
        { src: hllm2, alt: "Boma Fence donation " },
        { src: hllm3, alt: "HLLM Training " },
        { src: hllm4, alt: "Participants appreciating the water table recharging technic if we farm and grass. " },
        { src: hllm5, alt: "Kraal Visit " },
        { src: hllm6, alt: "HLLM Demonstration at the kraal " },



    ],
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredCategories = activeCategory
    ? categories.filter((cat) => cat.id === activeCategory)
    : categories;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore our work across different activities and see the impact we're making in communities.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-10">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full transition-all ${
                activeCategory === null
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full transition-all ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {filteredCategories.map((category) => (
            <div key={category.id} className="mb-16">
              <h2 className="text-2xl font-bold text-foreground mb-6 pb-2 border-b border-border">
                {category.name}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {category.images.map((image, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-2xl shadow-lg"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white text-sm">{image.alt}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Gallery;
