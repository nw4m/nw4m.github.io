import Image from "next/image";
import { assets } from "@/config/site";

export function Background() {
  return (
    <div className="fixed inset-0 -z-10">
      <Image src={assets.background} alt="" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0533]/75 via-[#2d0a4e]/60 to-[#120228]/88" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(180,80,255,0.30),transparent_60%)]" />
    </div>
  );
}
