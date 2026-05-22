import Fastify from 'fastify';
import cors from '@fastify/cors';
import connectDB from './config/db.js';
import authRoutes from  './routes/authRoute.js'
import postRoutes from './routes/postsRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js'
import 'dotenv/config';
import fastifyStatic from '@fastify/static';
import fs from "fs";
import path from "path";
import fastifyJwt from '@fastify/jwt';

// 1. ИНИЦИАЛИЗАЦИЯ FASTIFY (ЭТА СТРОКА БЫЛА ПРОПУЩЕНА)
const fastify = Fastify({ logger: true });

// 2. НАСТРОЙКА CORS
await fastify.register(cors, { 
  allowedHeaders: ["Content-Type", "Authorization"],
  origin: (origin, cb) => {
    cb(null, true); // Автоматически разрешает любой IP-адрес
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
});

// 3. ПЛАГИНЫ И БАЗА ДАННЫХ
fastify.register(fastifyJwt, {
  secret: process.env.JWT_SECRET || 'super-secret-key'
});

connectDB();

if (!fs.existsSync('./uploads')) {
    fs.mkdirSync('./uploads');
}

fastify.register(fastifyStatic, {
  root: path.join(process.cwd(), 'uploads'),
  prefix: '/uploads/', 
});

// 4. МАРШРУТЫ (ROUTES)
fastify.get('/', async (request, reply) => {
  return { status: 'Fastify is running simple!' };
});

fastify.register(authRoutes, { prefix: "/api/auth" });
fastify.register(postRoutes, { prefix: "/api/posts" });
fastify.register(categoryRoutes, { prefix: "/api/category" });

// 5. ЗАПУСК СЕРВЕРА
const start = async () => {
  try {
    await fastify.listen({ port: 8080, host: '0.0.0.0' });
    console.log("Server successfully started on 0.0.0.0:8080");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();

