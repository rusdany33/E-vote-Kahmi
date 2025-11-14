import { voteController } from "@/lib/controllers/vote-controller"

export async function GET() {
  try {
    const candidates = voteController.getCandidates()
    return Response.json({
      success: true,
      data: candidates,
    })
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: "Failed to fetch candidates",
      },
      { status: 500 },
    )
  }
}
