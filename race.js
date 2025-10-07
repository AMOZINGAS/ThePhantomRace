/*
Recibirás un arreglo de enteros que indica el avance de cada corredor:

0: el carril está vacío.

Número positivo: posición del corredor contando desde el inicio del carril.

Número negativo: posición del corredor contando desde el final del carril.

También recibirás la longitud de cada carril.

Cada carril se representa con nieve ~.

Cada corredor se representa con la letra r.

Los carriles se numeran al final con /1, /2, etc.

La vista es isométrica: los carriles inferiores se desplazan a la derecha.

*/

printRace([0, -2, 3, 5, 7], 10);

function printRace(lista, posicion){

    for(let i = 0; i < lista.length; i++){

        let mono = lista.length - i -1;
        for(let a = 0; a < mono; a++){

            process.stdout.write(" ");

        }
        if(lista[i] == 0){

            printTrak(posicion, -1);

        }
        if(lista[i] < 0){

            printTrak(posicion, (posicion+lista[i]));

        }
        if(lista[i] > 0){

            printTrak(posicion, (lista[i]-1));

        }
        process.stdout.write("/" + (i+1));
        console.log("");
    }

}


function printTrak(position, jugador){

    for(let i = 0; i < position; i++){
        if(i == jugador){

            process.stdout.write("r");

        }else{

            process.stdout.write("~");

        }
    }
   

}