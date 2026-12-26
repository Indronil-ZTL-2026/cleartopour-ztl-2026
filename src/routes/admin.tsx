import { createFileRoute } from "@tanstack/react-router";
import { Admin } from "@/components/cleartopour/public-pages";
import { demoOptions } from "@/components/cleartopour/demo";
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin | ClearToPour" },
      {
        name: "description",
        content: "ClearToPour admin: evidence-based construction compliance with human approval.",
      },
      { property: "og:title", content: "Admin | ClearToPour" },
      {
        property: "og:description",
        content: "Know you are clear before the concrete truck arrives.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(demoOptions),
  component: Admin,
  errorComponent: () => (
    <div className="page-content">
      <h1>Records unavailable</h1>
      <p>Refresh to retry.</p>
    </div>
  ),
  notFoundComponent: () => <h1>Page not found</h1>,
});
