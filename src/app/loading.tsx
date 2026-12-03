import { getDict } from "@/i18n/server";

export default async function Loading() {
  const { t } = await getDict();
  return (
    <div className="pt-24">
      <div className="h-px origin-left bg-red motion-safe:animate-[draw-line_900ms_cubic-bezier(0.22,1,0.36,1)_both]" />
      <p className="tech shell py-6 text-red">{t.loading}</p>
    </div>
  );
}
