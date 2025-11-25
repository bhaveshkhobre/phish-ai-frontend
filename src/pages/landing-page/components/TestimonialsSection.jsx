import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Chief Security Officer",
    company: "TechCorp Industries",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1b43e8b7f-1763295504724.png",
    avatarAlt: "Professional headshot of woman with shoulder-length brown hair wearing navy blazer against white background",
    rating: 5,
    content: "Phish-AI has transformed our security operations. The accuracy of phishing detection is remarkable, and the deepfake analysis capabilities have prevented several potential security breaches. The platform's intuitive interface makes it easy for our entire team to use effectively.",
    stats: "Prevented 127 threats in 3 months"
  },
  {
    name: "Michael Chen",
    role: "IT Director",
    company: "Global Finance Group",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_18177d561-1763301900808.png",
    avatarAlt: "Professional headshot of Asian man with short black hair wearing gray suit and blue tie against neutral background",
    rating: 5,
    content: "The real-time analysis and detailed explanations have been game-changing for our organization. We've significantly reduced our response time to potential threats, and the confidence scores help us prioritize our security efforts effectively.",
    stats: "99.8% threat detection rate"
  },
  {
    name: "Emily Rodriguez",
    role: "Cybersecurity Analyst",
    company: "Healthcare Systems Inc",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1bce40d3e-1763293517671.png",
    avatarAlt: "Professional headshot of Hispanic woman with long dark hair wearing white blouse against light blue background",
    rating: 5,
    content: "As someone who deals with sensitive patient data daily, having a reliable tool to verify communications is crucial. Phish-AI's comprehensive scanning has become an essential part of our security workflow. The batch processing feature saves us hours every week.",
    stats: "Scanned 50K+ emails monthly"
  }];


  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Icon name="Users" size={18} color="var(--color-primary)" />
            <span className="text-sm font-medium text-primary">Customer Success Stories</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by Security Professionals
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See how organizations worldwide are using Phish-AI to protect against digital threats and enhance their security posture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial, index) =>
          <div
            key={index}
            className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300">

              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial?.rating)]?.map((_, i) =>
              <Icon key={i} name="Star" size={18} color="var(--color-warning)" className="fill-current" />
              )}
              </div>

              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial?.content}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.avatarAlt}
                  className="w-full h-full object-cover" />

                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-foreground">
                    {testimonial?.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial?.role}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial?.company}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 px-4 py-2 bg-success/10 rounded-lg">
                <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                <span className="text-sm font-medium text-success">{testimonial?.stats}</span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Join 500+ Organizations Protecting Their Digital Assets
            </h3>
            <p className="text-muted-foreground mb-8">
              Start detecting threats with industry-leading accuracy today. No credit card required for trial.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg">
                <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
                <span className="text-sm font-medium text-foreground">14-day free trial</span>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg">
                <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
                <span className="text-sm font-medium text-foreground">No credit card needed</span>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-lg">
                <Icon name="CheckCircle2" size={20} color="var(--color-success)" />
                <span className="text-sm font-medium text-foreground">Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;