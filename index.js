import { TABLALISTA } from "./adat.js"
import Tabla from "./Tabla.js"

const szuloElem = document.querySelector(".jatek")
const cellaElem = document.querySelector(".cella")

let lepes=0;

new Tabla(TABLALISTA,szuloElem);

window.addEventListener("katt", function(event){
    if (lepes%2==0) {
        TABLALISTA[event.detail]="X"
        new Tabla(TABLALISTA,szuloElem)
        lepes++;
    }else{
        TABLALISTA[event.detail]="O"
        new Tabla(TABLALISTA,szuloElem)
        lepes++;
    }
})