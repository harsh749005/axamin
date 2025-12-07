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

router.get('/get-user', async (req, res) => {
    try {
      // email will be sent as query param: /api/get-user?email=...
      const { email } = req.query;
  
      if (!email) {
        return res.status(400).json({ message: 'email is required' });
      }
  
      const existingUser = await sql`
        SELECT * FROM users WHERE email = ${email} LIMIT 1
      `;
  
      if (!existingUser.length) {
        // user does NOT exist
        return res.status(200).json({ exists: false });
      }
  
      // user exists
      return res.status(200).json({
        exists: true,
        user: existingUser[0],
      });
    } catch (err) {
      console.error('Error fetching user:', err);
      return res.status(500).json({ message: 'Internal server error' });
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

router.get('/doctor/:firebase_uid', async (req, res) => {
  try {
    const { firebase_uid } = req.params;

    // Check if firebase_uid is provided
    if (!firebase_uid) {
      return res.status(400).json({ message: 'firebase_uid is required' });
    }

    // Query the database
    const doctorData = await sql`
      SELECT * FROM doctor_data WHERE firebase_uid = ${firebase_uid} LIMIT 1
    `;

    // Check if doctor was found
    if (!doctorData || doctorData.length === 0) {
      return res.status(404).json({ message: 'Doctor data not found' });
    }

    // Return the doctor data
    return res.status(200).json({ 
      message: 'Doctor data retrieved successfully',
      doctor: doctorData[0] 
    });
  } catch (err) {
    console.error('Error fetching doctor data:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});


export default router;
