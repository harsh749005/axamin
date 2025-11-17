import express from 'express';
import sql from '../db/connection.js';

const router = express.Router();
router.post('/create-user', async (req, res) => {
    try {
      const { name, email, firebase_uid } = req.body;
      if (!name || !email || !firebase_uid) {
        return res.status(400).json({ message: 'name, email, firebase_uid are required' });
      }
  
      const existingUser = await sql`
        SELECT * FROM users WHERE firebase_uid = ${firebase_uid} LIMIT 1
      `;
      if (existingUser.length) {
        return res.status(200).json({ message: 'User already exists', user: existingUser[0] });
      }
  
      const password = 'password'; // or whatever you plan to store
      const inserted = await sql`
        INSERT INTO users (name, email, password, firebase_uid)
        VALUES (${name}, ${email}, ${password}, ${firebase_uid})
        RETURNING *
      `;
      res.status(201).json({ message: 'User created successfully', user: inserted[0] });
    } catch (err) {
      console.error('Error creating user:', err);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

router.post('/doctor',async (req,res)=>{
    try{
        const { firebase_uid,hospital,hospitalAddress,role,fullName,age,avatar} = req.body;
        console.log("Doc Data",req.body);
        const inserted = await sql`
        INSERT INTO doctor_data (firebase_uid,hospital,hospitalAddress,doc_role,fullName,age,avatar)
        VALUES (${firebase_uid}, ${hospital}, ${hospitalAddress}, ${role},${fullName},${age},${avatar})
        RETURNING *
      `;
      res.status(201).json({ message: 'Doc data inserted successfully', user: inserted[0] });

    }catch(err){
        console.error('Error inserting doc data:', err);
        res.status(500).json({ message: 'Internal server error' });
  
    }
    
    
})

export default router;