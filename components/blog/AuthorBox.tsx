import Image from "next/image";
import { withBasePath } from "@/lib/basePath";

export function AuthorBox() {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
        <Image
          src={withBasePath("/images/mahe/mahe-biro.png")}
          alt="Mahé Biro"
          fill
          sizes="56px"
          className="object-cover"
        />
      </div>
      <p className="text-sm leading-relaxed text-neutral-300">
        <span className="font-display font-semibold text-white">Mahé Biro</span>, fondateur d&apos;Hyères Auto
        Clean, nettoyage intérieur auto à domicile dans le Var.
      </p>
    </div>
  );
}
