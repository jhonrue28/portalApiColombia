const proceso=document.getElementById("proceso");
const contenedores=document.getElementById("contenedores");

function cargarDatos(){
    proceso.innerHTML="Cargando datos...";
    fetch("https://api-colombia.com/api/v1/Department")
    .then(response=>response.json())
    .then(data=>{
        proceso.innerHTML="";
        data.forEach(departamento => {
            const contenedor=document.createElement("div");
            contenedor.classList.add("contenedor");
            contenedor.innerHTML=`
                <h3>${departamento.name}</h3>
                <p>Región: ${departamento.region}</p>
                <p>Descripción: ${departamento.description}</p>
                <p>superficie: ${departamento.surface} km²</p>
                <p>Población: ${departamento.population}</p>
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