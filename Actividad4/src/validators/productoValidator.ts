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
        return { valid: false, error: "El nombre del producto debe tener al menos 3 caracteres." };
    }
    return { valid: true, value: nombre.trim() };
}

export function validatePrecio(precio: any): ValidationResult<number> {
    const num = Number(precio);
    if (isNaN(num) || num < 0 || !isFinite(num)) {
        return { valid: false, error: "El precio debe ser un número positivo." };
    }
    return { valid: true, value: num };
}

export function validateStock(stock: any): ValidationResult<number> {
    const num = Number(stock);
    if (isNaN(num) || !Number.isInteger(num) || num < 0) {
        return { valid: false, error: "El stock debe ser un número entero mayor o igual a 0." };
    }
    return { valid: true, value: num };
}

export function validateCategoria(categoria: any): ValidationResult<number> {
    const num = Number(categoria);
    if (isNaN(num) || ![1, 2, 3, 4].includes(num)) {
        return { valid: false, error: "La categoría debe ser 1 (Hogar), 2 (Comida), 3 (Electrónico) o 4 (Otro)." };
    }
    return { valid: true, value: num };
}

export function validateDescuento(descuento: any): ValidationResult<number> {
    const num = Number(descuento);
    if (isNaN(num) || num < 0 || num > 100 || !isFinite(num)) {
        return { valid: false, error: "El descuento debe ser un número entre 0 y 100." };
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
