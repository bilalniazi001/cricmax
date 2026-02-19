// app/api/cricbuzz/current/route.ts
import { NextResponse } from 'next/server';

// Types for API response
interface CricbuzzMatch {
  id: string;
  title: string;
  status: string;
  teams: Array<{
    name: string;
    code: string;
    score: string;
    overs: string;
  }>;
  venue: string;
  startTime: string;
  series: string;
  format: string;
  seriesId: string;
  currentScore?: {
    runs: number;
    wickets: number;
    overs: number;
    runRate: number;
  };
  source: string;
  matchDesc?: string;
  state?: string;
}

interface ApiCache {
  data: CricbuzzMatch[];
  timestamp: number;
}

// Use the provided Live Matches endpoint
const CRICBUZZ_API = 'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live';
const RAPIDAPI_HOST = 'cricbuzz-cricket.p.rapidapi.com';
const RAPIDAPI_KEY = process.env.NEXT_PUBLIC_RAPIDAPI_KEY || 'bb5eaad43fmshd1ae3db64a7fa10p122b37jsn6d675ab2b399';

// Cache for API responses to respect rate limits (fetch every 2 minutes)
let apiCache: ApiCache | null = null;
const CACHE_DURATION = 2 * 60 * 1000; // 2 minutes in milliseconds

// Fallback mock data - only used if real API fails
const FALLBACK_MOCK_DATA: CricbuzzMatch[] = [
  {
    id: 'mock-001',
    title: 'India vs Pakistan',
    status: 'Live',
    teams: [
      { name: 'India', code: 'IND', score: '180', overs: '35.2' },
      { name: 'Pakistan', code: 'PAK', score: '142', overs: '31.4' },
    ],
    venue: 'Dubai International Cricket Stadium',
    startTime: new Date().toISOString(),
    series: 'ICC World Cup',
    format: 'ODI',
    seriesId: 'series-001',
    currentScore: {
      runs: 180,
      wickets: 4,
      overs: 35.2,
      runRate: 5.1,
    },
    source: 'mock',
  },
];

export async function GET() {
  // Check cache first to respect rate limits
  const now = Date.now();
  if (apiCache && (now - apiCache.timestamp) < CACHE_DURATION) {
    console.log('🔵 [Cricbuzz API] Returning cached data (age:', Math.round((now - apiCache.timestamp) / 1000), 'seconds)');
    return NextResponse.json(apiCache.data);
  }

  try {
    console.log('🔵 [Cricbuzz API] Fetching live matches from Cricbuzz RapidAPI...');
    console.log('🔵 [Cricbuzz API] URL:', CRICBUZZ_API);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const response = await fetch(CRICBUZZ_API, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': RAPIDAPI_HOST,
        'x-rapidapi-key': RAPIDAPI_KEY,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    console.log(`📊 [Cricbuzz API] Response Status: ${response.status} ${response.statusText}`);

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      console.error(`❌ [Cricbuzz API] HTTP Error ${response.status}: ${errorText.substring(0, 200)}`);
      
      // Return fallback mock data on real API failure
      console.warn('⚠️ [Cricbuzz API] Using fallback mock data');
      return NextResponse.json(FALLBACK_MOCK_DATA);
    }

    const data = await response.json();
    console.log('🔵 [Cricbuzz API] Response received, size:', JSON.stringify(data).length, 'bytes');
    console.log('🔵 [Cricbuzz API] Data structure:', {
      hasTypeMatches: !!data.typeMatches,
      typeMatchesCount: data.typeMatches?.length || 0,
      firstTypeMatchCount: data.typeMatches?.[0]?.seriesMatches?.length || 0,
    });

    // Transform Cricbuzz data to our format
    const transformedMatches = transformCricbuzzData(data);
    console.log(`✅ [Cricbuzz API] Transformed ${transformedMatches.length} live matches`);

    // Update cache
    apiCache = { data: transformedMatches, timestamp: now };

    return NextResponse.json(transformedMatches);
  } catch (error: unknown) {
    console.error('❌ [Cricbuzz API] Error:', error);

    // Use fallback mock data when API fails
    console.warn('⚠️ [Cricbuzz API] Returning fallback mock data due to error');
    return NextResponse.json(FALLBACK_MOCK_DATA);
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function transformCricbuzzData(data: any): CricbuzzMatch[] {
  try {
    const matches: CricbuzzMatch[] = [];

    // If the classic `typeMatches` structure exists, use the detailed transform
    if (data.typeMatches && Array.isArray(data.typeMatches)) {
      for (const typeMatch of data.typeMatches) {
        if (!typeMatch.seriesMatches || !Array.isArray(typeMatch.seriesMatches)) {
          continue;
        }

        for (const seriesMatch of typeMatch.seriesMatches) {
          // The actual matches are in seriesAdWrapper.matches
          const matchesArray = seriesMatch.seriesAdWrapper?.matches || [];

          for (const match of matchesArray) {
            const matchInfo = match.matchInfo;
            const matchScore = match.matchScore;

            if (!matchInfo || !matchInfo.matchId) {
              continue;
            }

            // Extract scores from the innings data
            const team1Innings = matchScore?.team1Score?.inngs1;
            const team2Innings = matchScore?.team2Score?.inngs1;

            const team1Name = matchInfo.team1?.teamName || 'Team 1';
            const team2Name = matchInfo.team2?.teamName || 'Team 2';
            const team1Score = team1Innings?.runs || 0;
            const team2Score = team2Innings?.runs || 0;
            const team1Overs = team1Innings?.overs || '0.0';
            const team2Overs = team2Innings?.overs || '0.0';
            const team2Wickets = team2Innings?.wickets || 0;

            // Determine if match is live based on state
            const isLive = matchInfo.state === 'Live';
            const status = isLive ? 'Live' : 'Completed';

            const transformedMatch = {
              id: String(matchInfo.matchId),
              title: `${team1Name} vs ${team2Name}`,
              status: status,
              teams: [
                {
                  name: team1Name,
                  code: matchInfo.team1?.teamSName || 'T1',
                  score: String(team1Score),
                  overs: String(team1Overs),
                },
                {
                  name: team2Name,
                  code: matchInfo.team2?.teamSName || 'T2',
                  score: String(team2Score),
                  overs: String(team2Overs),
                },
              ],
              venue: matchInfo.venueInfo?.ground || 'Unknown Venue',
              startTime: matchInfo.startDate
                ? new Date(parseInt(matchInfo.startDate)).toISOString()
                : new Date().toISOString(),
              series: matchInfo.seriesName || 'Series',
              format: matchInfo.matchFormat || 'T20',
              seriesId: String(matchInfo.seriesId || ''),
              currentScore: {
                runs: team2Score,
                wickets: team2Wickets,
                overs: parseFloat(String(team2Overs)),
                runRate: calculateRunRate(team2Score, parseFloat(String(team2Overs))),
              },
              source: 'cricbuzz',
              matchDesc: matchInfo.matchDesc || '',
              state: matchInfo.state || '',
            };

            matches.push(transformedMatch);
            console.log(`  ✓ Transformed: ${transformedMatch.title} (${transformedMatch.status})`);
          }
        }
      }

      return matches;
    }

    // If we get here, `typeMatches` was not present. Try to handle the newer
    // `mcenter/v1/.../hscard` shape or any generic single-match object by
    // creating a safe, minimal transformed object so the frontend can render.
    console.warn('⚠️ [Transform] `typeMatches` not found — attempting generic transform');

    // Try to find match info in common places
    const raw = data || {};
    const matchInfo = raw.matchInfo || raw.match || raw.hscard?.matchInfo || raw.matchinfo || null;
    const matchScore = raw.matchScore || raw.score || raw.hscard?.score || null;

    const id = String(raw.matchId || raw.id || matchInfo?.matchId || 'hscard-1');
    const team1Name = matchInfo?.team1?.teamName || raw.t1?.name || raw.team1Name || 'Team 1';
    const team2Name = matchInfo?.team2?.teamName || raw.t2?.name || raw.team2Name || 'Team 2';

    const team1Score = matchScore?.team1?.runs || matchScore?.t1?.runs || 0;
    const team2Score = matchScore?.team2?.runs || matchScore?.t2?.runs || 0;
    const team1Overs = matchScore?.team1?.overs || matchScore?.t1?.overs || '0.0';
    const team2Overs = matchScore?.team2?.overs || matchScore?.t2?.overs || '0.0';

    const transformedMatch = {
      id,
      title: `${team1Name} vs ${team2Name}`,
      status: raw.state || matchInfo?.state || 'Live',
      teams: [
        { name: team1Name, code: matchInfo?.team1?.teamSName || 'T1', score: String(team1Score), overs: String(team1Overs) },
        { name: team2Name, code: matchInfo?.team2?.teamSName || 'T2', score: String(team2Score), overs: String(team2Overs) },
      ],
      venue: matchInfo?.venueInfo?.ground || raw.venue || 'Unknown Venue',
      startTime: matchInfo?.startDate ? new Date(parseInt(matchInfo.startDate)).toISOString() : raw.startTime || new Date().toISOString(),
      series: matchInfo?.seriesName || raw.series || 'Series',
      format: matchInfo?.matchFormat || raw.format || 'T20',
      seriesId: String(matchInfo?.seriesId || raw.seriesId || ''),
      currentScore: {
        runs: team2Score,
        wickets: matchScore?.team2?.wickets || matchScore?.t2?.wickets || 0,
        overs: parseFloat(String(team2Overs)),
        runRate: calculateRunRate(team2Score, parseFloat(String(team2Overs))),
      },
      source: 'cricbuzz-hscard',
      raw,
    };

    matches.push(transformedMatch);

    return matches;
  } catch (error) {
    console.error('❌ [Transform] Error transforming data:', error);
    return [];
  }
}

function calculateRunRate(runs: number, overs: number): number {
  if (overs === 0 || !overs) return 0;
  return parseFloat((runs / overs).toFixed(2));
}
