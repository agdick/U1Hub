import { NextResponse, type NextRequest } from "next/server";
import { cancelJob } from "@/lib/jobs.ts";
import { errorResponse } from "@/lib/http.ts";

/** Stops a job that is still downloading, preparing or slicing. Responds with the job, now failed as cancelled. */
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/jobs/[id]/cancel">) {
  const { id } = await ctx.params;
  try {
    return NextResponse.json(cancelJob(id));
  } catch (err) {
    return errorResponse(err);
  }
}
