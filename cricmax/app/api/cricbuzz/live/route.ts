// app/api/cricbuzz/live/route.ts
import { NextResponse } from 'next/server';

const CRICBUZZ_API = 'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live';
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || 'cricbuzz-cricket.p.rapidapi.com';
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || process.env.NEXT_PUBLIC_RAPIDAPI_KEY;

// Types for Cricbuzz live matches API response
interface CricbuzzTeam {
  teamName: string;
  teamSName: string;
}

interface CricbuzzVenue {
  ground: string;
}

interface CricbuzzMatchInfo {
  matchId: string;
  team1?: CricbuzzTeam;
  team2?: CricbuzzTeam;
  venueInfo?: CricbuzzVenue;
  startDate: number;
  seriesName: string;
  matchFormat: string;
  seriesId: string;
  matchDesc?: string;
  state?: string;
}

interface CricbuzzScore {
  runs: number;
  overs: string;
  wickets?: number;
}

interface CricbuzzMatchScore {
  team1Score?: CricbuzzScore;
  team2Score?: CricbuzzScore;
  matchResult?: {
    resultType: string;
  };
}

interface CricbuzzSeriesMatch {
  matchInfo: CricbuzzMatchInfo;
  matchScore?: CricbuzzMatchScore;
}

interface CricbuzzTypeMatch {
  seriesMatches?: CricbuzzSeriesMatch[];
}

interface CricbuzzApiResponse {
  typeMatches?: CricbuzzTypeMatch[];
}

export async function GET() {
  if (!RAPIDAPI_KEY) {
    console.warn('Cricbuzz live: Missing RAPIDAPI_KEY or NEXT_PUBLIC_RAPIDAPI_KEY');
    return NextResponse.json([]);
  }
  try {
    const response = await fetch(CRICBUZZ_API, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': RAPIDAPI_HOST,
        'x-rapidapi-key': RAPIDAPI_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Cricbuzz API error: ${response.status}`);
    }

    const data: CricbuzzApiResponse = await response.json();

    // Extract all matches from the response
    const allMatches: CricbuzzSeriesMatch[] = [];
    if (data.typeMatches) {
      for (const typeMatch of data.typeMatches) {
        if (typeMatch.seriesMatches) {
          allMatches.push(...typeMatch.seriesMatches);
        }
      }
    }

    // Transform the data to our format
    const transformedMatches = allMatches.map((match) => {
      const matchInfo = match.matchInfo;
      const matchScore = match.matchScore;

      return {
        id: matchInfo.matchId,
        title: `${matchInfo.team1?.teamName || 'Team 1'} vs ${matchInfo.team2?.teamName || 'Team 2'}`,
        status: matchInfo.state || 'Live',
        teams: [
          {
            name: matchInfo.team1?.teamName || 'Team 1',
            code: matchInfo.team1?.teamSName || 'T1',
            score: matchScore?.team1Score?.runs?.toString() || '0',
            overs: matchScore?.team1Score?.overs || '0.0',
          },
          {
            name: matchInfo.team2?.teamName || 'Team 2',
            code: matchInfo.team2?.teamSName || 'T2',
            score: matchScore?.team2Score?.runs?.toString() || '0',
            overs: matchScore?.team2Score?.overs || '0.0',
          },
        ],
        venue: matchInfo.venueInfo?.ground || 'Unknown Venue',
        startTime: new Date(matchInfo.startDate * 1000).toISOString(),
        series: matchInfo.seriesName || 'Series',
        format: matchInfo.matchFormat || 'ODI',
        seriesId: matchInfo.seriesId,
        currentScore: matchScore?.team2Score ? {
          runs: matchScore.team2Score.runs,
          wickets: matchScore.team2Score.wickets || 0,
          overs: parseFloat(matchScore.team2Score.overs) || 0,
          runRate: 0, // Will be calculated if needed
        } : undefined,
        matchDesc: matchInfo.matchDesc || '',
        state: matchInfo.state || '',
      };
    });

    return NextResponse.json(transformedMatches);
  } catch (error) {
    console.error('Cricbuzz API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch live matches from Cricbuzz',
        matches: [] 
      },
      { status: 500 }
    );
  }
}
