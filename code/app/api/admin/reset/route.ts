import { voteService } from "@/lib/services/vote-service"

// In production, add authentication middleware to protect this endpoint
export async function POST(request: Request) {
  try {
    // Verify admin credentials (in production, implement proper auth)
    const authHeader = request.headers.get("authorization")
    if (!authHeader || authHeader !== "Bearer admin-secret-key") {
      return Response.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 },
      )
    }

    voteService.resetVotes()
    return Response.json({
      success: true,
      message: "Votes have been reset",
    })
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: "Failed to reset votes",
      },
      { status: 500 },
    )
  }
}
