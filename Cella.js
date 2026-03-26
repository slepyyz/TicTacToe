export default class Cella {
    #adat="";
    #index=0;
    constructor(adat, index, szuloElem) {
        this.#adat = adat;
        this.#index = index;
        this.szuloElem = szuloElem;
        this.megjelenit();
        this.esemenykezelo();
    }

    esemenykezelo() {
        const divElem = document.querySelector(".cella:last-child");
        divElem.addEventListener("click", (event) => {
            console.log("event.target", event.target);
            console.log("this", this);
            this.sajatesemeny();
        });
    }

    sajatesemeny() {
        const e = new CustomEvent("katt", { detail: this.#index });
        window.dispatchEvent(e);
    }

    megjelenit(){
        let kod = `<div class="cella">
                    ${this.#adat}
                    </div>`;
        this.szuloElem.insertAdjacentHTML("beforeend",kod)
    }
}
