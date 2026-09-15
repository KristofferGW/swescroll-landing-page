import { v2Pin } from "../../pins";

export const dynamic = "force-static";

export function GET() {
  return v2Pin();
}
