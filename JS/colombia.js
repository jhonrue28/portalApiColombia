const proceso = document.getElementById("proceso");
const contenedores = document.getElementById("contenedores");

function cargarDatos() {
    proceso.innerHTML = "Cargando datos...";  
    fetch("https://api-colombia.com/api/v1/Country/Colombia")        
        .then(response => response.json())
        .then(data => {
            proceso.innerHTML = "";
            const contenedor = document.createElement("div");
            contenedor.classList.add("contenedor");
            contenedor.innerHTML = `
                <h1>${data.name}</h1>
                <h2>Bandera</h2>
                <img src="${data.flags[1]}" width="300" alt="Bandera de ${data.name}">
                <p>${data.description}</p>

                <h2>Información general</h2>
                <p><strong>Capital:</strong> ${data.stateCapital}</p>
                <p><strong>Población:</strong> ${data.population.toLocaleString()}</p>
                <p><strong>Superficie:</strong> ${data.surface} km²</p>

                <h2>Cultura y sistema</h2>
                <p><strong>Idiomas:</strong> ${data.languages.join(", ")}</p>
                <p><strong>Moneda:</strong> ${data.currency} (${data.currencySymbol})</p>
                <p><strong>Zona horaria:</strong> ${data.timeZone}</p>

                <h2>Datos técnicos</h2>
                <p><strong>Dominio:</strong> ${data.internetDomain}</p>
                <p><strong>Prefijo telefónico:</strong> ${data.phonePrefix}</p>
                <p><strong>Código ISO:</strong> ${data.isoCode}</p>

                <h2>Ubicación</h2>
                <p><strong>Región:</strong> ${data.region}</p>
                <p><strong>Subregión:</strong> ${data.subRegion}</p>
                <p><strong>Fronteras:</strong> ${data.borders.join(", ")}</p>

                
            `;
            contenedores.appendChild(contenedor);
        })
        .catch(error => {
            proceso.innerHTML = "Error al cargar los datos.";
            console.error(error);
        });
}

cargarDatos();