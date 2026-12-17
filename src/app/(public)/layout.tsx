import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { getSessionUser } from "@/lib/auth";
import { getSettings } from "@/lib/db";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  const settings = getSettings();
  const notice = (settings.site_notice || "").trim();
  return (
    <div className="flex min-h-screen flex-col">
      {notice ? (
        <div
          role="note"
          aria-label="Journal notice"
          className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-[13px] leading-snug text-amber-900"
        >
          {notice}
        </div>
      ) : null}
      <PublicHeader user={user ? { name: user.name, roles: user.roles } : null} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicFooter settings={settings} />
    </div>
  );
}
