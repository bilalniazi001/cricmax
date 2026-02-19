// Test the local API endpoint
async function testLocalAPI() {
  try {
    console.log('🔵 Testing local Cricbuzz API endpoint...');
    const response = await fetch('http://localhost:3000/api/cricbuzz/current');
    const data = await response.json();

    console.log('📊 Status:', response.status);
    console.log('📊 Data length:', Array.isArray(data) ? data.length : 'Not an array');
    console.log('📊 First match:', data[0] ? {
      title: data[0].title,
      status: data[0].status,
      teams: data[0].teams?.map(t => `${t.name} (${t.score})`) || [],
      source: data[0].source,
    } : 'No matches');

    if (data.length > 0) {
      console.log('✅ Real Cricbuzz data is working!');
    } else {
      console.log('⚠️ No matches returned');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

testLocalAPI();