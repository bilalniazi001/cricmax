// Test to see the actual response structure
const CRICBUZZ_API = 'https://cricbuzz-cricket.p.rapidapi.com/matches/v1/current';
const RAPIDAPI_KEY = 'bb5eaad43fmshd1ae3db64a7fa10p122b37jsn6d675ab2b399';
const RAPIDAPI_HOST = 'cricbuzz-cricket.p.rapidapi.com';

async function testCricbuzzAPI() {
  try {
    const response = await fetch(CRICBUZZ_API, {
      method: 'GET',
      headers: {
        'x-rapidapi-host': RAPIDAPI_HOST,
        'x-rapidapi-key': RAPIDAPI_KEY,
      },
    });

    const data = await response.json();
    
    console.log('Full Response:');
    console.log(JSON.stringify(data, null, 2).substring(0, 2000));
    
    if (data.typeMatches && data.typeMatches.length > 0) {
      console.log('\n\nFirst typeMatch:');
      console.log(JSON.stringify(data.typeMatches[0], null, 2).substring(0, 2000));
      
      if (data.typeMatches[0].seriesMatches && data.typeMatches[0].seriesMatches.length > 0) {
        console.log('\n\nFirst seriesMatch:');
        console.log(JSON.stringify(data.typeMatches[0].seriesMatches[0], null, 2).substring(0, 2000));
      }
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testCricbuzzAPI();
