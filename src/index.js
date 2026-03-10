"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
class Prestamo {
    rl;
    nombre = "";
    fechadeNacimiento = "";
    estadoFamiliar = "";
    sueldo = 0;
    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }
    iniciar() {
        this.Nombre();
    }
    Nombre() {
        this.rl.question("Ingrese el nombre: ", (respuesta) => {
            this.nombre = respuesta;
            this.FechadeNacimiento();
        });
    }
    FechadeNacimiento() {
        this.rl.question("Fecha de nacimiento: ", (respuesta) => {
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
    EstadoFamiliar() {
        this.rl.question("Estado familiar (soltero, casado, acompañado, viudo): ", (respuesta) => {
            this.estadoFamiliar = respuesta.toLowerCase();
            this.Sueldo();
        });
    }
    Sueldo() {
        this.rl.question("Ingrese el sueldo: ", (respuesta) => {
            this.sueldo = Number(respuesta);
            this.evaluaciondePrestamo();
            this.cerrar();
        });
    }
    parseDate(input) {
        if (!input)
            return null;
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
            if (month < 1 || month > 12)
                return null;
            const date = new Date(year, month - 1, day);
            if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
                return null;
            }
            return date;
        }
        const fallback = new Date(input);
        return isNaN(fallback.getTime()) ? null : fallback;
    }
    calcularEdad() {
        const hoy = new Date();
        const nacimiento = this.parseDate(this.fechadeNacimiento);
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes == 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }
        return edad;
    }
    evaluaciondePrestamo() {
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
        }
        else {
            console.log("No aplica para el préstamo según las condiciones.");
        }
    }
    cerrar() {
        this.rl.close();
    }
}
const app = new Prestamo();
app.iniciar();
//# sourceMappingURL=index.js.map