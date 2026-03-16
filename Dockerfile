# Stage 1: Build
FROM node:20-alpine AS build

# Establece el directorio de trabajo
WORKDIR /app

# Copia package.json y yarn.lock para instalar dependencias
COPY package.json yarn.lock ./

# Instala dependencias
RUN yarn install --frozen-lockfile

# Copia el resto del código
COPY . .

# Construye la app para producción
RUN yarn build

# Stage 2: Serve
FROM nginx:alpine

# Copia los archivos de build al directorio que sirve nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copia la configuración de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponer puerto
EXPOSE 80

# Arranca nginx
CMD ["nginx", "-g", "daemon off;"]