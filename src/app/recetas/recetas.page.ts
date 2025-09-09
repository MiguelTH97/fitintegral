import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Receta {
   nombre: string;
  descripcion?: string;  // Opcional si la usas en algunas recetas
  tiempo?: string;       // Opcional para que no obligue
  porciones?: string;    // Opcional
  calorias?: number;     // Opcional
  ingredientes: string[];
  preparacion: string;
  tips: string;
}

@Component({
  selector: 'app-recetas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recetas.page.html',
  styleUrls: ['./recetas.page.css']
})
export class RecetasPage {

  tipoReceta: 'subir' | 'bajar' = 'subir';

  recetas: { subir: Receta[]; bajar: Receta[] } = {
    subir: [
      {
        nombre: 'Batido de proteínas con avena',
        descripcion: 'Bebida rica en proteínas y carbohidratos para aumentar masa muscular.',
        ingredientes: [
          '1 plátano maduro',
          '1 taza de leche entera',
          '1 scoop de proteína en polvo',
          '3 cucharadas de avena',
          '1 cucharada de mantequilla de maní'
        ],
        preparacion: 'Coloca todos los ingredientes en la licuadora y mezcla hasta obtener una textura cremosa.',
        tips: 'Tómalo justo después del entrenamiento para maximizar la recuperación.'
      },
      {
        nombre: 'Pasta con pollo y verduras',
        descripcion: 'Comida completa con proteínas, carbohidratos y micronutrientes.',
        ingredientes: [
          '200g de pasta integral',
          '150g de pechuga de pollo',
          'Aceite de oliva',
          'Verduras variadas (brócoli, zanahoria, pimentón)',
          'Sal y especias al gusto'
        ],
        preparacion: 'Cocer la pasta, saltear el pollo y verduras, luego mezclar todo en una sartén con aceite.',
        tips: 'Ideal para el almuerzo después de entrenar.'
      },
      {
        nombre: 'Arroz con lentejas y huevo',
        descripcion: 'Platillo energético y alto en proteínas vegetales.',
        ingredientes: [
          '1 taza de arroz integral',
          '1/2 taza de lentejas cocidas',
          '2 huevos',
          'Aceite de oliva y sal'
        ],
        preparacion: 'Cocer el arroz y las lentejas. Freír los huevos y servir juntos.',
        tips: 'Agrega aguacate para subir calorías.'
      },
      {
        nombre: 'Sandwich de atún y aguacate',
        descripcion: 'Desayuno o merienda rica en grasas saludables.',
        ingredientes: [
          '2 rebanadas de pan integral',
          '1 lata de atún en aceite',
          '1/2 aguacate maduro',
          'Lechuga y tomate'
        ],
        preparacion: 'Tritura el aguacate, mezcla con atún y coloca en el pan con verduras.',
        tips: 'Acompaña con un batido de frutas para más calorías.'
      },
      {
        nombre: 'Tortilla de espinaca y queso',
        descripcion: 'Desayuno proteico para empezar el día.',
        ingredientes: [
          '3 huevos',
          '50g de queso rallado',
          'Un puñado de espinaca fresca',
          'Aceite de oliva'
        ],
        preparacion: 'Bate los huevos, añade espinaca y queso, cocina en sartén con aceite.',
        tips: 'Acompaña con pan integral y jugo natural.'
      },
      {
        nombre: 'Pechuga de pavo con puré de papa',
        descripcion: 'Comida balanceada con proteínas magras.',
        ingredientes: [
          '150g de pechuga de pavo',
          '2 papas grandes',
          'Mantequilla y leche',
          'Sal y pimienta'
        ],
        preparacion: 'Cocer las papas, triturar con mantequilla y leche; asar el pavo y servir.',
        tips: 'Añade verduras al vapor para más micronutrientes.'
      },
      {
        nombre: 'Guiso de garbanzos con arroz',
        descripcion: 'Receta vegetariana rica en carbohidratos y proteínas.',
        ingredientes: [
          '1 taza de garbanzos cocidos',
          '1 taza de arroz integral',
          'Verduras (zanahoria, pimentón, calabacín)',
          'Aceite de oliva y especias'
        ],
        preparacion: 'Cocinar todos los ingredientes en sartén con aceite y especias.',
        tips: 'Ideal para comidas principales.'
      },
      {
        nombre: 'Panqueques de avena y plátano',
        descripcion: 'Perfectos para desayuno o merienda.',
        ingredientes: [
          '1 plátano maduro',
          '2 huevos',
          '3 cucharadas de avena',
          'Miel para acompañar'
        ],
        preparacion: 'Mezclar plátano, huevos y avena, cocinar en sartén antiadherente.',
        tips: 'Acompaña con yogur natural y frutos secos.'
      },
      {
        nombre: 'Bowl de quinoa con pollo',
        descripcion: 'Comida ligera pero muy nutritiva.',
        ingredientes: [
          '1 taza de quinoa cocida',
          '150g de pollo a la plancha',
          'Verduras al gusto',
          'Aceite de oliva y limón'
        ],
        preparacion: 'Mezclar todos los ingredientes en un bowl.',
        tips: 'Puedes añadir aguacate para más calorías.'
      },
      {
        nombre: 'Ensalada de pasta con atún',
        descripcion: 'Fresca y alta en proteínas.',
        ingredientes: [
          '200g de pasta corta',
          '1 lata de atún',
          'Maíz, tomate y lechuga',
          'Mayonesa ligera'
        ],
        preparacion: 'Cocer la pasta, enfriar y mezclar con el resto de ingredientes.',
        tips: 'Perfecta para días calurosos.'
      }
    ],
    bajar: [
      {
        nombre: 'Ensalada de atún con vegetales',
        descripcion: 'Baja en calorías y alta en proteínas.',
        ingredientes: [
          '1 lata de atún en agua',
          'Lechuga, pepino y tomate',
          'Aceite de oliva y limón'
        ],
        preparacion: 'Mezclar todo y servir fresco.',
        tips: 'Ideal para cenas ligeras.'
      },
      {
        nombre: 'Pechuga de pollo al vapor con verduras',
        descripcion: 'Receta baja en grasa y alta en nutrientes.',
        ingredientes: [
          '150g de pechuga de pollo',
          'Brócoli, zanahoria y calabacín',
          'Sal y pimienta'
        ],
        preparacion: 'Cocer al vapor el pollo y las verduras.',
        tips: 'Acompaña con una ensalada fresca.'
      },
      {
        nombre: 'Sopa de verduras',
        descripcion: 'Muy baja en calorías.',
        ingredientes: [
          'Caldo de verduras',
          'Zanahoria, apio, calabacín, col',
          'Especias al gusto'
        ],
        preparacion: 'Cocer todas las verduras en caldo hasta ablandar.',
        tips: 'Puedes licuarla para una textura cremosa.'
      },
      {
        nombre: 'Tortilla de claras con espinaca',
        descripcion: 'Desayuno bajo en grasas.',
        ingredientes: [
          '4 claras de huevo',
          'Espinaca fresca',
          'Sal y pimienta'
        ],
        preparacion: 'Batir las claras, añadir espinaca y cocinar.',
        tips: 'Acompaña con pan integral.'
      },
      {
        nombre: 'Ensalada de garbanzos',
        descripcion: 'Alta en fibra y saciante.',
        ingredientes: [
          '1 taza de garbanzos cocidos',
          'Pepino, tomate, cebolla',
          'Aceite de oliva y limón'
        ],
        preparacion: 'Mezclar todos los ingredientes.',
        tips: 'Ideal para almuerzos ligeros.'
      },
      {
        nombre: 'Merluza al horno',
        descripcion: 'Pescado blanco bajo en grasa.',
        ingredientes: [
          '200g de merluza',
          'Limón, ajo y perejil',
          'Sal y pimienta'
        ],
        preparacion: 'Hornear a 180°C por 20 minutos.',
        tips: 'Acompaña con verduras al vapor.'
      },
      {
        nombre: 'Bowl de quinoa y vegetales',
        descripcion: 'Receta vegana ligera.',
        ingredientes: [
          '1 taza de quinoa cocida',
          'Brócoli, zanahoria, calabacín',
          'Aceite de oliva'
        ],
        preparacion: 'Mezclar quinoa con verduras al vapor.',
        tips: 'Sirve con limón para más frescura.'
      },
      {
        nombre: 'Pollo a la plancha con ensalada',
        descripcion: 'Clásico plato ligero.',
        ingredientes: [
          '150g de pechuga de pollo',
          'Lechuga, tomate, pepino',
          'Aceite y vinagre'
        ],
        preparacion: 'Asar el pollo y acompañar con ensalada.',
        tips: 'No uses salsas pesadas.'
      },
      {
        nombre: 'Sopa de miso con tofu',
        descripcion: 'Receta japonesa baja en calorías.',
        ingredientes: [
          'Caldo de miso',
          'Cubos de tofu',
          'Algas y cebollín'
        ],
        preparacion: 'Calentar el caldo, añadir tofu y algas.',
        tips: 'Ideal para cena ligera.'
      },
      {
        nombre: 'Rollitos de lechuga con pollo',
        descripcion: 'Alternativa baja en carbohidratos.',
        ingredientes: [
          'Hojas grandes de lechuga',
          'Pollo desmenuzado',
          'Verduras picadas'
        ],
        preparacion: 'Rellenar hojas de lechuga con pollo y verduras.',
        tips: 'Puedes usar salsa ligera de yogur.'
      }
    ]
  };

  cambiarTipo(tipo: 'subir' | 'bajar') {
    this.tipoReceta = tipo;
  }

  recetasFiltradas(): Receta[] {
    return this.recetas[this.tipoReceta];
  }
}
