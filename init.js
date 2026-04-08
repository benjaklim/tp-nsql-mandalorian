const Redis = require('ioredis');
const redis = new Redis();

const capitulos = [
    { id: 1, titulo: "El mandaloriano", temp: 1 }, { id: 2, titulo: "El niño", temp: 1 },
    { id: 3, titulo: "El pecado", temp: 1 }, { id: 4, titulo: "Santuario", temp: 1 },
    { id: 5, titulo: "El pistolero", temp: 1 }, { id: 6, titulo: "El prisionero", temp: 1 },
    { id: 7, titulo: "El ajuste de cuentas", temp: 1 }, { id: 8, titulo: "Redención", temp: 1 },
    { id: 9, titulo: "El mariscal", temp: 2 }, { id: 10, titulo: "La pasajera", temp: 2 },
    { id: 11, titulo: "La heredera", temp: 2 }, { id: 12, titulo: "El asedio", temp: 2 },
    { id: 13, titulo: "La Jedi", temp: 2 }, { id: 14, titulo: "La tragedia", temp: 2 },
    { id: 15, titulo: "El creyente", temp: 2 }, { id: 16, titulo: "El rescate", temp: 2 },
    { id: 17, titulo: "El apóstata", temp: 3 }, { id: 18, titulo: "Las minas de Mandalore", temp: 3 },
    { id: 19, titulo: "El converso", temp: 3 }, { id: 20, titulo: "El huérfano", temp: 3 },
    { id: 21, titulo: "El pirata", temp: 3 }, { id: 22, titulo: "Pistoleros a sueldo", temp: 3 },
    { id: 23, titulo: "Los espías", temp: 3 }, { id: 24, titulo: "El regreso", temp: 3 }
];

async function cargar() {
    for (const cap of capitulos) {
        await redis.hset(`info:capitulo:${cap.id}`, {
            titulo: cap.titulo,
            temporada: cap.temp
        });
    }
    console.log("¡Capítulos cargados en Redis!");
    process.exit();
}

cargar();