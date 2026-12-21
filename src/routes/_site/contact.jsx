import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MessageSquare } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import ContactForm from "@/components/site/ContactForm";
import { pageMeta, SUPPORT_EMAIL } from "@/lib/seo";

export const Route = createFileRoute("/_site/contact")({
  head: () =>
    pageMeta({
      title: "Contact Modelary",
      description:
        "Get in touch with the Modelary team about the app, your collection, support or press. Email support@modelary.xyz or send a message through the form.",
      path: "/contact",
    }),
  component: ContactPage,
});

const details = [
  {
    icon: Mail,
    label: "Email",
    value: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
    note: "Support, privacy and press questions all reach the team here.",
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within two working days",
    note: "Messages sent through this form are read by the team.",
  },
  {
    icon: MessageSquare,
    label: "Product feedback",
    value: "Always welcome",
    note: "Tell us what you collect and what would make cataloguing easier.",
  },
];

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you
            <br />
            <span className="font-serif font-normal italic">collect.</span>
          </>
        }
        description="Questions about Modelary, feedback on the collection experience, or press enquiries. Send a message and it reaches the team building the app."
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="divide-y divide-hairline rounded-[20px] border border-hairline bg-studio/50">
              {details.map((item) => (
                <div key={item.label} className="flex gap-4 p-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-ice/70 text-navy">
                    <item.icon className="h-[17px] w-[17px]" strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slateink">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 inline-block font-display text-[15.5px] font-semibold text-navy underline decoration-hairline underline-offset-2 hover:decoration-navy"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-[15.5px] font-semibold text-navy">
                        {item.value}
                      </p>
                    )}
                    <p className="mt-1 text-[13px] leading-[1.6] text-slateink">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 px-1 text-[12.5px] leading-[1.6] text-slateink">
              Modelary is not yet released. Messages about the launch are answered in order.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}