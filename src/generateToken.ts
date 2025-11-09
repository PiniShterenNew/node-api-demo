import dotenv from 'dotenv';
import { generateToken } from './utils/jwt';

dotenv.config(); // טוען את ה-.env

const token = generateToken({ id: 1, name: 'TestUser' });
console.log('JWT Token:', token);
