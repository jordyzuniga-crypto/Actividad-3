const fs = require('fs');
const os = require('os');

fs.writeFileSync('nota1.txt', 'Los módulos son unidades de código reutilizables');
fs.writeFileSync('nota2.txt', 'que permiten organizar y encapsular funcionalidades en archivos separados');


const nota1 = fs.readFileSync('nota1.txt', 'utf-8');
const nota2 = fs.readFileSync('nota2.txt', 'utf-8');

const frase = (nota1 + " " + nota2).toUpperCase();

fs.writeFileSync('frase.txt', frase);



const datos = {
  cpu: os.cpus()[0].model,
  plataforma: os.platform(),
  arquitectura: os.arch()
};


console.log('Datos del sistema:');
console.log(datos);


fs.writeFileSync('sistema.json', JSON.stringify(datos, null, 2));


const datosLeidos = JSON.parse(fs.readFileSync('sistema.json', 'utf-8'));


console.table([datosLeidos]);
