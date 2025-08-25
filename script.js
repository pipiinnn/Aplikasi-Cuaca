// Ganti dengan API Key yang sudah Anda dapatkan dari OpenWeatherMap
const apiKey = '5a888b46dcfd3055323dfd7c7a67ab24';

// Memilih elemen-elemen dari HTML
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfoDiv = document.getElementById('weatherInfo');

// Menambahkan event listener ke tombol 'Cari'
searchBtn.addEventListener('click', () => {
    const cityName = cityInput.value.trim(); // Mengambil nama kota dari input
    if (cityName) {
        getWeather(cityName);
    } else {
        alert('Silakan masukkan nama kota.');
    }
});

// Fungsi untuk mengambil data cuaca dari API
async function getWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

    try {
        // Menampilkan pesan loading
        weatherInfoDiv.innerHTML = '<p>Memuat data...</p>';

        const response = await fetch(apiUrl);

        // Jika respons tidak sukses (misal: kota tidak ditemukan)
        if (!response.ok) {
            throw new Error('Kota tidak ditemukan.');
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        // Menampilkan pesan error jika terjadi masalah
        weatherInfoDiv.innerHTML = `<p style="color: red;">${error.message}</p>`;
    }
}

// Fungsi untuk menampilkan data cuaca ke halaman
function displayWeather(data) {
    const { name, main, weather, wind } = data;
    const temperature = main.temp;
    const description = weather[0].description;
    const humidity = main.humidity;
    const windSpeed = wind.speed;
    const iconCode = weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // Membuat HTML untuk ditampilkan
    const weatherHTML = `
        <img src="${iconUrl}" alt="Ikon Cuaca">
        <h2>${name}</h2>
        <p class="temperature">${Math.round(temperature)}°C</p>
        <p><strong>Kondisi:</strong> ${description}</p>
        <p><strong>Kelembapan:</strong> ${humidity}%</p>
        <p><strong>Kecepatan Angin:</strong> ${windSpeed} m/s</p>
    `;

    // Memasukkan HTML ke dalam div weatherInfo
    weatherInfoDiv.innerHTML = weatherHTML;
}