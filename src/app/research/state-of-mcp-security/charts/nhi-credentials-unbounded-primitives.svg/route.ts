import { chartSvgResponse } from "@/lib/mcpStudy";

export const dynamic = "force-static";

export function GET() {
  return chartSvgResponse("nhi-credentials-unbounded-primitives");
}
