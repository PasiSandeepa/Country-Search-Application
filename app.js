document.addEventListener("DOMContentLoaded", function() {

    AOS.init();

    const txtcountry = document.getElementById("txtcountry");
    const btnSearch = document.getElementById("btnSearch");
    const row = document.getElementById("row");

    const API_URL = 'https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,maps';

    // Load all countries
    fetch(API_URL)
        .then(res => res.json())
        .then(data => displayCountries(data))
        .catch(err => console.error("Fetch error:", err));

    // Display countries function
    function displayCountries(data) {
        if(!Array.isArray(data)) {
            console.error("Data is not an array:", data);
            return;
        }

        let body = "";
        data.forEach(element => {
            let capital = element.capital ? element.capital[0] : 'N/A';
            body += `<div class="col">
                <div class="card shadow-sm" data-aos="fade-up" data-aos-duration="3000">
                    <img src="${element.flags.png}" alt="" class="img-fluid">
                    <div class="card-body">
                        <h5>${element.name.common}</h5>
                        <p class="card-text size">
                            Capital: ${capital}<br><br>
                            Region: ${element.region}<br><br>
                            Population: ${element.population.toLocaleString()}
                        </p>
                        <div class="d-flex justify-content-between align-items-center">
                            <a href="${element.maps.googleMaps}" target="_blank">
                                <button class="btn btn-primary">View on Google Maps</button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>`;
        });
        row.innerHTML = body;
        AOS.init();
    }

    // Search function
    function search() {
        const query = txtcountry.value.toLowerCase();
        fetch(API_URL)
            .then(res => res.json())
            .then(data => {
                const filtered = data.filter(el => el.name.common.toLowerCase().includes(query));
                displayCountries(filtered);
            })
            .catch(err => console.error("Fetch error:", err));
    }

    // Button click search
    btnSearch.addEventListener("click", search);

    // Live input search
    txtcountry.addEventListener("input", search);

});
