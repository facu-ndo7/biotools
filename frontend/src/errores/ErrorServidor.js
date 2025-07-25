class ErrorServidor extends Error {
    constructor(mensaje, status, detalles) {
        super(mensaje);
        this.name = "ErrorServidor";
        this.status = status;
        this.details = detalles;
    }
}

export default ErrorServidor;