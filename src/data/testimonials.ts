/**
 * SAMPLE testimonials for demo presentation only.
 * Not attributed to real clients. Replace with consented reviews for launch.
 */
export interface SampleTestimonial {
  id: string;
  quote: string;
  persona: string;
  context: string;
  isSample: true;
}

export const sampleTestimonials: SampleTestimonial[] = [
  {
    id: "sample-1",
    quote:
      "The process felt considered from the first conversation—neighborhood insight without pressure, and a clear plan for every offer decision.",
    persona: "Sample Buyer Persona",
    context: "Bay Area → El Dorado Hills relocation scenario",
    isSample: true,
  },
  {
    id: "sample-2",
    quote:
      "Our listing presentation looked editorial, not template. Showings were thoughtfully staged and communication stayed calm even when multiple parties engaged.",
    persona: "Sample Seller Persona",
    context: "Folsom single-family listing scenario",
    isSample: true,
  },
  {
    id: "sample-3",
    quote:
      "We needed someone who understood both Sacramento micro-markets and the emotional weight of leaving the Bay. The guidance felt local and strategic.",
    persona: "Sample Family Persona",
    context: "Greater Sacramento purchase scenario",
    isSample: true,
  },
];
