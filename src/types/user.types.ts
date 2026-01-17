'use server';
import { Document } from 'mongoose';
export interface userType extends Document {
  email: string;
  name: string;
  image: string;
}
