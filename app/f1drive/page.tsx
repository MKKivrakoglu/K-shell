import F1Drive from "@/components/F1Drive";
import TypeWriterComponent from "@/components/f1drive/TypeWriterComponent";
import Link from "next/link";

export default function F1DrivePage() {

  return (
    <main className="">
      <div className="absolute left-4 top-4 z-10 rounded bg-black/70 px-3 py-2">
        <Link className="text-sm underline" href="/">← Back to index</Link>
      </div>

      <div className="absolute -z-10 w-screen">
        <F1Drive />
      </div>
    </main>
  );
}
