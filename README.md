# Incident Web

- Backend API → https://github.com/CruzNestor/incident-api.git
- Infrastructure → https://github.com/CruzNestor/incident-infra.git

Frontend del sistema de gestión de incidencias.

## Tecnologías

- React
- Vite
- TypeScript
- Axios
- Ant Design
- React Router
- Zustand

## Arquitectura

Esta arquitectura busca organizar el frontend alrededor de funcionalidades del negocio, facilitando la escalabilidad y el mantenimiento del proyecto.

```bash
src
 ├── Api
 ├── Router
 ├── Shared
 └── Features
      └── Incident
           ├── Models
           ├── Repositories
           ├── Components
           └── Views
```

## Decisiones de arquitectura (y tradeoffs)
#### Arquitectura Modular por Features
El frontend se organiza utilizando una arquitectura orientada a módulos (feature-based).
Cada funcionalidad del sistema se agrupa dentro de su propio módulo.

Cada feature contiene todo lo necesario para su funcionalidad:
- **Models:** tipos y modelos de datos
- **Repositories:** comunicación con la Api
- **Components:** tomponentes reutilizables de la feature
- **View:** páginas o pantallas

##### Ventajas
- Cada módulo representa una funcionalidad del sistema, lo que facilita encontrar y mantener el código
- Escalabilidad mas sencilla ya que solo se necesita crear un nuevo módulo
- Los módulos interactuan a través de repositories, lo que reduce dependencia directa entre componentes
##### Tradeoff
- Mayor cantidad y archivos
- Posible duplicación de componentes si no se gestiona bien la carpeta compartida `Shared`
- Mayor disciplina arquitectónica

## Ejecutar localmente

```bash
yarn install
yarn dev
```

La aplicación estará disponible en:

https://localhost:5173

## Variables de entorno
Existen dos archivos para manejar las variables de entorno ``.env`` y ``.env.development``

```bash
VITE_BASE_URL=http://localhost:5000/
```

## Tests
```bash
yarn vitest run
```
