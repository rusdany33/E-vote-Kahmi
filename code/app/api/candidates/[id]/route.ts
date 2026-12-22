import { voteController } from "@/lib/controllers/vote-controller"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const candidateId = Number.parseInt((await params).id)
    const candidate = voteController.getCandidateDetails(candidateId)

    if (!candidate) {
      return Response.json(
        {
          success: false,
          error: "Candidate not found",
        },
        { status: 404 },
      )
    }

    return Response.json({
      success: true,
      data: candidate,
    })
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: "Failed to fetch candidate",
      },
      { status: 500 },
    )
  }
}
