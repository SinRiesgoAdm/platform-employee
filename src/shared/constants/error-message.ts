export const API_ERROR_MESSAGES: Record<string, string> = {
    EMPLOYEE_NOT_FOUND: 'El empleado solicitado no existe en el sistema.',
    EMPLOYEE_WITHOUT_EPS: 'El empleado no tiene una EPS asignada.',
    ACCESS_CODE_REQUIRED: 'Escribe tu código de acceso de 6 números.',
    ACCESS_CODE_INVALID: 'El código de acceso no es correcto.',
    ACCESS_CODE_NOT_SET:
        'Tu empresa aún no te ha asignado un código. Toca «Olvidé mi código» para solicitarlo.',
    ACCESS_CODE_LOCKED:
        'Demasiados intentos fallidos. Espera unos minutos o pide un código nuevo.',
    ACCESS_CODE_MISMATCH: 'Los dos códigos no coinciden.',
    ACCESS_CODE_WEAK:
        'Elige otro código: ese es fácil de adivinar o es el anterior.',
    DATABASE_ERROR: 'Ocurrió un error al procesar los datos.',
    INTERNAL_SERVER_ERROR: 'Error interno en el servidor. Intente más tarde.',
    TOKEN_EXPIRED: 'Su sesión ha expirado. Por favor, ingrese de nuevo.',
    TOKEN_INVALID: 'Sesión no válida.',
    UNAUTHORIZED: 'No tiene permisos para realizar esta acción.',
    STORAGE_ERROR: 'Error al procesar o almacenar el archivo.',
    INVALID_FILE: 'El archivo proporcionado no es válido.',
    INVALID_DEVICE:
        'No se pudo registrar este dispositivo para notificaciones.',
    DOCUMENT_NOT_FOUND: 'El documento no existe o no te pertenece.',
    DOCUMENT_ALREADY_SIGNED: 'Este documento ya está firmado.',
    ACTA_CLOSED: 'El acta ya está cerrada: solo se puede descargar.',
    EMPLOYEE_WITHOUT_SIGNATURE:
        'Primero registra tu firma en «Mis documentos».',
    LARAVEL_ERROR:
        'No se pudo procesar el documento. Intenta de nuevo en unos minutos.',
    PUSH_DISABLED:
        'Las notificaciones aún no están habilitadas en el servidor.',
};
