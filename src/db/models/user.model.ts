'use server';

import { userType } from '@/src/types/user.types';
import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema<userType>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
});

const User =
  mongoose.models?.User || mongoose.model<userType>('User', userSchema);
export default User;
