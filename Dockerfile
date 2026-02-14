# 1. Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Dependencies copy karo
COPY package.json package-lock.json ./

# Dependencies install karo
RUN npm install

# App copy karo aur build karo
COPY . .
RUN npm run build

# 2. Production stage
FROM nginx:alpine

# Build files nginx folder me copy karo
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx port expose karo
EXPOSE 80

# Run nginx
CMD ["nginx", "-g", "daemon off;"]
