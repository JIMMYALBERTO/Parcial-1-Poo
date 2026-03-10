import * as readline from "readline";

class Prestamo {

    private rl: readline.Interface;
    private nombre: string = "";
    private fechadeNacimiento: string = "";
    private estadoFamiliar: string = "";
    private sueldo: number = 0;

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    iniciar(): void {
        this.Nombre();
    }

    Nombre(): void {
        this.rl.question("Ingrese el nombre: ", (respuesta: string) => {
            this.nombre = respuesta;
            this.FechadeNacimiento();
        });
    }

    FechadeNacimiento(): void {
        this.rl.question("Fecha de nacimiento: ", (respuesta: string) => {
            const parsed = this.parseDate(respuesta.trim());
            if (!parsed) {
                console.log('Formato de fecha inválido. Intente DD/MM/YYYY o YYYY-MM-DD');
                this.FechadeNacimiento();
                return;
            }
         
            this.fechadeNacimiento = parsed.toISOString().slice(0, 10);
            this.EstadoFamiliar();
        });
    }

    EstadoFamiliar(): void {
        this.rl.question("Estado familiar (soltero, casado, acompañado, viudo): ", (respuesta: string) => {
            this.estadoFamiliar = respuesta.toLowerCase();
            this.Sueldo();
        });
    }

    Sueldo(): void {
        this.rl.question("Ingrese el sueldo: ", (respuesta: string) => {
            this.sueldo = Number(respuesta);
            this.evaluaciondePrestamo();
            this.cerrar();
        });
    }

    private parseDate(input: string): Date | null {
        if (!input) return null;
       
        const isoMatch = input.match(/^\d{4}-\d{2}-\d{2}$/);
        if (isoMatch) {
            const d = new Date(input);
            return isNaN(d.getTime()) ? null : d;
        }

        const dmyMatch = input.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
        if (dmyMatch) {
            const day = Number(dmyMatch[1]);
            const month = Number(dmyMatch[2]);
            const year = Number(dmyMatch[3]);
            if (month < 1 || month > 12) return null;
            const date = new Date(year, month - 1, day);
            if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
                return null;
            }
            return date;
        }

        const fallback = new Date(input);
        return isNaN(fallback.getTime()) ? null : fallback;
    }

    calcularEdad(): number {
        const hoy = new Date();
        const nacimiento = this.parseDate(this.fechadeNacimiento) as Date;
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();

        if (mes < 0 || (mes == 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }

        return edad;
    }

    evaluaciondePrestamo(): void {

        const edad = this.calcularEdad();
        let prestamo = 0;

        if (this.estadoFamiliar == "soltero" && edad > 22 && this.sueldo >= 450 && this.sueldo <= 600) {
            prestamo = 2000;
        }
        else if (this.estadoFamiliar == "casado" && edad > 32 && this.sueldo >= 601 && this.sueldo <= 1000) {
            prestamo = 3000;
        }
        else if (this.estadoFamiliar == "acompañado" && edad > 22 && this.sueldo >= 400 && this.sueldo <= 600) {
            prestamo = 2500;
        }
        else if (this.estadoFamiliar == "acompañado" && edad > 30 && this.sueldo >= 601 && this.sueldo <= 1000) {
            prestamo = 3500;
        }
        else if (this.estadoFamiliar == "viudo" && edad > 35 && this.sueldo >= 600 && this.sueldo <= 1500) {
            prestamo = 4000;
        }

        console.log("\nResultado:");
        console.log(this.nombre + " , " + this.estadoFamiliar + " de " + edad + " años con un sueldo de $" + this.sueldo.toFixed(2));

        if (prestamo > 0) {
            console.log("Se le otorgar un préstamo de $" + prestamo.toFixed(2));
        } else {
            console.log("No aplica para el préstamo según las condiciones.");
        }
    }

    cerrar(): void {
        this.rl.close();
    }
}

const app = new Prestamo();
app.iniciar();