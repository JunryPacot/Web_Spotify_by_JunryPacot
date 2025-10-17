const accessToken = 'YOUR_SECURELY_RETRIEVED_ACCESS_TOKEN';
const endpoint = 'https://api.spotify.com/v1/me';

async function fetchSpotifyData(url, token) {
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json' 
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    
    return data;

  } catch (error) {
    console.error('Error fetching Spotify data:', error);
    throw error;
  }
}

fetchSpotifyData(endpoint, accessToken)
  .then(profileData => {
    if (profileData) {
      console.log('Successfully retrieved Spotify Profile:', profileData);
    }
  })
  .catch(error => {
    console.log('Data fetch failed, see previous error log.');
  });
