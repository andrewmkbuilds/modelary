import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import DocPage from "@/components/site/DocPage";
import { pageMeta, SUPPORT_EMAIL } from "@/lib/seo";

export const Route = createFileRoute("/_site/terms")({
  head: () =>
    pageMeta({
      title: "Terms of Service — Modelary",
      description:
        "The terms that govern use of the Modelary collection-management application, written in plain language.",
      path: "/terms",
    }),
  component: TermsPage,
});

const sections = [
  {
    title: "Agreement",
    body: [
      "These terms govern your use of the Modelary application and website. By creating an account or using the service, you agree to them.",
      "The service is provided by the Modelary team, trading as Modelary.",
    ],
  },
  {
    title: "Your account",
    list: [
      "You must provide accurate account information and keep your sign-in details secure.",
      "You are responsible for activity that happens under your account.",
      "You must be old enough in your country to consent to data processing to create an account.",
      "You may close your account at any time.",
    ],
  },
  {
    title: "Your content",
    body: [
      "You keep ownership of the collection records, notes and photographs you add to Modelary. You grant us the limited permission needed to store, process and display that content back to you.",
      `If you submit a photo to the community gallery, you confirm you own it or have permission to share it, and you grant Modelary a non-exclusive, royalty-free licence to display it publicly on this website. You can ask us to remove it at any time by emailing ${SUPPORT_EMAIL}.`,
      "You are responsible for the content you upload and for having the right to upload it.",
    ],
  },
  {
    title: "Acceptable use",
    list: [
      "Do not use Modelary for unlawful purposes.",
      "Do not attempt to access another person's account or collection.",
      "Do not interfere with the operation or security of the service.",
      "Do not upload content that infringes the rights of others.",
    ],
  },
  {
    title: "Estimates and information",
    body: [
      "Any estimated values, spending totals or statistics shown in Modelary are calculated from the information you enter. They are not market valuations, appraisals or guarantees of resale value.",
      "Modelary does not authenticate models or verify the accuracy of manufacturer or product information you record.",
    ],
  },
  {
    title: "Subscriptions and paid features",
    body: [
      "Modelary may offer optional paid features. Paid plans are not yet available; prices, billing periods and renewal terms will be shown before any purchase, and app store purchase terms may also apply.",
      "You can cancel a subscription at any time through the store where you purchased it.",
    ],
  },
  {
    title: "Availability",
    body: [
      "We work to keep the service available, but we do not guarantee uninterrupted access. Maintenance, updates or events outside our control may interrupt the service.",
    ],
  },
  {
    title: "Ending use",
    body: [
      "You may stop using Modelary at any time. We may suspend or end access where these terms are seriously breached or where required by law.",
    ],
  },
  {
    title: "Liability",
    body: [
      "Nothing in these terms excludes liability that cannot lawfully be excluded. Otherwise, Modelary is provided as is, and our liability is limited to the extent permitted by law.",
    ],
  },
  {
    title: "Governing law",
    body: [
      "These terms are governed by the laws of the place where the Modelary team is established, and disputes will be handled by the courts there.",
    ],
  },
  {
    title: "Changes",
    body: [
      "We may update these terms. Material changes will be communicated in the app or by email before they take effect.",
      "Last updated: 21 December 2026.",
    ],
  },
  {
    title: "Contact",
    body: [`Questions about these terms can be sent to ${SUPPORT_EMAIL}.`],
  },
];

function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="The rules for using Modelary, written in plain language."
      />
      <div className="bg-white">
        <DocPage sections={sections} updated="21 December 2026" />
      </div>
    </>
  );
}