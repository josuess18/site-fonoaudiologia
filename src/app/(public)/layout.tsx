import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { getAllContent, pick } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getAllContent();
  const siteName = pick(content, "site.name", "Dra. Fonoaudióloga");

  return (
    <div className="flex min-h-screen flex-col">
      <Header siteName={siteName} />
      <main className="flex-1">{children}</main>
      <Footer content={content} />
    </div>
  );
}
