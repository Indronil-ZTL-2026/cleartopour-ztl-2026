import { createFileRoute } from "@tanstack/react-router";
import { Features } from "@/components/cleartopour/public-pages";
import { demoOptions } from "@/components/cleartopour/demo";
export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features | ClearToPour" },
      {
        name: "description",
        content:
          "ClearToPour features: evidence-based construction compliance with human approval.",
      },
      { property: "og:title", content: "Features | ClearToPour" },
      {
        property: "og:description",
        content: "Know you are clear before the concrete truck arrives.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(demoOptions),
  component: Features,
  errorComponent: () => (
    <div className="page-content">
      <h1>Records unavailable</h1>
      <p>Refresh to retry.</p>
    </div>
  ),
  notFoundComponent: () => <h1>Page not found</h1>,
});
