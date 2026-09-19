import React from "react";
import { MessageSquareQuote, Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import SectionHeading from "./section-heading";

// Placeholder success stories - swap for real user quotes when available.
const testimonials = [
  {
    name: "Tanvir Ahmed",
    role: "Frontend Developer, Dhaka",
    quote:
      "The AI career guide told me exactly which skills to sharpen. Two months later I landed a React role through HireBangla with a 40% salary jump.",
    initials: "TA",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  },
  {
    name: "Nusrat Jahan",
    role: "HR Manager, Chittagong",
    quote:
      "Posting a job took five minutes and the applications started coming in the same day. Reviewing resumes and updating statuses from one dashboard saves my team hours every week.",
    initials: "NJ",
    color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  },
  {
    name: "Rafiul Islam",
    role: "Data Analyst, Sylhet",
    quote:
      "My resume kept getting rejected until the ATS analyser pointed out the formatting issues. I fixed them in an evening and got three interview calls the following week.",
    initials: "RI",
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  },
];

const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <SectionHeading
        icon={MessageSquareQuote}
        badge="Success Stories"
        title="Loved by Job Seekers and Recruiters"
        description="Real people, real results. Here is what our community says about finding work and talent on HireBangla."
        className="mb-14"
      />

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="relative p-7 rounded-2xl border bg-card shadow-sm flex flex-col"
          >
            <Quote
              size={40}
              className="absolute top-5 right-5 text-blue-600 opacity-10"
            />
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={16}
                  className="text-amber-400 fill-amber-400"
                />
              ))}
            </div>
            <blockquote className="text-sm leading-relaxed opacity-90 mb-6 flex-1">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="flex items-center gap-3 pt-5 border-t">
              <Avatar className="h-11 w-11">
                <AvatarFallback className={`font-semibold ${testimonial.color}`}>
                  {testimonial.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm">{testimonial.name}</p>
                <p className="text-xs opacity-70">{testimonial.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
