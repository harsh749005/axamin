import express from 'express';
import sql from '../db/connection.js';

const router = express.Router();

router.post('/create-user', async (req, res) => {
    try {
      const { name, email, firebase_uid,password } = req.body;
      if (!name || !email ) {
        return res.status(400).json({ message: 'name, email are required' });
      }
  
      const existingUser = await sql`
        SELECT * FROM users WHERE firebase_uid = ${firebase_uid} LIMIT 1
      `;
      if (existingUser.length) {
        return res.status(200).json({ exists: true, user: existingUser[0] });
      }
      // console.log("USer Data",req.body);
      const inserted = await sql`
        INSERT INTO users (name, email, password, firebase_uid)
        VALUES (${name}, ${email}, ${password}, ${firebase_uid})
        RETURNING *
      `;
      res.status(201).json({ message: 'User created successfully', user: inserted[0] });
    } catch (err) {
      // console.error('Error creating user:', err);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

router.post('/doctor',async (req,res)=>{
    try{
        const {firebase_uid,hospital,hospitalAddress,role,fullName,age,termsAccepted, email} = req.body;
        const inserted = await sql`
        INSERT INTO doctor_data (firebase_uid,hospital,hospitalAddress,doc_role,fullName,age,terms,email)
        VALUES (${firebase_uid}, ${hospital}, ${hospitalAddress}, ${role},${fullName},${age},${termsAccepted},${email})
        RETURNING *
      `;
      res.status(201).json({ message: 'Doc data inserted successfully', user: inserted[0] });

    }catch(err){
        console.error('Error inserting doc data:', err);
        res.status(500).json({ message: 'Internal server error' });
  
    }
    
    
})



export default router;
