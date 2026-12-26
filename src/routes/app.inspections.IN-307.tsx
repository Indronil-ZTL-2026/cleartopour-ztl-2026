import { createFileRoute } from "@tanstack/react-router";
import { Inspection, demoOptions } from "@/components/cleartopour/demo";
export const Route = createFileRoute("/app/inspections/IN-307")({
  head: () => ({
    meta: [
      { title: "Inspection | ClearToPour" },
      { name: "description", content: "ClearToPour construction compliance sandbox — Inspection." },
      { property: "og:title", content: "Inspection | ClearToPour" },
      { property: "og:description", content: "Evidence first. Human approval." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(demoOptions),
  component: Page,
  errorComponent: () => (
    <div className="page-content">
      <h1>Records unavailable</h1>
      <p>Refresh to retry your private demo.</p>
    </div>
  ),
  notFoundComponent: () => <h1>Record not found</h1>,
});
function Page() {
  return <Inspection />;
}
