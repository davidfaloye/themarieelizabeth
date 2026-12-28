import FloatingShape from "@/components/FloatingShape";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/Marie_Elizabeth.png";
import NonDiscriminationPolicy from "@/components/NonDiscriminationPolicy";
import { Star, Heart, PhoneCall, Clock, Calendar, Users, BookOpen, Shield, Sparkles } from "lucide-react";

const Index = () => {
  const handleInterestClick = () => {
    window.open("https://schools.mybrightwheel.com/sign-in?redirect_path=forms/057aabe0-6c64-43ee-ac3c-a97ff3034351/self-service", "_blank");
  };

  const year = new Date().getFullYear();

  

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Floating decorative shapes */}
      <FloatingShape shape="circle" size="lg" color="coral" className="top-20 left-10" delay="0s" />
      <FloatingShape shape="star" size="md" color="sunshine" className="top-32 right-20" delay="0.5s" />
      <FloatingShape shape="heart" size="sm" color="sky" className="top-60 left-1/4" delay="1s" />
      <FloatingShape shape="cloud" size="lg" color="sky" className="top-40 right-1/3" delay="1.5s" />
      <FloatingShape shape="circle" size="sm" color="mint" className="bottom-40 left-20" delay="2s" />
      <FloatingShape shape="star" size="lg" color="lavender" className="bottom-60 right-10" delay="0.3s" />
      <FloatingShape shape="heart" size="md" color="coral" className="bottom-32 right-1/4" delay="0.8s" />

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <header className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Star className="w-8 h-8 text-sunshine fill-sunshine animate-wiggle" />
            <span className="text-2xl md:text-3xl font-display font-bold text-foreground">
              The Marie Elizabeth
            </span>
            <Star className="w-8 h-8 text-sunshine fill-sunshine animate-wiggle" style={{ animationDelay: "0.5s" }} />
          </div>
          <p className="text-lg md:text-xl text-primary font-display font-semibold">A State Licensed</p>

          <p className="text-lg md:text-xl text-primary font-display font-semibold">Early Learning Center</p>
        </header>

        {/* Hero Section */}
        <section className="max-w-5xl mx-auto text-center mb-16 md:mb-24">
          {/* <div className="inline-flex items-center gap-2 bg-coral-light/50 backdrop-blur-sm px-6 py-2 rounded-full mb-8 animate-bounce-gentle">
            <Heart className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-body font-semibold text-foreground">
              State Licensed Daycare Center
            </span>
            <Heart className="w-4 h-4 text-primary fill-primary" />
          </div> */}

          <div className="inline-flex items-center gap-2 bg-coral-light/50 backdrop-blur-sm px-6 py-2 rounded-full mb-8 animate-bounce-gentle">
            <PhoneCall className="w-4 h-4 text-primary fill-primary" />
            <a href="tel:+17179680526" className="text-sm font-body font-semibold text-foreground">
              CALL US: 717-968-0526
            </a>
            {/* <Heart className="w-4 h-4 text-primary fill-primary" /> */}
          </div>

          <div className="inline-flex items-center gap-2 bg-coral-light/50 backdrop-blur-sm px-6 py-2 rounded-full mb-8 animate-bounce-gentle">
            <PhoneCall className="w-4 h-4 text-primary fill-primary" />
            <a href="tel:+17179680472" className="text-sm font-body font-semibold text-foreground">
              CALL US: 717-968-0472
            </a>
            {/* <Heart className="w-4 h-4 text-primary fill-primary" /> */}
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-6 leading-tight">
            Where Every Child{" "}
            <span className="text-primary">Shines</span>
            <br />
            <span className="text-secondary-foreground">& Grows</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground font-body max-w-2xl mx-auto mb-10 leading-relaxed">
            Providing excellence in care for children ages 5-12 years. Before & after school programs plus full-time summer care.
          </p>

          <Button 
            onClick={handleInterestClick}
            size="lg"
            className="h-14 px-10 text-lg font-display font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Register Your Interest
          </Button>

          {/* Hero Image */}
          <div className="relative mt-12">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-10" />
            <img
              src={heroImage}
              alt="Happy children learning and playing together"
              className="w-full max-w-3xl mx-auto rounded-3xl shadow-1xl"
            />
          </div>
        </section>

        {/* Schedule Section */}
        <section className="max-w-4xl mx-auto mb-16 md:mb-24">
          <div className="bg-card/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-border/50">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-8">
              Our Schedule
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-6 bg-coral-light/30 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-coral-light flex items-center justify-center mb-4">
                  <Calendar className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">Days Open</h3>
                <p className="text-muted-foreground font-body">Monday – Friday</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-sky-light/30 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-sky-light flex items-center justify-center mb-4">
                  <Clock className="w-7 h-7 text-secondary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">Hours</h3>
                <p className="text-muted-foreground font-body">6:00 AM – 6:30 PM</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-sunshine/30 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-sunshine/50 flex items-center justify-center mb-4">
                  <Users className="w-7 h-7 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">Ages Served</h3>
                <p className="text-muted-foreground font-body">5 – 12 Years Old</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="max-w-4xl mx-auto mb-16 md:mb-24">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-10">
            Our Programs
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-border/50 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-lavender/50 flex items-center justify-center mb-6">
                <BookOpen className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">Before & After School Care</h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                Safe, engaging care before and after school hours. We provide homework help, enrichment activities, and plenty of time for play.
              </p>
            </div>
            <div className="bg-card/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-border/50 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-mint/50 flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-foreground" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">Full-Time Summer Care</h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                Keep learning and fun going all summer long! Our summer program features field trips, creative projects, and memorable experiences.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="max-w-4xl mx-auto mb-16 md:mb-24">
          <div className="bg-gradient-to-br from-coral-light/40 to-sky-light/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-border/50">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground font-body text-center leading-relaxed max-w-3xl mx-auto">
              The mission of The Marie Elizabeth Early Learning Center, a state licensed daycare center, is to provide care for children aged 5 to 12 years old. Our goal is to provide excellence in our academic program, a safe environment, and enjoyable activities every day. We believe our center will help your child develop academically, emotionally, and socially. We are equally committed to the safety and well-being of each child here at our center.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
            Ready to Join Our Family?
          </h2>
          <p className="text-muted-foreground font-body mb-8">
            Register your interest today and take the first step toward quality care for your child.
          </p>
          <Button 
            onClick={handleInterestClick}
            size="lg"
            className="h-14 px-10 text-lg font-display font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Heart className="w-5 h-5 mr-2 fill-primary-foreground" />
            Get Started
          </Button>
        </section>

        <NonDiscriminationPolicy />

        {/* Footer */}

        {/* Footer */}
        <footer className="text-center pb-8">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Star className="w-4 h-4 text-sunshine fill-sunshine" />
            <span className="font-body text-sm">
              © {year} The Marie Elizabeth Early Learning Center. All rights reserved.
            </span>
            <Star className="w-4 h-4 text-sunshine fill-sunshine" />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
