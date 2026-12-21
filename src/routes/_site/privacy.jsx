import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import DocPage from "@/components/site/DocPage";
import { pageMeta, SUPPORT_EMAIL } from "@/lib/seo";

export const Route = createFileRoute("/_site/privacy")({
  head: () =>
    pageMeta({
      title: "Privacy Policy — Modelary",
      description:
        "How Modelary handles collection records, photographs and account information, and the control you have over your data.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

const sections = [
  {
    title: "Who we are",
    body: [
      "Modelary is a collection-management application for physical scale-model collectors. This policy explains what we collect, why we collect it, and the choices you have.",
      `Modelary is operated by the team that builds the app. You can reach us about anything in this policy at ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    title: "Information you give us",
    list: [
      "Account details such as your name and email address.",
      "Collection records you create, including model names, manufacturers, product codes, scales, editions, condition, purchase information, notes and tags.",
      "Photographs you upload to your records.",
      "Photographs and details you share for the community gallery, including any credit name you provide.",
      "Wishlist entries and build log entries.",
      "Messages you send us through the contact form.",
    ],
    body: ["You choose what to record. Modelary does not require you to add any particular field."],
  },
  {
    title: "Information collected automatically",
    body: [
      "When you use the app or this website we may collect limited technical information needed to operate the service, such as device type, operating system version, app version, crash reports and basic usage events.",
      "We do not use advertising trackers. Basic technical and usage information may be collected by our hosting platform to operate and secure the service.",
    ],
  },
  {
    title: "How we use your information",
    list: [
      "To provide the collection library, wishlist, statistics and build logs you use.",
      "To keep your records attached to your account and available across your devices.",
      "To respond to support requests and messages you send us.",
      "To understand how the product is used so we can improve it.",
      "To send you service messages, such as security or account notices.",
    ],
    body: ["We do not sell your personal information."],
  },
  {
    title: "Your collection is private by default",
    body: [
      "Collection records are private to your account. Nothing in your collection is published, shared or made publicly visible unless you take an explicit action to share it.",
      "If sharing features are introduced, any sharing will require a deliberate action from you, and you will be able to stop sharing at any time.",
    ],
  },
  {
    title: "Photographs",
    body: [
      "Photographs you upload to your collection are stored so they can be shown back to you in your records. They are not used for advertising and are not shared with other collectors.",
    ],
  },
  {
    title: "Community gallery",
    body: [
      "Photos in the community gallery are public. They are displayed on this website together with the title, model details and any credit name supplied, and can be seen by anyone.",
      `Only submit photos you own or have permission to share. We may remove a gallery photo at any time, and you can ask us to remove one by emailing ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    title: "Service providers",
    body: [
      "We use third-party providers for hosting, database, storage, authentication and email delivery. These providers process data on our instructions only.",
    ],
  },
  {
    title: "Retention",
    body: [
      "We keep your records for as long as your account exists. If you delete your account, your collection records and photographs are deleted, except where we are required to retain certain information by law.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, export or delete your personal information, and to object to certain processing.",
      `You can request these actions by contacting us at ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    title: "Children",
    body: [
      "Modelary is not directed at children. You must be old enough in your country to consent to data processing to create an account.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "If we make material changes to this policy we will notify you in the app or by email before the changes take effect.",
      "Last updated: 21 December 2026.",
    ],
  },
  {
    title: "Contact",
    body: [`Questions about this policy can be sent to ${SUPPORT_EMAIL}.`],
  },
];

function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your collection is personal. This policy describes what Modelary collects, why, and the control you have over it."
      />
      <div className="bg-white">
        <DocPage sections={sections} updated="21 December 2026" />
      </div>
    </>
  );
}