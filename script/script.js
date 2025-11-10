let productos = [
    {
        id: 1,
        nombre: "Fideos",
        precio: 5000
    },
    {
        id: 2,
        nombre: "Galletitas",
        precio: 10000
    },
    {
        id: 3,
        nombre: "Leche",
        precio: 15000
    },
    {
        id: 4,
        nombre: "Yerba",
        precio: 5000
    },
    {
        id: 5,
        nombre: "Azucar",
        precio: 10000
    },
    {
        id: 6,
        nombre: "Cereales",
        precio: 15000
    },
    {
        id: 7,
        nombre: "Detergente",
        precio: 5000
    },
    {
        id: 8,
        nombre: "Yogurt",
        precio: 10000
    },
    {
        id: 9,
        nombre: "Edulcorante",
        precio: 15000
    }
];

let carrito = [];
continuar = true;

do {
    let eleccion = prompt(`Bienvenido/a a nuestra Tienda Online: Elija una opción:
        1- Fideos
        2- Galletitas
        3- Leche
        4- Yerba
        5- Azucar
        6- Cereales
        7- Detergente
        8- Yogurt
        9- Edulcorante
        10- Salir`);

    switch (eleccion) {
        case "1":
            carrito.push(productos[0]);
            console.log(carrito);
            break;
        case "2":
            carrito.push(productos[1]);
            console.log(carrito);
            break;
        case "3":
            carrito.push(productos[2]);
            console.log(carrito);
            break;
        case "4":
            carrito.push(productos[0]);
            console.log(carrito);
            break;
        case "5":
            carrito.push(productos[1]);
            console.log(carrito);
            break;
        case "6":
            carrito.push(productos[2]);
            console.log(carrito);
            break;
        case "7":
            carrito.push(productos[0]);
            console.log(carrito);
            break;
        case "8":
            carrito.push(productos[1]);
            console.log(carrito);
            break;
        case "9":
            carrito.push(productos[2]);
            console.log(carrito);
            break;
        case "10":
            continuar = false;
            console.log(carrito);
            break;
        default:
            console.log("Producto no valido");

            break;
    }

    for (const prod of productos) {
       console.log(prod)
    }

    


} while (continuar);
