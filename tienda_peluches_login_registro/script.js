function registrar(){

let usuario=document.getElementById("usuario").value
let password=document.getElementById("password").value

localStorage.setItem("usuario",usuario)
localStorage.setItem("password",password)

alert("Usuario registrado")

window.location="login.html"

}

function login(){

let usuario=document.getElementById("usuarioLogin").value
let password=document.getElementById("passwordLogin").value

let u=localStorage.getItem("usuario")
let p=localStorage.getItem("password")

if(usuario===u && password===p){

window.location="index.html"

}else{

alert("Datos incorrectos")

}

}

function agregarCarrito(nombre,precio,imagen){

let carrito=JSON.parse(localStorage.getItem("carrito"))||[]

carrito.push({nombre,precio,imagen})

localStorage.setItem("carrito",JSON.stringify(carrito))

alert("Producto agregado")

}

function mostrarCarrito(){

let carrito=JSON.parse(localStorage.getItem("carrito"))||[]

let container=document.getElementById("carritoContainer")

if(!container) return

let total=0

container.innerHTML=""

carrito.forEach(p=>{

total+=p.precio

let div=document.createElement("div")

div.className="producto"

div.innerHTML=`

<img src="${p.imagen}">
<h3>${p.nombre}</h3>
<p>$${p.precio}</p>

`

container.appendChild(div)

})

document.getElementById("total").innerText="Total: $"+total

}

function vaciarCarrito(){

localStorage.removeItem("carrito")

location.reload()

}

window.onload=mostrarCarrito