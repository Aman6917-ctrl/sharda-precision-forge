import { Helmet } from "react-helmet-async";
import { Target, Eye, Users, Award, Shield, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CTASection from "@/components/CTASection";
import { Card, CardContent } from "@/components/ui/card";
import workshopImage from "@/assets/workshop-interior.jpg";

const About = () => {
  const values = [
    {
      icon: Award,
      title: "Quality First",
      description: "Every component we produce meets the highest standards of precision and durability.",
    },
    {
      icon: Clock,
      title: "On-Time Delivery",
      description: "We understand your deadlines and ensure timely completion of every project.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our skilled technicians bring decades of combined experience to every job.",
    },
    {
      icon: Shield,
      title: "Reliability",
      description: "Count on us for consistent quality and dependable service, every single time.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | Sharda Engineering Works - 25+ Years of Excellence</title>
        <meta
          name="description"
          content="Learn about Sharda Engineering Works, India's trusted precision machining partner since 1995. Discover our mission, values, and commitment to engineering excellence."
        />
      </Helmet>

      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <span className="text-accent uppercase tracking-widest text-sm font-medium">
                Our Story
              </span>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl mt-4 mb-6 text-foreground">
                ABOUT SHARDA<br />
                <span className="text-gradient-accent">ENGINEERING</span>
              </h1>
              <p className="text-muted-foreground text-xl leading-relaxed">
                For over 25 years, we've been the backbone of India's manufacturing 
                industry, delivering precision machining solutions that power progress.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-5xl mb-6 text-foreground">
                  OUR JOURNEY
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 1995, Sharda Engineering Works began as a small workshop 
                    with a big vision: to become India's most trusted name in precision 
                    machining. Today, we stand as a testament to that dream, serving 
                    clients across manufacturing, automobile, and construction industries.
                  </p>
                  <p>
                    Our founder, Mr. Sharda Prasad, believed that precision isn't just 
                    about measurements—it's about understanding the client's needs and 
                    delivering solutions that exceed expectations. This philosophy 
                    continues to guide us today.
                  </p>
                  <p>
                    Over the years, we've invested in state-of-the-art machinery, 
                    trained world-class technicians, and built relationships that 
                    span generations. Our workshop has grown, but our commitment to 
                    quality remains unchanged.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src={workshopImage}
                  alt="Sharda Engineering Workshop"
                  className="w-full h-[500px] object-cover rounded-lg"
                />
                <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-accent">
                  <div className="font-display text-5xl">1995</div>
                  <div className="text-sm uppercase tracking-wider">Established</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-navy">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card variant="industrial" className="p-8">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Target className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="font-display text-3xl text-foreground">OUR MISSION</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide unparalleled precision machining services that empower 
                    Indian industries to compete on a global scale. We strive to be 
                    more than a vendor—we aim to be a partner in our clients' success.
                  </p>
                </CardContent>
              </Card>

              <Card variant="industrial" className="p-8">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Eye className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="font-display text-3xl text-foreground">OUR VISION</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To be recognized as India's premier precision engineering partner, 
                    known for innovation, reliability, and an unwavering commitment to 
                    excellence that sets the industry benchmark.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-accent uppercase tracking-widest text-sm font-medium">
                What Drives Us
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-4 text-foreground">
                OUR CORE VALUES
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} variant="industrial" className="p-6 text-center">
                  <CardContent className="p-0">
                    <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="font-display text-xl mb-3 text-foreground">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default About;
