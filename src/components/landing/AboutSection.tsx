import { BookOpen, Sparkles, Users } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Epic Poem Style",
    description: "Written in lyrical verse that makes history memorable and a joy to read aloud.",
  },
  {
    icon: Sparkles,
    title: "Mythic Adventure",
    description: "Reimagines America's founding with the wonder of classical epic tales.",
  },
  {
    icon: Users,
    title: "Made for Sharing",
    description: "A read-aloud for families, classrooms, and homeschool settings for ages 7–12.",
  },
];

const themes = ["Courage", "Perseverance", "Freedom", "Sacrifice"];

const AboutSection = () => {
  return (
    <section id="about" className="bg-gradient-warm py-24">
      <div className="container px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-6 font-serif text-3xl font-bold text-primary md:text-4xl">
            What Makes It Different
          </h2>
          <p className="font-body text-lg leading-relaxed text-muted-foreground">
            The Call of Liberty tells America's founding as an illustrated epic poem.
            Through lyrical verse and cinematic illustrations, young readers meet
            courage, freedom, and the myth-inspired journey of George Washington.
          </p>
        </div>

        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center rounded-xl bg-card p-8 text-center shadow-lg"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-secondary/20">
                <feature.icon className="h-7 w-7 text-secondary" />
              </div>
              <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="font-body text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
            Core Themes
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {themes.map((theme) => (
              <span
                key={theme}
                className="rounded-full bg-primary px-6 py-3 font-serif text-lg text-primary-foreground"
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
