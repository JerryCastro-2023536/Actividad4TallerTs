export interface ValidationResult<T> {
    valid: boolean;
    value?: T;
    error?: string;
}

export function validateId(id: any): ValidationResult<number> {
    const num = Number(id);
    if (isNaN(num) || !Number.isInteger(num) || num <= 0) {
        return { valid: false, error: "El ID debe ser un número entero positivo mayor a 0." };
    }
    return { valid: true, value: num };
}

export function validateNombre(nombre: any): ValidationResult<string> {
    if (typeof nombre !== "string" || nombre.trim().length < 3) {
        return { valid: false, error: "El nombre debe tener al menos 3 caracteres." };
    }
    return { valid: true, value: nombre.trim() };
}

export function validateEdad(edad: any): ValidationResult<number> {
    const num = Number(edad);
    if (isNaN(num) || !Number.isInteger(num) || num < 1 || num > 120) {
        return { valid: false, error: "La edad debe ser un número entero entre 1 y 120 años." };
    }
    return { valid: true, value: num };
}

export function validateDpi(dpi: any): ValidationResult<number> {
    const num = Number(dpi);
    if (isNaN(num) || !Number.isInteger(num) || num < 1000000000000 || num > 9999999999999) {
        return { valid: false, error: "El DPI debe ser un número entero de exactamente 13 dígitos." };
    }
    return { valid: true, value: num };
}

export function validateCorreo(correo: any): ValidationResult<string> {
    if (typeof correo !== "string") {
        return { valid: false, error: "El correo debe ser una cadena de texto." };
    }
    const cleanCorreo = correo.trim().toLowerCase();
    
    // Check general email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanCorreo)) {
        return { valid: false, error: "El formato del correo electrónico no es válido." };
    }

    // Check allowed domains: @gmail, @outlook, @yahoo (including their TLDs like .com, .es, .com.gt)
    const domainRegex = /@(gmail|outlook|yahoo)\.[a-z]{2,6}(\.[a-z]{2,6})?$/;
    if (!domainRegex.test(cleanCorreo)) {
        return { valid: false, error: "Solo se permiten correos de los dominios @gmail, @outlook y @yahoo." };
    }

    return { valid: true, value: cleanCorreo };
}

export function validateTelefono(telefono: any): ValidationResult<number> {
    const num = Number(telefono);
    if (isNaN(num) || !Number.isInteger(num) || num < 10000000 || num > 99999999) {
        return { valid: false, error: "El teléfono debe ser un número entero de exactamente 8 dígitos." };
    }
    return { valid: true, value: num };
}

export function validateTipo(tipo: any): ValidationResult<number> {
    const num = Number(tipo);
    if (isNaN(num) || ![1, 2, 3].includes(num)) {
        return { valid: false, error: "El tipo de cliente debe ser 1 (Inicial), 2 (Frecuente) o 3 (Fiel)." };
    }
    return { valid: true, value: num };
}

export function validateEstado(estado: any): ValidationResult<number> {
    const num = Number(estado);
    if (isNaN(num) || ![1, 2].includes(num)) {
        return { valid: false, error: "El estado debe ser 1 (Activo) o 2 (Inactivo)." };
    }
    return { valid: true, value: num };
}
