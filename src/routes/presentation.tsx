import { createFileRoute } from "@tanstack/react-router";
import { Presentation } from "@/components/cleartopour/public-pages";
import { demoOptions } from "@/components/cleartopour/demo";
export const Route = createFileRoute("/presentation")({
  head: () => ({
    meta: [
      { title: "Presentation | ClearToPour" },
      {
        name: "description",
        content:
          "ClearToPour presentation: evidence-based construction compliance with human approval.",
      },
      { property: "og:title", content: "Presentation | ClearToPour" },
      {
        property: "og:description",
        content: "Know you are clear before the concrete truck arrives.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(demoOptions),
  component: Presentation,
  errorComponent: () => (
    <div className="page-content">
      <h1>Records unavailable</h1>
      <p>Refresh to retry.</p>
    </div>
  ),
  notFoundComponent: () => <h1>Page not found</h1>,
});
