import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STORIES } from "@/data/stories";

const StoryDetail = () => {
  const { slug } = useParams();
  const story = STORIES.find((s) => s.slug === slug);

  if (!story) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-3xl px-6 pt-32 pb-20 text-center">
          <h1 className="text-3xl font-bold text-foreground">Story not found</h1>
          <p className="mt-3 text-muted-foreground">The story you're looking for doesn't exist.</p>
          <Link to="/#stories" className="mt-6 inline-flex items-center gap-2 text-primary hover:text-primary/80">
            <ArrowLeft size={18} /> Back to stories
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <article className="pt-24 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          <Link
            to="/#stories"
            className="mb-6 inline-flex items-center gap-2 text-primary transition-colors hover:text-primary/80"
          >
            <ArrowLeft size={18} /> Back to stories
          </Link>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            {story.tag}
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {story.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar size={14} />
            <span>{story.date}</span>
          </div>

          <div className="relative my-10 aspect-[16/9] overflow-hidden rounded-2xl shadow-earth">
            <img src={story.img} alt={story.title} className="h-full w-full object-cover" />
          </div>

          <div className="prose prose-lg max-w-none space-y-6 text-foreground/90">
            {story.body.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
};

export default StoryDetail;