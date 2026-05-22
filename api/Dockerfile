FROM node:20-alpine

# Создаем рабочую директорию
WORKDIR /app

# Копируем файлы зависимостей
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install --production

# Копируем весь код приложения
COPY . .

# Открываем порт, на котором работает Fastify
EXPOSE 8080

# Запуск сервера
CMD ["npm", "run", "server"]

