import { createFileRoute } from "@tanstack/react-router";
import { PublicShell } from "@/components/cleartopour/public-pages";
import { originalPrompt } from "@/lib/original-prompt";
export const Route = createFileRoute("/docs/prompt")({
  head: () => ({
    meta: [
      { title: "Original brief | ClearToPour" },
      { name: "description", content: "The exact ClearToPour product brief." },
      { property: "og:title", content: "ClearToPour original brief" },
      { property: "og:description", content: "The original product and safety requirements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PublicShell eyebrow="THE EXACT ORIGINAL BRIEF" title="The brief behind ClearToPour.">
      <pre
        style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: 12, lineHeight: 1.8 }}
      >
        {originalPrompt}
      </pre>
    </PublicShell>
  ),
});
