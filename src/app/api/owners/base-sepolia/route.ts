import { fetchOwners } from "@/service/collectionOwners";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ owners: await fetchOwners("base-sepolia") });
}
