import { createFileRoute } from "@tanstack/react-router";
import { Pitchdeck } from "@/components/cleartopour/public-pages";
import { demoOptions } from "@/components/cleartopour/demo";
export const Route = createFileRoute("/pitchdeck")({
  head: () => ({
    meta: [
      { title: "Pitchdeck | ClearToPour" },
      {
        name: "description",
        content:
          "ClearToPour pitchdeck: evidence-based construction compliance with human approval.",
      },
      { property: "og:title", content: "Pitchdeck | ClearToPour" },
      {
        property: "og:description",
        content: "Know you are clear before the concrete truck arrives.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(demoOptions),
  component: Pitchdeck,
  errorComponent: () => (
    <div className="page-content">
      <h1>Records unavailable</h1>
      <p>Refresh to retry.</p>
    </div>
  ),
  notFoundComponent: () => <h1>Page not found</h1>,
});
