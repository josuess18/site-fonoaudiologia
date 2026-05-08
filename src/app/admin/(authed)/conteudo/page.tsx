import { PageHeader } from "@/components/admin/page-header";
import { ContentEditor } from "@/components/admin/content-editor";
import { getAllContent } from "@/lib/content";

export default async function ConteudoPage() {
  const content = await getAllContent();
  return (
    <>
      <PageHeader
        title="Conteúdo do site"
        description="Edite os textos institucionais, informações de contato e conteúdo das páginas."
      />
      <ContentEditor content={content} />
    </>
  );
}
