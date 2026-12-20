import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/p/$slug")({
  component: PersonalizedTemplateViewer,
  head: () => ({
    meta: [
      { title: "Personalized Surprise | CodeWithAbby" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

const SUPABASE_URL = "https://jbgygpuoiqgfklqorrns.supabase.co/rest/v1/personalized_links";
const SUPABASE_KEY = "sb_publishable_bVu5Htub3D0BrWW4f8yvYA_xPUNMgtQ";

type LinkRecord = {
  id: string;
  slug: string;
  template_id: string;
  sender_name: string;
  receiver_name: string;
  custom_data?: Record<string, unknown>;
};

function PersonalizedTemplateViewer() {
  const { slug } = Route.useParams();
  const [record, setRecord] = useState<LinkRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const cleanSlug = slug.trim().toLowerCase();
        const resp = await fetch(
          `${SUPABASE_URL}?slug=eq.${encodeURIComponent(cleanSlug)}&select=id,slug,template_id,sender_name,receiver_name,custom_data&limit=1`,
          {
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
            },
          }
        );
        const rows: LinkRecord[] = resp.ok ? await resp.json() : [];
        if (cancelled) return;
        const row = rows?.[0];
        if (!row) {
          setNotFound(true);
          setLoading(false);
          return;
        }

        if (row.template_id !== "moonlit-sakura-bouquet") {
          window.location.replace(`https://abby-admin.vercel.app/p/${encodeURIComponent(row.slug)}`);
          return;
        }

        setRecord(row);
        setLoading(false);

        const cd = (row.custom_data || {}) as Record<string, unknown>;
        const toName = String(cd.receiverName || row.receiver_name || "").trim();
        if (toName) {
          document.title = `Moonlit Sakura Bouquet — For ${toName} | CodeWithAbby`;
        }
      } catch {
        if (!cancelled) {
          setNotFound(true);
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black text-white font-sans">
        <div className="text-center space-y-2">
          <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-[#ffc8d6]/30 border-t-[#ffc8d6]" />
          <p className="text-xs font-mono text-neutral-400">Opening your bouquet...</p>
        </div>
      </div>
    );
  }

  if (notFound || !record) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-black px-6 text-center text-white font-sans">
        <h1 className="font-display text-2xl font-bold">Surprise link not found</h1>
        <p className="mt-2 max-w-sm text-sm text-neutral-400">
          This personalized link may have expired or does not exist.
        </p>
        <Link
          to="/templates"
          className="mt-6 rounded-full bg-[#E44C1F] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#eb5a2f] transition-colors"
        >
          Browse Templates
        </Link>
      </div>
    );
  }

  const cd = (record.custom_data || {}) as Record<string, unknown>;
  const receiver = String(cd.receiverName || record.receiver_name || "").trim();
  const sender = String(cd.senderName || record.sender_name || "").trim();
  const query = new URLSearchParams({
    ...(receiver ? { to: receiver } : {}),
    ...(sender ? { from: sender } : {}),
    slug: record.slug,
  }).toString();

  const iframeUrl = `https://codewithabby07.github.io/moonlit-sakura/?${query}`;

  return (
    <main className="h-screen w-screen overflow-hidden bg-black">
      <iframe
        src={iframeUrl}
        title={`Moonlit Sakura Digital Bouquet for ${receiver || "You"}`}
        className="h-full w-full border-0"
        allow="autoplay; fullscreen"
      />
    </main>
  );
}
