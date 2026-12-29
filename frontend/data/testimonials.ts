// Real client testimonials shown on the home page.
// Add only genuine quotes, with the client's permission. The section stays
// hidden until at least one entry is here.
//
// Example:
//   { name: "Chanda M.", role: "UNZA student", quote: "I had the cash the same day and got my laptop back as soon as I paid." },
export type Testimonial = { name: string; role?: string; quote: string };

export const testimonials: Testimonial[] = [];
