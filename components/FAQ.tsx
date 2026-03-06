import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
    {
        question: "How does the URL shortener work?",
        answer: "Simply paste your long URL into the input field and click the shorten button. We instantly generate a short, shareable link that redirects to your original URL.",
    },

    {
        question: "Is the service free to use?",
        answer: "Yes, you can create and use shortened links for free. We also offer premium plans with advanced analytics and custom branding features.",
    },
    {
        question: "Can I track link performance?",
        answer: "Yes. Our dashboard provides real-time analytics including clicks, locations, devices, and referral sources.",
    },
    {
        question: "Are my links secure?",
        answer: "Absolutely. All links are protected with SSL encryption and built using industry-standard security practices to keep your data safe.",
    },
]

 export default function FAQ() {
   return (
    <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-12 text-center">
                    Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index}
                        value={`item-${index}`}
                        className="border border-neutral-200 rounded-lg px-6 bg-white hover:shadow-md transition-shadow">
                            <AccordionTrigger className="text-left font-medium text-neutral-900 hover:no-underline py-5">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-neutral-600 pb-5">{faq.answer}</AccordionContent>
                        </AccordionItem>

                    ))}
                </Accordion>
            </div>
        </div>
    </section>
   )
 }
 

 