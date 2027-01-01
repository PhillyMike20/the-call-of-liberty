import { BookOpen, Sparkles, Users } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Epic Poem Style",
    description: "Written in lyrical verse that makes history unforgettable and a joy to read aloud.",
  },
  {
    icon: Sparkles,
    title: "Mythic Adventure",
    description: "Reimagines America's founding with the wonder and magic of ancient epic tales.",
  },
  {
    icon: Users,
    title: "Perfect for Families",
    description: "Ideal for read-alouds, classrooms, and homeschool enrichment for ages 7–12.",
  },
];

const themes = ["Courage", "Perseverance", "Freedom"];

const AboutSection = () => {
  return (
    <section className="py-24 bg-gradient-warm">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
            A Story That Brings History to Life
          </h2>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            The Call of Liberty transforms the story of America's founding into an epic poem 
            that captures young imaginations. Through lyrical verse and stunning illustrations, 
            children discover courage, freedom, and the extraordinary journey of George Washington.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center flex flex-col items-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-body">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Core Themes */}
        <div className="text-center">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
            Core Themes
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {themes.map((theme) => (
              <span
                key={theme}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-serif text-lg"
              >
                {theme}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;