import mongoose from 'mongoose';
import { env } from '../env.js';

/* One shared connection, reused across requests and hot reloads. The pool is small because a serverless
   host runs several copies of the app, and Atlas limits connections across all of them. */
export async function connect() {
  const cache = (globalThis.__amiraitMongo ??= { promise: null });
  cache.promise ??= mongoose
    .connect(env('MONGODB_URI', { required: true }), { bufferCommands: false, serverSelectionTimeoutMS: 10000, maxPoolSize: 10, maxIdleTimeMS: 60000 })
    .catch((err) => {
      cache.promise = null;
      // The driver's own message can repeat parts of the connection string, so it is not passed on.
      throw new Error(`Could not connect to MongoDB (${err.name}). Check MONGODB_URI and the network access list.`);
    });
  return cache.promise;
}
