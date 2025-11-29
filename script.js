function mostrarDatos() {
    nombre = document.getElementById("cajaNombre").value;
    apellido = document.getElementById("cajaApellido").value;
    contra = document.getElementById("cajaContrasena").value;
    area = document.getElementById("cajaArea").value;
    fecha = document.getElementById("cajaFecha").value;

    console.log("El Nombre es: " +nombre);
    console.log("El Apellido es: " +apellido);
    console.log("La Contrasena es: " +contra);
    console.log("El Area de interes es: " +area);
    console.log("La Fecha de nacimiento es: " +fecha);
}

btnEnviar = document.getElementById("btnEnv");
btnEnviar.addEventListener("click", mostrarDatos)