// Simple test script to verify Cricbuzz API integration
const CRICBUZZ_API = 'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/live';
const RAPIDAPI_KEY = 'bb5eaad43fmshd1ae3db64a7fa10p122b37jsn6d675ab2b399';
const RAPIDAPI_HOST = 'cricbuzz-cricket.p.rapidapi.com';

async function testCricbuzzAPI() {
  console.log(' Testing Cricbuzz API directly...\n');
  console.log('API URL:', CRICBUZZ_API);
  console.log('API Key:', RAPIDAPI_KEY.substring(0, 10) + '...' + RAPIDAPI_KEY.substring(-10));
  console.log('\n---\n');

  try {
    const response = await fetch(CRICBUZZ_API, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': RAPIDAPI_HOST,
        'x-rapidapi-key': RAPIDAPI_KEY,
        'Content-Type': 'application/json',
      },
    });

    console.log(' Response Status:', response.status, response.statusText);
    console.log(' Response Headers:');
    console.log('  Content-Type:', response.headers.get('content-type'));
    console.log('  Content-Length:', response.headers.get('content-length'));
    console.log('\n---\n');

    if (!response.ok) {
      const errorText = await response.text();
      console.error(' Error Response:', errorText.substring(0, 500));
      return;
    }

    const data = await response.json();
    console.log(' Response received successfully!');
    console.log(' Data Structure:');
    console.log('  typeMatches:', Array.isArray(data.typeMatches) ? `${data.typeMatches.length} items` : 'NOT AN ARRAY');
    
    if (data.typeMatches && data.typeMatches.length > 0) {
      const first = data.typeMatches[0];
      console.log('  First item:');
      console.log('    seriesMatches:', Array.isArray(first.seriesMatches) ? `${first.seriesMatches.length} items` : 'NOT AN ARRAY');
      
      if (first.seriesMatches && first.seriesMatches.length > 0) {
        const match = first.seriesMatches[0];
        console.log('  First match:');
        console.log('    matchInfo.matchId:', match.matchInfo?.matchId);
        console.log('    matchInfo.team1.teamName:', match.matchInfo?.team1?.teamName);
        console.log('    matchInfo.team2.teamName:', match.matchInfo?.team2?.teamName);
        console.log('    matchScore.team1Score.runs:', match.matchScore?.team1Score?.runs);
        console.log('    matchScore.team2Score.runs:', match.matchScore?.team2Score?.runs);
      }
    } else {
      console.log(' No typeMatches found in response');
    }
    
    console.log('\n API is working correctly!');
  } catch (error) {
    console.error(' Error:', error.message);
    console.error(' This might mean:');
    console.error('  1. Cricbuzz API is down');
    console.error('  2. API key is invalid');
    console.error('  3. Network connectivity issue');
    console.error('  4. RapidAPI subscription expired');
  }
}

testCricbuzzAPI();
