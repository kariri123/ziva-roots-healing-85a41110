import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import roots1 from "@/assets/gallery/roots-1.jpg";
import roots2 from "@/assets/gallery/roots-2.jpg";
import healing1 from "@/assets/gallery/healing-1.jpg";
import healing2 from "@/assets/gallery/healing-2.jpg";
import naturalLaw1 from "@/assets/gallery/natural-law-1.jpg";
import naturalLaw2 from "@/assets/gallery/natural-law-2.jpg";
import agroecology1 from "@/assets/gallery/agroecology-1.jpg";
import agroecology2 from "@/assets/gallery/agroecology-2.jpg";

const categories = [
  {
    id: "roots",
    name: "Roots & Origin Identification",
    images: [
      { src: roots1, alt: "Discovering ancestral heritage through traditional artifacts" },
      { src: roots2, alt: "Elders sharing stories with younger generation" },
    ],
  },
  {
    id: "healing",
    name: "Community Trauma Healing",
    images: [
      { src: healing1, alt: "Community healing circle at sunset" },
      { src: healing2, alt: "Therapeutic healing workshop session" },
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
    name: "Agroecology & Landscaping",
    images: [
      { src: agroecology1, alt: "Sustainable organic farming" },
      { src: agroecology2, alt: "Permaculture food forest harvesting" },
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
