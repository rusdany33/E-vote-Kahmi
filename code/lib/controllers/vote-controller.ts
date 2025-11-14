import { voteService } from "@/lib/services/vote-service"
import { candidatesData } from "@/lib/models/candidate"

export const voteController = {
  // Get all candidates
  getCandidates: () => {
    return candidatesData
  },

  // Submit vote for a candidate
  submitVote: (candidateId: number) => {
    const candidate = candidatesData.find((c) => c.id === candidateId)
    if (!candidate) {
      throw new Error("Candidate not found")
    }

    const vote = voteService.submitVote(candidateId)
    return {
      success: true,
      voteId: vote.id,
      message: `Terima kasih! Suara Anda telah tercatat untuk ${candidate.name}`,
    }
  },

  // Get voting results
  getResults: () => {
    const stats = voteService.getVotingStats()
    return stats
  },

  // Get candidate details
  getCandidateDetails: (candidateId: number) => {
    return candidatesData.find((c) => c.id === candidateId)
  },
}
