FROM node:20-alpine

WORKDIR /app

# Копируем файлы зависимостей
COPY package*.json ./

# Устанавливаем все зависимости
RUN npm install

# Копируем весь код проекта
COPY . .

# Открываем стандартный порт Angular
EXPOSE 4200

# ЗАПУСК: Обязательно добавляем флаг --host 0.0.0.0, иначе Docker не выпустит порт наружу
CMD ["npm", "run", "start", "--", "--host", "0.0.0.0", "--port", "4200"]
