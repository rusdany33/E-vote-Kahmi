import { candidatesData, type Vote, type VotingStats } from "@/lib/models/candidate"

// In-memory storage (replace with database in production)
let votes: Vote[] = []
let candidateVotes: Map<number, number> = new Map(candidatesData.map((c) => [c.id, c.votes || 0]))

export const voteService = {
  // Record a new vote
  submitVote: (candidateId: number): Vote => {
    const vote: Vote = {
      id: Math.random().toString(36).substring(7),
      candidateId,
      timestamp: Date.now(),
      verified: true,
    }
    votes.push(vote)

    // Update candidate vote count
    const currentVotes = candidateVotes.get(candidateId) || 0
    candidateVotes.set(candidateId, currentVotes + 1)

    console.log(`[v0] Vote recorded for candidate ${candidateId}`)
    return vote
  },

  // Get voting statistics
  getVotingStats: (): VotingStats => {
    const totalVotes = votes.length
    const candidates = candidatesData.map((candidate) => ({
      id: candidate.id,
      name: candidate.name,
      votes: candidateVotes.get(candidate.id) || 0,
      percentage: totalVotes > 0 ? ((candidateVotes.get(candidate.id) || 0) / totalVotes) * 100 : 0,
    }))

    return {
      totalVotes,
      totalVoters: totalVotes, // Assuming one vote per person
      candidates,
      timestamp: Date.now(),
    }
  },

  // Get all votes (for admin)
  getAllVotes: (): Vote[] => {
    return votes
  },

  // Get vote count for candidate
  getCandidateVotes: (candidateId: number): number => {
    return candidateVotes.get(candidateId) || 0
  },

  // Reset votes (admin only)
  resetVotes: (): void => {
    votes = []
    candidateVotes = new Map(candidatesData.map((c) => [c.id, 0]))
    console.log("[v0] Votes reset by admin")
  },
}
