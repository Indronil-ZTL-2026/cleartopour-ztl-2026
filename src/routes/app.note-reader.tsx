import { createFileRoute } from "@tanstack/react-router";
import { NoteReader, demoOptions } from "@/components/cleartopour/demo";
export const Route = createFileRoute("/app/note-reader")({
  head: () => ({
    meta: [
      { title: "Site note reader | ClearToPour" },
      {
        name: "description",
        content: "ClearToPour construction compliance sandbox — Site note reader.",
      },
      { property: "og:title", content: "Site note reader | ClearToPour" },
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
  return <NoteReader />;
}
