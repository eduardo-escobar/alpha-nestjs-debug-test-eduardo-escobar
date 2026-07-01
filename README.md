# Alpha ICG NestJS Debug Test

Small NestJS API for candidate evaluation.

Run locally:

```bash
npm install
npm run start:dev
```
## Cómo ejecutar la API

Con Docker:

docker-compose up --build


Sin Docker:

npm install
npm run start:dev


La API queda disponible en http://localhost:3000

Versiones de Node compatibles: 18, 20 o 22 (recomendado 20 LTS).

## Cómo probar los endpoints

Se debe clonar el .env.template a un archivo .env para las variables globales a utilizar en el proyecto

Puedes usar Postman o curl:

GET http://localhost:3000/projects
GET http://localhost:3000/projects/:id
POST http://localhost:3000/projects
PATCH http://localhost:3000/projects/:id
DELETE http://localhost:3000/projects/:id


Ejemplo para crear un proyecto (POST):

{
"name": "Nuevo proyecto",
"status": "ACTIVE",
"budget": 10000
}


Para probar el 404 consulta un id que no exista, y para probar el 400 envía datos inválidos (por ejemplo un nombre de menos de 3 caracteres).

## Cambios realizados

### Errores encontrados

- Al consultar, actualizar o eliminar un proyecto inexistente no se respondía 404.
- El update pisaba todos los campos, así que un PATCH parcial borraba la información que no se enviaba.
- No había validación de datos, así que se podían crear proyectos con información inválida.
- TypeScript marcaba errores por las propiedades de los DTOs sin inicializar y por no reconocer process.

### Qué corregí

- Centralicé la búsqueda en un método que lanza 404 y lo reutilicé en findOne, update y remove.
- Cambié el update para usar Object.assign y permitir actualizaciones parciales sin borrar campos.
- Agregué el ValidationPipe global y los decoradores en los DTOs para que los datos inválidos respondan 400.
- Puse MinLength y MaxLength en el nombre para validar el largo sin un validador custom.
- Corregí el listen con process.env.PORT ?? 3000 y agregué el host '0.0.0.0' para acceder desde Docker.
- Configuré @nestjs/config para poder leer el archivo .env.
- Agregué "types": ["node"] y desactivé strictPropertyInitialization en el tsconfig para resolver los errores de TypeScript.
- Agregué un docker-compose para contenerizar el proyecto y poder levantarlo con un solo comando.
- Agregué archivos de barril (index.ts) en los DTOs para agrupar los imports y evitar la sobrecarga de importaciones.
- Añadí un archivo .nvmrc con la versión de Node (20) para dejar clara la versión usada en el proyecto.
