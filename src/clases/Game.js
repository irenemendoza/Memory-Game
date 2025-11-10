import Box from './Box';
import { shuffle } from '../utils/utils';
import Timer from './Timer';

class Game{
    #rows;
    #cols;
    #idElement;
    element;
    #boxes;
    timer;

    constructor(rows, cols, idElement = "game") {
        this.#rows = rows;
        this.#cols = cols;
        this.#idElement = idElement;
        this.element = document.getElementById(idElement);
        this.#boxes = [];
        this.createBoxes();
        this.paintBoxes();
        this.checkOpenBoxes();
        this.element.addEventListener("click", () => {
            this.checkOpenBoxes();
        });
        this.initTimer();
        
    }

    static getRowsCols() {
        let rows;
        let cols;
        if (localStorage.getItem("rows") !== null && localStorage.getItem("cols") !== null) {
            rows = parseInt(localStorage.getItem("rows"));
            cols = parseInt(localStorage.getItem("cols"));
        } else {
            rows = parseInt(prompt("Elige el número de filas:"));
            cols = parseInt(prompt("Elige el número de columnas:"));
            while (rows*cols % 2 !== 0){
                alert("La combinación de filas y columnas no está dando un número par")
                rows = parseInt(prompt("Elige el número de filas:"));
                cols = parseInt(prompt("Elige el número de columnas:"));
            }
            localStorage.setItem("rows", rows);
            localStorage.setItem("cols", cols);

        }
        
        return {
            "rows": rows,
            "cols": cols,
        }
    }

    static resetGame() {
        localStorage.removeItem("rows");
        localStorage.removeItem("cols");
        localStorage.removeItem("boxes");
        localStorage.removeItem("timer");
        location.reload();
    }

    get rows() {
        return this.#rows;
    }

    get cols() {
        return this.#cols;
    }

   
 

    createRandomColors() {
        let colores = [];
        for (let index = 0; index < (this.#rows * this.#cols)/2; index++){
            let red = Math.floor(Math.random() * 256);
            let green = Math.floor(Math.random() * 256);
            let blue = Math.floor(Math.random() * 256);
            let color = `rgb(${red}, ${green}, ${blue})`;
            colores.push(color);
        }
        colores = [...colores, ...colores];
        shuffle(colores);
        return colores;

    }
    createBoxes() { 
        this.#boxes = [];
        if (localStorage.getItem("boxes") !== null) {
            let boxesFromLocalStorage = JSON.parse(localStorage.getItem("boxes"));
            boxesFromLocalStorage.map(box => {
                let newBox = new Box(box.row, box.col, box.color, box.free, box.open);
                this.#boxes.push(newBox); 
            });
        } else {
            let colores = this.createRandomColors();
            for (let row = 0; row < this.#rows; row++){
                for (let col = 0; col < this.#cols; col++){
                    let color = colores.shift();
                    let box = new Box(row, col, color);
                    this.#boxes.push(box);              
                }
            }
            this.boxesToLocalStorage();
        }    
    }

    boxesToLocalStorage() {
        let boxesToLocalStorage = this.#boxes.map(box => {
            return {
                "row": box.row,
                "col": box.col,
                "color": box.color,
                "free": box.free,
                "open": box.open
            }
        });
        
        // Añadir los datos a localStorage

        localStorage.setItem("boxes", JSON.stringify(boxesToLocalStorage));
    
    } 

    paintBoxes() {
        let header = document.createElement("header");
        header.setAttribute("id", "boxHeader");
        this.element.appendChild(header);
        let boxContainer = document.createElement("div");
        boxContainer.setAttribute("id", "boxContainer");
        this.element.appendChild(boxContainer);
        this.setCSSTemplate();
        this.#boxes.map((box) => {
            let newBoxDiv = document.createElement("div");
            newBoxDiv.classList.add("box");
            newBoxDiv.dataset.col = box.col;
            newBoxDiv.dataset.row = box.row;
            newBoxDiv.dataset.backgroundColor = box.color;
            if (!box.free || box.open){
                newBoxDiv.style.backgroundColor = box.color;
            };
            box.element = newBoxDiv;
            box.addEventClick();
            boxContainer.appendChild(newBoxDiv);
        });
    }

       

    setCSSTemplate() {
        let boxContainer = document.getElementById("boxContainer");
        boxContainer.style.gridTemplateRows = `repeat(${this.rows}, 1fr)`;
        boxContainer.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
    }

    initTimer() {
        let timerContainer = document.createElement("h2");
        timerContainer.setAttribute("id", "timerContainer");
        timerContainer.innerHTML = '<span id=timer>00:00:00</span>';
        let boxHeader = document.getElementById("boxHeader");
        boxHeader.appendChild(timerContainer);
        this.timer = new Timer();
        this.timer.start();
    }
   

    checkOpenBoxes() {
        let nOpenBoxes = this.#boxes.filter((box) => box.open && box.free);
        if (nOpenBoxes.length == 2) {
            if (nOpenBoxes[0].color === nOpenBoxes[1].color) {
                nOpenBoxes.map((box) => {
                    box.free = false;
            });
            this.boxesToLocalStorage();
            } else {
                setTimeout(() => {
                    nOpenBoxes.map((box) => {
                        box.free = true;
                        box.resetColor();
                    })
                }, 500);
            }
        } else {
            this.boxesToLocalStorage();
        }
        
        this.checkGameEnd();
        
    }

    checkGameEnd() {
        let freeBox = this.#boxes.filter((box) => box.free);

        if (freeBox.length === 0) {
            setTimeout(() => {
                this.timer.stop();
                alert("El juego ha terminado");
            }, 200)
        }
        
    }
}

export default Game;