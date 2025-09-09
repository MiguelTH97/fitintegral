export interface Ejercicio {
  id: number;           // Suponiendo que cada ejercicio tiene un ID único
  nombre: string;       // Nombre del ejercicio
  tipo: string;         // Tipo de ejercicio (ej. 'Fuerza', 'Cardio', etc.)
  imagen: string;       // URL de la imagen del ejercicio
  informacion: string;  // Descripción del ejercicio
}
