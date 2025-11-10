class Timer {
    min;
    sec;
    ms;
    count;
    malt;
    salt;
    msalt;
    idElement;

    constructor(idElement = "timer") {
        console.log("Creamos un Timer");
        this.idElement = idElement;

        if (localStorage.getItem("timer") !== null) {
            let dataTimeFromLocalStorage = JSON.parse(localStorage.getItem("timer"));
            this.min = parseInt(dataTimeFromLocalStorage.min);
            this.sec = parseInt(dataTimeFromLocalStorage.sec);
            this.ms = parseInt(dataTimeFromLocalStorage.ms);
        } else {
            this.min = 0;
            this.sec = 0;
            this.ms = 0;
        }
        
    }

    start() {
        this.count = setInterval(() => {
            if (this.ms == 100) {
                this.ms = 0;
                if (this.sec == 60) {
                    this.sec = 0;
                    this.min++;
                } else {
                    this.sec++;
                    if (this.sec % 5 == 0){
                        localStorage.setItem("timer", JSON.stringify({
                            "min": this.min,
                            "sec": this.sec,
                            "ms": this.ms
                        }));
                    }
                }
            } else {
                this.ms++;
            }
               
            this.malt = this.pad(this.min);
            this.salt = this.pad(this.sec);
            this.msalt = this.pad(this.ms);

            this.update(this.malt + ":" + this.salt + ":" + this.msalt);
        })
    }

    stop() {
        clearInterval(this.count);
    }

    update(txt) {
        let temp = document.getElementById(this.idElement);
        temp.firstChild.nodeValue = txt;
    }

    pad(time){
        let temp;
        if (time < 10) {
            temp = "0" + time;
        } else {
            temp = time;
        }
        return temp;
    }
}

export default Timer;
