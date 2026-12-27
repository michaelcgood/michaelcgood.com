import { ogImage } from "@/lib/og";
import { ogCards } from "@/lib/ogCards";

export const dynamic = "force-static";

export function GET() {
  return ogImage(ogCards["devsecops-authorization"]);
}
