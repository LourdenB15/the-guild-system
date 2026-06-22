import jwt from "jsonwebtoken";
import {ENV} from '../config/env.js';

export async function authenticate(req,res,next) {
     const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ Error: "Invalid credentials!" });
      }
      const token = authHeader.split(" ")[1];
      try {
        const payload = jwt.verify(token, ENV.JWT_SECRET);
        req.user = {id: payload.id, email: payload.email }
        next();
      } catch (error) {
        console.error(error)
        return res.status(401).json({Error: "Invalid credentials!"});
      }
}