import { voteController } from "@/lib/controllers/vote-controller"

export async function GET() {
  try {
    const results = voteController.getResults()
    return Response.json({
      success: true,
      data: results,
    })
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: "Failed to fetch voting results",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { candidateId } = body

    if (!candidateId) {
      return Response.json(
        {
          success: false,
          error: "Candidate ID is required",
        },
        { status: 400 },
      )
    }

    const result = voteController.submitVote(candidateId)
    return Response.json({
      success: true,
      data: result,
    })
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to submit vote",
      },
      { status: 500 },
    )
  }
}
