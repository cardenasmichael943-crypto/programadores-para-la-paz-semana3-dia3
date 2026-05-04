let semanasDeSeguimiento = 1
const totalSemanas = 6
let propuestasAtendidas = 0

console.log("Seguimiento comunitario")

while (semanasDeSeguimiento <= totalSemanas) {
    console.log("Semana de seguimiento número:", semanasDeSeguimiento)
    propuestasAtendidas = propuestasAtendidas + 2
    console.log("Propuestas atendidas:", propuestasAtendidas)
    semanasDeSeguimiento = semanasDeSeguimiento + 1
}

console.log("Proceso de seguimiento comunitario finalizado.")
console.log("total de semanas de seguimiento:", totalSemanas)
console.log("total de propuestas atendidas:", propuestasAtendidas)
