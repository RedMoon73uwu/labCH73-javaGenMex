

function randomNumColor(min, max){
    
    //return Math.random() * (max - min) + min; (usaría este, pero al usar esta linea el num. aleatorio sale con muchos decimales)

    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random()*(max - min) + min)

}



function clickMiName(){
    NumColor = randomNumColor(1,4);
console.log("Numero aleatorio del 1 al 3: " + NumColor);
console.log("\nSimbologia\n\n1: rojo\n2: verde\n3: azul")

if (NumColor==1){
    document.getElementById("nombre").style.color = "red";
    console.log("mi nombre cambiado a: red");
}

if (NumColor==2){
    document.getElementById("nombre").style.color = "green";
    console.log("mi nombre cambiado a: green");
}

if (NumColor==3){
    document.getElementById("nombre").style.color = "blue";
    console.log("mi nombre cambiado a: blue");
}
}

function OMORINotSucumb(){
    console.log("Close... your eyes you will be soon...\n ichi, ni , san, shi, go fooouth\nhome to ni honto ni netai\n dakademo wa to tekinai\n\n O Y A S U M I\nO Y A S U M I\nO Y A S U M I\n OYASUMI oh OYASUMI \n close your eyes & you will leave this dream\n oyasumi oh oyasumi\n I know that is hard to do... ");
    alert("OMORI WILL NOT SUCUMB \n\n ¿Deseas rendirte?");
}
