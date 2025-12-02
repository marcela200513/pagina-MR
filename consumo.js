//pasos para consumir desde el fontEnd

//1. Paso: construir o declarar la direccion del servidor 
//el cliente o fontend se comunica con el back o servidor
//2. construir la conexion hacia el API que llamamos peticion
//3. Implementar la conexion

export async function consumirAPI(datos) {
    let url="localhost:8080/registro"
    let peticion={
        method:"POST"
        body:JSON.stringify(datos)
    } //JSON
    let respuesta=await fetch(url,peticion)
    return await respuesta.json()
}