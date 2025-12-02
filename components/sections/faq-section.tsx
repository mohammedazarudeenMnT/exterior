import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FaqSection() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#f9f9f9_1px,transparent_1px),linear-gradient(to_bottom,#f9f9f9_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>
      <div className="mx-auto w-full max-w-3xl space-y-7 px-4">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold md:text-4xl border-l-4 border-primary pl-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl pl-4">
            Here are some common questions about our ACP cladding services. If
            you don't find the answer you're looking for, feel free to reach
            out.
          </p>
        </div>
        <Accordion
          type="single"
          collapsible
          className="bg-card dark:bg-card/50 w-full -space-y-px rounded-lg"
          defaultValue="item-1"
        >
          {questions.map((item) => (
            <AccordionItem
              value={item.id}
              key={item.id}
              className="relative border-x first:rounded-t-lg first:border-t last:rounded-b-lg last:border-b"
            >
              <AccordionTrigger className="px-4 py-4 text-[15px] leading-6 hover:no-underline">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4 px-4">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="text-muted-foreground">
          Can't find what you're looking for? Contact our{" "}
          <a href="#contact" className="text-primary hover:underline">
            customer support team
          </a>
        </p>
      </div>
    </section>
  );
}

const questions = [
  {
    id: "item-1",
    title: "What is ACP cladding?",
    content:
      "ACP (Aluminum Composite Panel) cladding is a modern building material consisting of two aluminum sheets bonded to a non-aluminum core. It provides excellent durability, weather resistance, and aesthetic appeal for building exteriors.",
  },
  {
    id: "item-2",
    title: "How long does installation take?",
    content:
      "Installation time varies based on project size and complexity. Typically, residential projects take 1-2 weeks, while larger commercial projects may take 3-4 weeks. We provide a detailed timeline during consultation.",
  },
  {
    id: "item-3",
    title: "What are the benefits of ACP cladding?",
    content:
      "ACP cladding offers numerous benefits including superior weather resistance, low maintenance requirements, excellent insulation properties, fire resistance, and a wide range of colors and finishes to match any architectural style.",
  },
  {
    id: "item-4",
    title: "Do you provide warranties?",
    content:
      "Yes, we provide comprehensive warranties on both materials and workmanship. Our ACP panels come with manufacturer warranties of up to 20 years, and our installation work is backed by our quality guarantee.",
  },
  {
    id: "item-5",
    title: "Can ACP cladding be customized?",
    content:
      "Absolutely! We offer a wide variety of colors, finishes, and textures. You can choose from solid colors, metallic finishes, wood grain patterns, and more to perfectly match your design vision.",
  },
  {
    id: "item-6",
    title: "How do I maintain ACP cladding?",
    content:
      "ACP cladding is very low maintenance. Regular cleaning with mild soap and water is usually sufficient. The material is resistant to fading, corrosion, and weathering, ensuring long-lasting beauty with minimal upkeep.",
  },
  {
    id: "item-7",
    title: "How do I get started?",
    content:
      "Getting started is easy! Contact us for a free consultation where we will discuss your project requirements, provide design recommendations, and offer a detailed quote. Our team will guide you through every step of the process.",
  },
];
