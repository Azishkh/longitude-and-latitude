document.getElementById('get-location-btn').addEventListener('click', () => {
    const locationInfo = document.getElementById('location-info');
    locationInfo.textContent = 'Fetching location...';

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                locationInfo.textContent = `Latitude: ${latitude}, Longitude: ${longitude}`;
            },
            (error) => {
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        locationInfo.textContent = "User denied the request for Geolocation.";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        locationInfo.textContent = "Location information is unavailable.";
                        break;
                    case error.TIMEOUT:
                        locationInfo.textContent = "The request to get user location timed out.";
                        break;
                    case error.UNKNOWN_ERROR:
                        locationInfo.textContent = "An unknown error occurred.";
                        break;
                }
            }
        );
    } else {
        locationInfo.textContent = "Geolocation is not supported by this browser.";
    }
});