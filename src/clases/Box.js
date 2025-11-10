class Box {
    #row;
    #col;
    #color;
    #free;
    #open;
    #element;

    constructor(row, col, color, free = true, open = false) {
        this.#row = row;
        this.#col = col;
        this.#color = color;
        this.#free = free;
        this.#open = open;
    }

    get row() {
        return this.#row;
    }

    get col() {
        return this.#col;
    }

    get color() {
        return this.#color;
    }

    get open() {
        return this.#open;
    }

    get free() {
        return this.#free;
    }
 
    set element(element){
        this.#element = element;
    }

    set free(newValue) {
        this.#free = newValue;
    }

    addEventClick() {
        if (this.#element) {
            this.#element.addEventListener("click", (e) => {
                if (!this.#open) {
                    this.#element.style.backgroundColor = this.#color;
                    this.#open = true;
                    console.log("Has hecho click en una carta");
                } 
                return false;
            })
        }
    }

    resetColor() {
        this.#element.style.backgroundColor = "black";
        this.#open = false;
    }

  
}

export default Box;