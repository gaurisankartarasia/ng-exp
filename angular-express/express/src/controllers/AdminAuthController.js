import db from '../models/index.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config/environments.js'

const User = db.User;

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).send({ message: 'User not found.' });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).send({ message: 'Invalid password.' });
    }

    const token = jwt.sign({ id: user.id }, config.jwtSecret, {
      expiresIn: '24h' // Expires in 24 hours
    });

    res.status(200).send({
      id: user.id,
      email: user.email,
      accessToken: token
    });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
