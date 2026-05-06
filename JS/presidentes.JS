const proceso=document.getElementById("proceso");
const contenedores=document.getElementById("contenedores");

function cargarDatos(){
    proceso.innerHTML="Cargando datos...";
    fetch("https://api-colombia.com/api/v1/President")
    .then(response=>response.json())
    .then(data=>{
        proceso.innerHTML="";
        data.sort((a, b) => new Date(a.startPeriodDate) - new Date(b.startPeriodDate));
        data.forEach(presidente => {
            const contenedor=document.createElement("div");
            contenedor.classList.add("contenedor");
            contenedor.innerHTML=`
                <h3>${presidente.name}</h3>
                <img src="${presidente.image}" alt="Foto de ${presidente.name}">
                <p>Inicio de mandato: ${presidente.startPeriodDate}</p>
                <p>Fin de mandato: ${presidente.endPeriodDate}</p>
                <p>Partido político: ${presidente.politicalParty}</p>
            `;
            contenedores.appendChild(contenedor);
        });
    })
    .catch(error=>{
        proceso.innerHTML="Error al cargar los datos.";
        console.error(error);
    });
}

cargarDatos();