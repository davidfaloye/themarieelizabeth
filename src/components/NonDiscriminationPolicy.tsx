const NonDiscriminationPolicy = () => (
  <section
    aria-labelledby="non-discrimination-heading"
    className="max-w-4xl mx-auto mb-16 md:mb-24"
  >
    <div className="bg-card/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-lg border border-border/50">
      <h2
        id="non-discrimination-heading"
        className="text-2xl md:text-3xl font-display font-bold text-foreground text-center mb-6"
      >
        Non-Discrimination Policy Statement
      </h2>
      <div className="max-w-2xl mx-auto">
        <h3 className="text-lg font-display font-semibold text-foreground mb-3">
          Non-Discrimination Clause
        </h3>
        <p className="text-muted-foreground font-body leading-relaxed">
          The Marie Elizabeth Early Learning Center does not discriminate against employees,
          children/clients, or parents/guardians on the basis of race, color, religion, national
          origin, ancestry, sex, gender identity, sexual orientation, age, disability, genetic
          information, veteran/military status, or any other characteristic protected by applicable
          federal, state, or local law. Marie Elizabeth Early Learning Center will provide equitable
          treatment and equal access to services and employment in compliance with all applicable
          anti-discrimination laws.
        </p>
      </div>
    </div>
  </section>
);

export default NonDiscriminationPolicy;