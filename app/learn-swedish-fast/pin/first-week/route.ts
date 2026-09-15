import { checklistPin } from "../../pins";

export const dynamic = "force-static";

export function GET() {
  return checklistPin();
}
