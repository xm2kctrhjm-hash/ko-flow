export type Lang = 'en' | 'de';
export type Translations = Record<string, string>;

const en: Translations = {
  // Nav
  'nav.platform': 'Platform',
  'nav.howItWorks': 'How It Works',
  'nav.pricing': 'Pricing',
  'nav.about': 'About',
  'nav.bookDemo': 'Book a Demo',

  // Language names
  'lang.en': 'English',
  'lang.de': 'Deutsch',

  // Hero
  'hero.badge': '5 AI Specialists Active',
  'hero.line1': 'The Autonomous',
  'hero.line2': 'Workforce for',
  'hero.word0': 'Modern Enterprise.',
  'hero.word1': 'Revenue Teams.',
  'hero.word2': 'Global Operations.',
  'hero.word3': 'Scaling Businesses.',
  'hero.sub': 'Deploy autonomous AI Specialists that handle customer success, sales, support, and revenue operations — around the clock, at enterprise scale.',
  'hero.bookDemo': 'Book a Demo →',
  'hero.seePlatform': 'See the Platform',
  'hero.proof0': 'No integration project required',
  'hero.proof1': 'Deployed and operational within 24 hours',
  'hero.proof2': 'Zero headcount — scales with your revenue',
  'hero.terminal.label': 'AI Specialists — Live',
  'hero.terminal.active': '5 active',

  // Social Proof
  'socialProof.trusted': 'Trusted by forward-thinking enterprises',

  // Benefits
  'benefits.heading1': 'One platform.',
  'benefits.heading2': 'Zero overhead.',
  'benefits.0.title': 'Deploy in 24 hours',
  'benefits.0.desc': 'From onboarding to fully operational in one day. No IT projects, no long integrations.',
  'benefits.1.title': 'Learns your business',
  'benefits.1.desc': 'Feed brand context, playbooks, and rules. Every interaction sharpens performance.',
  'benefits.2.title': 'Scales automatically',
  'benefits.2.desc': "Add specialists as you grow. Costs scale linearly. Headcount doesn't.",

  // Specialist Preview
  'preview.eyebrow': 'The Team',
  'preview.heading': 'Meet your AI Workforce',

  // Specialist Roles
  'role.emma': 'Customer Success',
  'role.lucas': 'Outbound Sales',
  'role.maya': 'Support Operations',
  'role.daniel': 'Revenue Operations',
  'role.sophia': 'Web Intelligence',
  'role.custom': 'Build Your Own',

  // Metric Callout
  'metric.label': 'customer interactions handled this week',

  // Home CTA
  'cta.heading1': 'Ready to deploy your',
  'cta.heading2': 'autonomous workforce?',
  'cta.sub': 'Join the enterprises already running on autonomous AI. Deploy your first specialist in 24 hours.',
  'cta.bookDemo': 'Book a Demo',
  'cta.viewPlatform': 'View Platform →',

  // Footer
  'footer.tagline': 'The autonomous AI workforce platform for modern enterprise.',
  'footer.product': 'Product',
  'footer.company': 'Company',
  'footer.legal': 'Legal',
  'footer.platform': 'Platform',
  'footer.howItWorks': 'How It Works',
  'footer.pricing': 'Pricing',
  'footer.about': 'About',
  'footer.blog': 'Blog',
  'footer.careers': 'Careers',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms of Service',
  'footer.gdpr': 'GDPR',
  'footer.rights': 'All rights reserved.',
  'footer.builtFor': 'Built for the autonomous enterprise',

  // Platform Hero
  'platform.eyebrow': 'The Platform',
  'platform.h1line1': 'Your AI Workforce,',
  'platform.h1line2': 'Built to Perform.',
  'platform.sub': 'Six AI Specialists, each purpose-built for a core business function. Deploy individually or as a full team.',

  // Specialist Grid
  'platform.specialists.eyebrow': 'AI Specialists',
  'platform.specialists.heading1': 'Six specialists.',
  'platform.specialists.heading2': 'Every business function.',
  'platform.deploy': 'Deploy',

  // Specialist descriptions & capabilities
  'specialist.emma.desc': 'Handles L1/L2 support, resolves tickets instantly, and ensures zero customer wait time.',
  'specialist.emma.cap0': 'Instant ticket resolution',
  'specialist.emma.cap1': 'Smart escalation routing',
  'specialist.emma.cap2': 'Multi-channel support',
  'specialist.lucas.desc': 'Prospects, qualifies, and initiates contact 24/7. Fills your pipeline with meetings.',
  'specialist.lucas.cap0': 'ICP-based prospecting',
  'specialist.lucas.cap1': 'Automated outreach sequences',
  'specialist.lucas.cap2': 'Meeting scheduling',
  'specialist.maya.desc': 'Resolves customer questions instantly across all channels with brand-aligned precision.',
  'specialist.maya.cap0': 'Multi-channel support',
  'specialist.maya.cap1': 'Instant resolution',
  'specialist.maya.cap2': 'Brand-aligned responses',
  'specialist.daniel.desc': 'Syncs CRM data, triggers billing workflows, and ensures no revenue leaks through the cracks.',
  'specialist.daniel.cap0': 'CRM sync',
  'specialist.daniel.cap1': 'Billing automation',
  'specialist.daniel.cap2': 'Revenue leak detection',
  'specialist.sophia.desc': 'Engages website visitors in real time, qualifies intent, and converts them into pipeline.',
  'specialist.sophia.cap0': 'Visitor intent detection',
  'specialist.sophia.cap1': 'Live qualification',
  'specialist.sophia.cap2': 'Pipeline conversion',
  'specialist.custom.desc': 'Configure a custom AI Specialist by combining capabilities from multiple modules.',
  'specialist.custom.cap0': 'Modular design',
  'specialist.custom.cap1': 'Custom workflows',
  'specialist.custom.cap2': 'Any business function',

  // Learn Stack
  'learnStack.heading1': 'They learn your stack.',
  'learnStack.heading2': 'Like senior operators.',
  'learnStack.body': 'Feed your AI Specialists with brand guidelines, internal playbooks, CRM context, and edge cases. They absorb it all and apply it consistently — across every interaction, at any scale.',

  // Integrations
  'integrations.eyebrow': 'Integrations',
  'integrations.heading': 'Works with your entire stack',
  'integrations.caption': 'Native integrations with 50+ tools. No middleware required.',

  // Platform CTA
  'platformCTA.heading': 'Ready to build your AI workforce?',
  'platformCTA.sub': 'Talk to our team and get your first specialist deployed this week.',
  'platformCTA.bookDemo': 'Book a Demo →',

  // How It Works Hero
  'hiw.eyebrow': 'How It Works',
  'hiw.h1part1': 'How KO Flow ',
  'hiw.h1gradient': 'Works',
  'hiw.sub': 'From first contact to closed deal — your AI Specialists handle every step, every day.',

  // Workflow
  'hiw.workflow.eyebrow': 'The Workflow',
  'hiw.workflow.heading1': 'From visitor to ',
  'hiw.workflow.heading2': 'customer.',
  'step.0.name': 'Sophia Engages',
  'step.0.sub': 'Visitor intent detected',
  'step.1.name': 'Lucas Qualifies',
  'step.1.sub': 'Lead scored & enriched',
  'step.2.name': 'Emma Routes',
  'step.2.sub': 'Ticket created & assigned',
  'step.3.name': 'Daniel Syncs',
  'step.3.sub': 'CRM updated, workflow triggered',

  // Live Console
  'console.eyebrow': 'Live Activity',
  'console.heading1': 'Your AI Specialists,',
  'console.heading2': 'Operating Right Now',
  'console.label': 'KO Flow — Operations Console',
  'console.active': '4 active',

  // Metrics
  'metrics.eyebrow': 'Performance',
  'metrics.heading': 'Measurable Impact.',
  'metric.uptime': 'Uptime',
  'metric.overhead': 'Overhead Reduction',
  'metric.response': 'Faster Response',
  'metric.pipeline': 'Pipeline Growth',

  // Deploy Globally
  'global.eyebrow': 'Global Reach',
  'global.heading1': 'Speak every language.',
  'global.heading2': 'Serve every market.',
  'global.body': 'Your AI Specialists respond in the language of your customers — automatically, fluently, and with your brand\'s tone of voice.',
  'global.indicator': 'Active in 47 countries right now',

  // Demo Section
  'demo.heading1': 'Experience the ',
  'demo.heading2': 'Platform.',
  'demo.card0.title': 'Talk to Emma',
  'demo.card0.desc': 'Experience our Customer Success Specialist handling a live interaction',
  'demo.card0.cta': 'Start Voice Demo →',
  'demo.card1.title': 'Chat with Maya',
  'demo.card1.desc': 'See how our Support Specialist resolves tickets in real time',
  'demo.card1.cta': 'Start Chat Demo →',
  'demo.card2.title': 'Book a Demo',
  'demo.card2.desc': 'Talk with our team about deploying AI Specialists for your org',
  'demo.card2.cta': 'Schedule Now →',

  // Pricing Hero
  'pricing.eyebrow': 'Pricing',
  'pricing.h1line1': 'Deploy Your ',
  'pricing.h1line2': 'Team',
  'pricing.sub': 'Each AI Specialist is priced individually. Scale as you grow — add more as your business expands.',
  'pricing.popular': 'Most Popular',
  'pricing.period': '/mo',
  'pricing.deploy': 'Deploy',

  // Pricing plan features
  'plan.emma.role': 'Customer Success',
  'plan.emma.f0': 'L1/L2 support automation',
  'plan.emma.f1': 'Instant ticket resolution',
  'plan.emma.f2': 'Smart escalation routing',
  'plan.emma.f3': 'Multi-channel support',
  'plan.emma.f4': 'CSAT reporting',
  'plan.lucas.role': 'Outbound Sales',
  'plan.lucas.f0': 'ICP-based prospecting',
  'plan.lucas.f1': 'Automated outreach sequences',
  'plan.lucas.f2': 'Meeting scheduling',
  'plan.lucas.f3': 'Lead scoring & enrichment',
  'plan.lucas.f4': 'Pipeline reporting',
  'plan.maya.role': 'Support Operations',
  'plan.maya.f0': 'Multi-channel support',
  'plan.maya.f1': 'Instant resolution engine',
  'plan.maya.f2': 'Brand-aligned responses',
  'plan.maya.f3': 'Knowledge base learning',
  'plan.maya.f4': 'Support analytics',

  // Comparison Table
  'table.feature': 'Feature',
  'table.feat.multichannel': 'Multi-channel support',
  'table.feat.outreach': 'Automated outreach',
  'table.feat.scheduling': 'Meeting scheduling',
  'table.feat.tickets': 'Ticket resolution',
  'table.feat.leads': 'Lead qualification',
  'table.feat.crm': 'CRM integration',
  'table.feat.brand': 'Brand voice alignment',
  'table.feat.csat': 'CSAT reporting',
  'table.feat.pipeline': 'Pipeline reporting',
  'table.feat.escalation': 'Smart escalation',
  'table.feat.kb': 'Knowledge base sync',
  'table.feat.multilang': 'Multi-language',

  // Testimonials
  'testimonials.heading': 'Results that speak for themselves.',
  'testimonial.0.badge': '90% Ticket Automation',
  'testimonial.0.quote': 'Emma handles 90% of our inbound tickets before a human even sees them. Our support team is now purely focused on strategic work.',
  'testimonial.0.name': 'Sarah Chen',
  'testimonial.0.title': 'VP of Customer Success, NovaTech',
  'testimonial.1.badge': '4x Pipeline Growth',
  'testimonial.1.quote': 'Lucas reached out to 3,000 accounts in the first month. Our pipeline grew 4x without adding a single SDR.',
  'testimonial.1.name': 'Marcus Weber',
  'testimonial.1.title': 'Head of Sales, ScaleUp.io',
  'testimonial.2.badge': '40% Cost Reduction',
  'testimonial.2.quote': 'We replaced an entire support tier with Maya and Sophia. Response time went from hours to seconds. CSAT went up, costs went down.',
  'testimonial.2.name': 'Aisha Okonkwo',
  'testimonial.2.title': 'COO, Fortis Group',

  // ROI Calculator
  'roi.heading': 'ROI Calculator',
  'roi.sub': 'See your estimated annual savings with KO Flow',
  'roi.teamSize': 'Team size',
  'roi.avgSalary': 'Average annual salary',
  'roi.savings': 'Estimated annual savings',
  'roi.disclaimer': 'Based on 35% operational cost reduction',

  // FAQ
  'faq.heading': 'Frequently Asked Questions',
  'faq.0.q': 'How long does deployment take?',
  'faq.0.a': 'Most customers are fully operational within 24 hours. Our onboarding team guides you through connecting your tools, uploading brand context, and configuring your first specialist — all in a single session.',
  'faq.1.q': 'Do the AI Specialists replace human employees?',
  'faq.1.a': 'KO Flow handles repetitive, high-volume tasks so your human team can focus on strategic, high-judgment work. Most customers see their teams shift to higher-value roles rather than reducing headcount.',
  'faq.2.q': 'How does the learning system work?',
  'faq.2.a': 'Each specialist ingests your brand docs, playbooks, CRM data, and past interaction history. They continuously improve from every interaction — flagging uncertainty, learning from escalations, and updating their understanding over time.',
  'faq.3.q': 'What happens if an AI Specialist makes a mistake?',
  'faq.3.a': 'Specialists are configured with confidence thresholds. Below a certain threshold, they escalate to a human with full context attached. Every escalation trains the system — mistakes get rarer over time, not more frequent.',
  'faq.4.q': 'Is there a minimum contract length?',
  'faq.4.a': 'No minimum contract. KO Flow operates on a monthly subscription. You can add, pause, or cancel specialists at any time. Enterprise customers can request annual pricing with volume discounts.',

  // Enterprise CTA
  'enterprise.heading': 'Need a custom deployment?',
  'enterprise.sub': 'Enterprise teams get custom specialist configurations, dedicated support, and volume pricing.',
  'enterprise.cta': 'Talk to us →',

  // About Mission
  'mission.line1': 'We believe autonomous AI',
  'mission.line2': 'will replace ',
  'mission.gradient': 'entire departments.',
  'mission.sub': 'Starting now. Starting with yours.',
  'mission.body1': "KO Flow was founded on a single thesis: the next wave of enterprise growth won't be driven by hiring more people — it will be driven by deploying more intelligence. AI Specialists that think, act, and improve like your best operators, but without the limitations of a human workforce.",
  'mission.body2': "We built KO Flow for the enterprises bold enough to transform before their competitors force them to. Every specialist we deploy is a step toward a world where your team focuses exclusively on work that truly requires human judgment.",

  // About Values
  'values.eyebrow': 'Built for Enterprise',
  'values.heading': 'What we stand for',
  'values.0.title': 'Enterprise-grade security',
  'values.0.desc': 'SOC 2 Type II certified. GDPR compliant. Data residency options for EU, US, and APAC. Your data never leaves your chosen region.',
  'values.1.title': 'Speed over process',
  'values.1.desc': 'We deploy in days, not months. No IT project. No 6-month integration. A single onboarding session and your specialists are live.',
  'values.2.title': 'Outcomes not outputs',
  'values.2.desc': "We don't measure how many tickets were sent. We measure tickets resolved, revenue recovered, pipeline created. Business results — full stop.",

  // About Team
  'team.heading': 'The team behind KO Flow.',

  // About Contact
  'contact.heading': "Let's talk.",
  'contact.sub': "Whether you're ready to deploy or just exploring, we'd love to hear what you're building.",
  'contact.name': 'Name',
  'contact.emailLabel': 'Email',
  'contact.company': 'Company',
  'contact.message': 'Message',
  'contact.namePlaceholder': 'Your name',
  'contact.emailPlaceholder': 'you@company.com',
  'contact.companyPlaceholder': 'Company name',
  'contact.messagePlaceholder': 'Tell us about your use case...',
  'contact.send': 'Send Message →',
  'contact.sent': 'Message sent!',
  'contact.sentSub': "We'll be in touch within one business day.",
};

const de: Translations = {
  // Nav
  'nav.platform': 'Plattform',
  'nav.howItWorks': 'Funktionsweise',
  'nav.pricing': 'Preise',
  'nav.about': 'Über uns',
  'nav.bookDemo': 'Demo buchen',

  // Language names
  'lang.en': 'English',
  'lang.de': 'Deutsch',

  // Hero
  'hero.badge': '5 KI-Spezialisten aktiv',
  'hero.line1': 'Die autonome',
  'hero.line2': 'Belegschaft für',
  'hero.word0': 'Moderne Unternehmen.',
  'hero.word1': 'Umsatzteams.',
  'hero.word2': 'Globale Operationen.',
  'hero.word3': 'Wachsende Unternehmen.',
  'hero.sub': 'Setzen Sie autonome KI-Spezialisten ein, die Kundenerfolg, Vertrieb, Support und Revenue Operations rund um die Uhr abdecken.',
  'hero.bookDemo': 'Demo buchen →',
  'hero.seePlatform': 'Plattform ansehen',
  'hero.proof0': 'Kein Integrationsprojekt erforderlich',
  'hero.proof1': 'In 24 Stunden einsatzbereit',
  'hero.proof2': 'Keine Mitarbeiter — skaliert mit Ihrem Umsatz',
  'hero.terminal.label': 'KI-Spezialisten — Live',
  'hero.terminal.active': '5 aktiv',

  // Social Proof
  'socialProof.trusted': 'Von zukunftsorientierten Unternehmen vertraut',

  // Benefits
  'benefits.heading1': 'Eine Plattform.',
  'benefits.heading2': 'Kein Overhead.',
  'benefits.0.title': 'Deployment in 24 Stunden',
  'benefits.0.desc': 'Von der Einrichtung bis zum Vollbetrieb an einem Tag. Keine IT-Projekte, keine langen Integrationen.',
  'benefits.1.title': 'Lernt Ihr Unternehmen',
  'benefits.1.desc': 'Geben Sie Markenkontext, Playbooks und Regeln ein. Jede Interaktion schärft die Leistung.',
  'benefits.2.title': 'Skaliert automatisch',
  'benefits.2.desc': 'Fügen Sie Spezialisten hinzu, während Sie wachsen. Kosten skalieren linear. Mitarbeiterzahl nicht.',

  // Specialist Preview
  'preview.eyebrow': 'Das Team',
  'preview.heading': 'Lernen Sie Ihre KI-Belegschaft kennen',

  // Specialist Roles
  'role.emma': 'Kundenerfolg',
  'role.lucas': 'Outbound-Vertrieb',
  'role.maya': 'Support-Betrieb',
  'role.daniel': 'Revenue Operations',
  'role.sophia': 'Web Intelligence',
  'role.custom': 'Eigener Spezialist',

  // Metric Callout
  'metric.label': 'Kundeninteraktionen diese Woche verarbeitet',

  // Home CTA
  'cta.heading1': 'Bereit, Ihre',
  'cta.heading2': 'autonome Belegschaft einzusetzen?',
  'cta.sub': 'Schließen Sie sich den Unternehmen an, die bereits auf autonome KI setzen. Deployen Sie Ihren ersten Spezialisten in 24 Stunden.',
  'cta.bookDemo': 'Demo buchen',
  'cta.viewPlatform': 'Plattform ansehen →',

  // Footer
  'footer.tagline': 'Die autonome KI-Belegschaftsplattform für moderne Unternehmen.',
  'footer.product': 'Produkt',
  'footer.company': 'Unternehmen',
  'footer.legal': 'Rechtliches',
  'footer.platform': 'Plattform',
  'footer.howItWorks': 'Funktionsweise',
  'footer.pricing': 'Preise',
  'footer.about': 'Über uns',
  'footer.blog': 'Blog',
  'footer.careers': 'Karriere',
  'footer.privacy': 'Datenschutzrichtlinie',
  'footer.terms': 'Nutzungsbedingungen',
  'footer.gdpr': 'DSGVO',
  'footer.rights': 'Alle Rechte vorbehalten.',
  'footer.builtFor': 'Für das autonome Unternehmen entwickelt',

  // Platform Hero
  'platform.eyebrow': 'Die Plattform',
  'platform.h1line1': 'Ihre KI-Belegschaft,',
  'platform.h1line2': 'Gebaut, um zu liefern.',
  'platform.sub': 'Sechs KI-Spezialisten, jeder für eine Kernfunktion entwickelt. Einzeln oder als Team einsetzen.',

  // Specialist Grid
  'platform.specialists.eyebrow': 'KI-Spezialisten',
  'platform.specialists.heading1': 'Sechs Spezialisten.',
  'platform.specialists.heading2': 'Jede Geschäftsfunktion.',
  'platform.deploy': 'Einsetzen',

  // Specialist descriptions & capabilities
  'specialist.emma.desc': 'Bearbeitet L1/L2-Support, löst Tickets sofort und sorgt für null Wartezeit bei Kunden.',
  'specialist.emma.cap0': 'Sofortige Ticket-Lösung',
  'specialist.emma.cap1': 'Intelligentes Eskalationsrouting',
  'specialist.emma.cap2': 'Multi-Kanal-Support',
  'specialist.lucas.desc': 'Akquiriert, qualifiziert und kontaktiert potenzielle Kunden rund um die Uhr. Füllt Ihre Pipeline mit Meetings.',
  'specialist.lucas.cap0': 'ICP-basierte Akquise',
  'specialist.lucas.cap1': 'Automatisierte Kontaktsequenzen',
  'specialist.lucas.cap2': 'Terminplanung',
  'specialist.maya.desc': 'Löst Kundenfragen sofort über alle Kanäle mit markenkonformer Präzision.',
  'specialist.maya.cap0': 'Multi-Kanal-Support',
  'specialist.maya.cap1': 'Sofortige Lösung',
  'specialist.maya.cap2': 'Markenkonforme Antworten',
  'specialist.daniel.desc': 'Synchronisiert CRM-Daten, löst Abrechnungs-Workflows aus und stellt sicher, dass keine Umsatzlücken entstehen.',
  'specialist.daniel.cap0': 'CRM-Synchronisierung',
  'specialist.daniel.cap1': 'Abrechnungsautomatisierung',
  'specialist.daniel.cap2': 'Umsatzleck-Erkennung',
  'specialist.sophia.desc': 'Bindet Website-Besucher in Echtzeit ein, qualifiziert Absichten und konvertiert sie in Pipeline.',
  'specialist.sophia.cap0': 'Besucherabsicht-Erkennung',
  'specialist.sophia.cap1': 'Live-Qualifizierung',
  'specialist.sophia.cap2': 'Pipeline-Konvertierung',
  'specialist.custom.desc': 'Konfigurieren Sie einen individuellen KI-Spezialisten durch Kombination von Fähigkeiten aus mehreren Modulen.',
  'specialist.custom.cap0': 'Modulares Design',
  'specialist.custom.cap1': 'Individuelle Workflows',
  'specialist.custom.cap2': 'Jede Geschäftsfunktion',

  // Learn Stack
  'learnStack.heading1': 'Sie lernen Ihren Tech-Stack.',
  'learnStack.heading2': 'Wie erfahrene Experten.',
  'learnStack.body': 'Geben Sie Ihren KI-Spezialisten Markenrichtlinien, interne Playbooks, CRM-Kontext und Sonderfälle. Sie verarbeiten alles und wenden es konsistent an — bei jeder Interaktion, in jedem Maßstab.',

  // Integrations
  'integrations.eyebrow': 'Integrationen',
  'integrations.heading': 'Verbindet sich mit Ihrem gesamten Stack',
  'integrations.caption': 'Native Integrationen mit 50+ Tools. Kein Middleware erforderlich.',

  // Platform CTA
  'platformCTA.heading': 'Bereit, Ihre KI-Belegschaft aufzubauen?',
  'platformCTA.sub': 'Sprechen Sie mit unserem Team und deployen Sie Ihren ersten Spezialisten diese Woche.',
  'platformCTA.bookDemo': 'Demo buchen →',

  // How It Works Hero
  'hiw.eyebrow': 'Funktionsweise',
  'hiw.h1part1': 'Wie KO Flow ',
  'hiw.h1gradient': 'funktioniert',
  'hiw.sub': 'Vom ersten Kontakt bis zum Abschluss — Ihre KI-Spezialisten übernehmen jeden Schritt, jeden Tag.',

  // Workflow
  'hiw.workflow.eyebrow': 'Der Workflow',
  'hiw.workflow.heading1': 'Vom Besucher zum ',
  'hiw.workflow.heading2': 'Kunden.',
  'step.0.name': 'Sophia engagiert',
  'step.0.sub': 'Besucherabsicht erkannt',
  'step.1.name': 'Lucas qualifiziert',
  'step.1.sub': 'Lead bewertet & angereichert',
  'step.2.name': 'Emma leitet weiter',
  'step.2.sub': 'Ticket erstellt & zugewiesen',
  'step.3.name': 'Daniel synchronisiert',
  'step.3.sub': 'CRM aktualisiert, Workflow ausgelöst',

  // Live Console
  'console.eyebrow': 'Liveaktivität',
  'console.heading1': 'Ihre KI-Spezialisten,',
  'console.heading2': 'gerade aktiv',
  'console.label': 'KO Flow — Betriebskonsole',
  'console.active': '4 aktiv',

  // Metrics
  'metrics.eyebrow': 'Leistung',
  'metrics.heading': 'Messbarer Einfluss.',
  'metric.uptime': 'Verfügbarkeit',
  'metric.overhead': 'Kostenreduzierung',
  'metric.response': 'Schnellere Reaktion',
  'metric.pipeline': 'Pipeline-Wachstum',

  // Deploy Globally
  'global.eyebrow': 'Globale Reichweite',
  'global.heading1': 'Jede Sprache sprechen.',
  'global.heading2': 'Jeden Markt bedienen.',
  'global.body': 'Ihre KI-Spezialisten antworten in der Sprache Ihrer Kunden — automatisch, fließend und im Ton Ihrer Marke.',
  'global.indicator': 'Gerade in 47 Ländern aktiv',

  // Demo Section
  'demo.heading1': 'Erleben Sie die ',
  'demo.heading2': 'Plattform.',
  'demo.card0.title': 'Mit Emma sprechen',
  'demo.card0.desc': 'Erleben Sie unseren Kundenerfolg-Spezialisten bei einer Live-Interaktion',
  'demo.card0.cta': 'Sprachdemo starten →',
  'demo.card1.title': 'Mit Maya chatten',
  'demo.card1.desc': 'Sehen Sie, wie unser Support-Spezialist Tickets in Echtzeit löst',
  'demo.card1.cta': 'Chat-Demo starten →',
  'demo.card2.title': 'Demo buchen',
  'demo.card2.desc': 'Sprechen Sie mit unserem Team über den Einsatz von KI-Spezialisten',
  'demo.card2.cta': 'Jetzt planen →',

  // Pricing Hero
  'pricing.eyebrow': 'Preise',
  'pricing.h1line1': 'Setzen Sie Ihr ',
  'pricing.h1line2': 'Team ein',
  'pricing.sub': 'Jeder KI-Spezialist wird individuell berechnet. Wachsen Sie im eigenen Tempo.',
  'pricing.popular': 'Beliebteste Option',
  'pricing.period': '/Mo.',
  'pricing.deploy': 'Einsetzen',

  // Pricing plan features
  'plan.emma.role': 'Kundenerfolg',
  'plan.emma.f0': 'L1/L2-Support-Automatisierung',
  'plan.emma.f1': 'Sofortige Ticket-Lösung',
  'plan.emma.f2': 'Intelligentes Eskalationsrouting',
  'plan.emma.f3': 'Multi-Kanal-Support',
  'plan.emma.f4': 'CSAT-Berichte',
  'plan.lucas.role': 'Outbound-Vertrieb',
  'plan.lucas.f0': 'ICP-basierte Akquise',
  'plan.lucas.f1': 'Automatisierte Kontaktsequenzen',
  'plan.lucas.f2': 'Terminplanung',
  'plan.lucas.f3': 'Lead-Bewertung & -Anreicherung',
  'plan.lucas.f4': 'Pipeline-Berichte',
  'plan.maya.role': 'Support-Betrieb',
  'plan.maya.f0': 'Multi-Kanal-Support',
  'plan.maya.f1': 'Sofortige Lösungsmaschine',
  'plan.maya.f2': 'Markenkonforme Antworten',
  'plan.maya.f3': 'Wissensdatenbank-Lernen',
  'plan.maya.f4': 'Support-Analysen',

  // Comparison Table
  'table.feature': 'Funktion',
  'table.feat.multichannel': 'Multi-Kanal-Support',
  'table.feat.outreach': 'Automatisierte Kontaktaufnahme',
  'table.feat.scheduling': 'Terminplanung',
  'table.feat.tickets': 'Ticket-Lösung',
  'table.feat.leads': 'Lead-Qualifizierung',
  'table.feat.crm': 'CRM-Integration',
  'table.feat.brand': 'Markensprache-Abstimmung',
  'table.feat.csat': 'CSAT-Berichte',
  'table.feat.pipeline': 'Pipeline-Berichte',
  'table.feat.escalation': 'Intelligente Eskalation',
  'table.feat.kb': 'Wissensdatenbank-Sync',
  'table.feat.multilang': 'Mehrsprachig',

  // Testimonials
  'testimonials.heading': 'Ergebnisse, die für sich sprechen.',
  'testimonial.0.badge': '90 % Ticket-Automatisierung',
  'testimonial.0.quote': 'Emma bearbeitet 90 % unserer eingehenden Tickets, bevor ein Mensch sie sieht. Unser Support-Team konzentriert sich jetzt auf strategische Arbeit.',
  'testimonial.0.name': 'Sarah Chen',
  'testimonial.0.title': 'VP of Customer Success, NovaTech',
  'testimonial.1.badge': '4x Pipeline-Wachstum',
  'testimonial.1.quote': 'Lucas hat im ersten Monat 3.000 Accounts kontaktiert. Unsere Pipeline wuchs um das Vierfache, ohne einen einzigen SDR einzustellen.',
  'testimonial.1.name': 'Marcus Weber',
  'testimonial.1.title': 'Head of Sales, ScaleUp.io',
  'testimonial.2.badge': '40 % Kostenreduzierung',
  'testimonial.2.quote': 'Wir haben eine gesamte Support-Stufe mit Maya und Sophia ersetzt. Die Reaktionszeit sank von Stunden auf Sekunden. CSAT stieg, Kosten sanken.',
  'testimonial.2.name': 'Aisha Okonkwo',
  'testimonial.2.title': 'COO, Fortis Group',

  // ROI Calculator
  'roi.heading': 'ROI-Rechner',
  'roi.sub': 'Sehen Sie Ihre geschätzten jährlichen Einsparungen mit KO Flow',
  'roi.teamSize': 'Teamgröße',
  'roi.avgSalary': 'Durchschnittliches Jahresgehalt',
  'roi.savings': 'Geschätzte jährliche Einsparungen',
  'roi.disclaimer': 'Basierend auf 35 % operativer Kostenreduzierung',

  // FAQ
  'faq.heading': 'Häufig gestellte Fragen',
  'faq.0.q': 'Wie lange dauert das Deployment?',
  'faq.0.a': 'Die meisten Kunden sind innerhalb von 24 Stunden voll betriebsbereit. Unser Onboarding-Team begleitet Sie beim Verbinden Ihrer Tools, dem Hochladen von Markenkontext und der Konfiguration Ihres ersten Spezialisten – alles in einer einzigen Sitzung.',
  'faq.1.q': 'Ersetzen die KI-Spezialisten menschliche Mitarbeiter?',
  'faq.1.a': 'KO Flow übernimmt repetitive, volumenreiche Aufgaben, damit sich Ihr Team auf strategische, urteilserfordernde Arbeit konzentrieren kann. Die meisten Kunden sehen ihre Teams in höherwertige Rollen wechseln, anstatt Mitarbeiter abzubauen.',
  'faq.2.q': 'Wie funktioniert das Lernsystem?',
  'faq.2.a': 'Jeder Spezialist verarbeitet Ihre Markendokumente, Playbooks, CRM-Daten und vergangene Interaktionen. Er verbessert sich kontinuierlich aus jeder Interaktion – kennzeichnet Unsicherheit, lernt aus Eskalationen und aktualisiert sein Verständnis.',
  'faq.3.q': 'Was passiert, wenn ein KI-Spezialist einen Fehler macht?',
  'faq.3.a': 'Spezialisten werden mit Konfidenzschwellen konfiguriert. Unterhalb eines bestimmten Schwellenwerts eskalieren sie an einen Menschen mit vollem Kontext. Jede Eskalation trainiert das System – Fehler werden seltener, nicht häufiger.',
  'faq.4.q': 'Gibt es eine Mindestvertragslaufzeit?',
  'faq.4.a': 'Kein Mindestvertrag. KO Flow läuft auf monatlicher Abonnementbasis. Sie können Spezialisten jederzeit hinzufügen, pausieren oder kündigen. Enterprise-Kunden können Jahrespreise mit Mengenrabatten anfragen.',

  // Enterprise CTA
  'enterprise.heading': 'Individuelles Deployment gesucht?',
  'enterprise.sub': 'Enterprise-Teams erhalten individuelle Spezialistenkonfigurationen, dedizierten Support und Mengenpreise.',
  'enterprise.cta': 'Kontakt aufnehmen →',

  // About Mission
  'mission.line1': 'Wir glauben, autonome KI',
  'mission.line2': 'wird ',
  'mission.gradient': 'ganze Abteilungen ersetzen.',
  'mission.sub': 'Jetzt. Beginnend mit Ihrem Unternehmen.',
  'mission.body1': 'KO Flow wurde mit einer einzigen These gegründet: Die nächste Welle des Unternehmenswachstums wird nicht durch mehr Einstellungen, sondern durch den Einsatz von mehr Intelligenz angetrieben. KI-Spezialisten, die wie Ihre besten Mitarbeiter denken, handeln und sich verbessern – ohne die Einschränkungen einer menschlichen Belegschaft.',
  'mission.body2': 'Wir haben KO Flow für die Unternehmen aufgebaut, die mutig genug sind, sich zu transformieren, bevor ihre Mitbewerber sie dazu zwingen. Jeder Spezialist, den wir deployen, ist ein Schritt in Richtung einer Welt, in der sich Ihr Team ausschließlich auf Arbeit konzentriert, die wirklich menschliches Urteilsvermögen erfordert.',

  // About Values
  'values.eyebrow': 'Für Unternehmen entwickelt',
  'values.heading': 'Wofür wir stehen',
  'values.0.title': 'Enterprise-Sicherheit',
  'values.0.desc': 'SOC 2 Typ II zertifiziert. DSGVO-konform. Datenspeicheroptionen für EU, US und APAC. Ihre Daten verlassen Ihre gewählte Region nie.',
  'values.1.title': 'Geschwindigkeit über Prozesse',
  'values.1.desc': 'Wir deployen in Tagen, nicht Monaten. Kein IT-Projekt. Keine 6-monatige Integration. Eine einzige Onboarding-Sitzung und Ihre Spezialisten sind live.',
  'values.2.title': 'Ergebnisse, keine Outputs',
  'values.2.desc': 'Wir messen nicht, wie viele Tickets gesendet wurden. Wir messen gelöste Tickets, zurückgewonnenen Umsatz, erstellte Pipeline. Geschäftsergebnisse – Punkt.',

  // About Team
  'team.heading': 'Das Team hinter KO Flow.',

  // About Contact
  'contact.heading': 'Kontakt aufnehmen.',
  'contact.sub': 'Ob Sie bereit zum Deployment sind oder erst erkunden – wir hören Ihnen gerne zu.',
  'contact.name': 'Name',
  'contact.emailLabel': 'E-Mail',
  'contact.company': 'Unternehmen',
  'contact.message': 'Nachricht',
  'contact.namePlaceholder': 'Ihr Name',
  'contact.emailPlaceholder': 'sie@unternehmen.de',
  'contact.companyPlaceholder': 'Unternehmensname',
  'contact.messagePlaceholder': 'Beschreiben Sie Ihren Anwendungsfall...',
  'contact.send': 'Nachricht senden →',
  'contact.sent': 'Nachricht gesendet!',
  'contact.sentSub': 'Wir melden uns innerhalb eines Werktages.',
};

export const TRANSLATIONS: Record<Lang, Translations> = { en, de };
