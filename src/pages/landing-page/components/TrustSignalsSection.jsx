import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignalsSection = () => {
  const certifications = [
    {
      icon: 'Shield',
      title: 'ISO 27001 Certified',
      description: 'Information security management',
      color: 'var(--color-primary)'
    },
    {
      icon: 'Lock',
      title: 'SOC 2 Type II',
      description: 'Security & availability controls',
      color: 'var(--color-success)'
    },
    {
      icon: 'CheckCircle2',
      title: 'GDPR Compliant',
      description: 'Data protection & privacy',
      color: 'var(--color-accent)'
    },
    {
      icon: 'Award',
      title: 'Enterprise Ready',
      description: '99.9% uptime SLA',
      color: 'var(--color-warning)'
    }
  ];

  const stats = [
    {
      value: '10M+',
      label: 'Scans Processed',
      icon: 'Activity'
    },
    {
      value: '99.2%',
      label: 'Detection Accuracy',
      icon: 'Target'
    },
    {
      value: '500+',
      label: 'Enterprise Clients',
      icon: 'Building2'
    },
    {
      value: '24/7',
      label: 'Security Monitoring',
      icon: 'Eye'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-6">
            <Icon name="ShieldCheck" size={18} color="var(--color-success)" />
            <span className="text-sm font-medium text-success">Trusted & Certified</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Enterprise-Grade Security Standards
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Built with industry-leading security practices and compliance certifications to protect your data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications?.map((cert, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={cert?.icon} size={28} color={cert?.color} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {cert?.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {cert?.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats?.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <Icon name={stat?.icon} size={24} color="var(--color-primary)" />
                </div>
                <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2 font-data">
                  {stat?.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat?.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2">
            <Icon name="Lock" size={20} color="var(--color-success)" />
            <span className="text-sm text-muted-foreground">256-bit SSL Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Database" size={20} color="var(--color-success)" />
            <span className="text-sm text-muted-foreground">Encrypted Data Storage</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Shield" size={20} color="var(--color-success)" />
            <span className="text-sm text-muted-foreground">Regular Security Audits</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="UserCheck" size={20} color="var(--color-success)" />
            <span className="text-sm text-muted-foreground">Privacy First Approach</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignalsSection;