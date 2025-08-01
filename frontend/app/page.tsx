import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
<main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">CodeRower Fullstack Assignment</h1>
      <div className="space-x-4">
        <Link href="/config">
          <Button className="cursor-pointer" variant="default">Go to Config Page</Button>
        </Link>
        <Link href="/update">
          <Button className="cursor-pointer" variant="secondary">Go to Update Page</Button>
        </Link>
      </div> 
    </main>
  );
}
