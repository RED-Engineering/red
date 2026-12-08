export function LegalPage({ title, body }: { title: string; body: string }) {
  return (
    <div className="page-sheet studio-legal">
    <div className="shell py-32 md:py-40">
      <article className="glass-media mx-auto max-w-3xl rounded-[8px] p-8 md:p-12">
        <h1 className="legal-title">{title}</h1>
        <p className="mt-8 text-lg leading-8 text-mist">{body}</p>
      </article>
    </div>
    </div>
  );
}
