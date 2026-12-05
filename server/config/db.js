
import mongoose from 'mongoose';

export async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error('MONGODB_URI est absente du fichier .env');
    }

    await mongoose.connect(uri);

    console.log('MongoDB Atlas connecté avec succès !');

  } catch (error) {
    console.error('Erreur de connexion MongoDB :', error.message);
    process.exit(1);
  }
}

