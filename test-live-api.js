// Test the local live matches API endpoint
async function testLiveAPI() {
  try {
    console.log('🔵 Testing local live matches API endpoint...');
    const response = await fetch('http://localhost:3000/api/cricbuzz/live');
    const data = await response.json();

    console.log('📊 Status:', response.status);
    console.log('📊 Data type:', Array.isArray(data) ? 'Array' : typeof data);
    console.log('📊 Data length:', Array.isArray(data) ? data.length : 'Not an array');

    if (Array.isArray(data) && data.length > 0) {
      console.log('📊 First match:', {
        id: data[0].id,
        title: data[0].title,
        status: data[0].status,
        teams: data[0].teams?.map(t => `${t.name} (${t.score})`) || [],
      });
      console.log('✅ Live matches API is working!');
    } else if (data.error) {
      console.log('❌ API Error:', data.error);
    } else {
      console.log('⚠️ No matches returned or unexpected response format');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testLiveAPI();