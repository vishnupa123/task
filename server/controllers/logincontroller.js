// import bcrypt
import bcrypt from 'bcrypt'

import jwt from 'jsonwebtoken'
import User from '../models/userModel.js'

      // register cotroller function 
export const registerUser=async(req,res)=>{
    try {
        // get details from body
        const{name,email,password}=req.body

        if(!name || !email || !password){
               return res.json({success:false,message:"data is missing"})
        }

      // check  email already exist or not
      const exists=await User.findOne({email})

      if(exists){
        return res.json({success:false,message:"user already exist with this email"})
      }

      // hash password
      const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // create new user
        const newUser=new User({
            name,email,password:hashedPassword
        })

        // save the  user
        const user = await newUser.save() 

        //create token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
          res.json({ success: true, message: "User Registered Successfully", token });
        
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

               // login controller function
     export const loginUser = async (req, res) => {
         try {
            // get data from body
            const{email,password}=req.body

            // check the user is alive or not
            const user = await User.findOne({email}) // CORRECTED: Added User.

            // chek the user is alive or not
            if(!user){
                return res.json({success:false,message:'the user is not alive with this email'}) // CORRECTED: Added return
            }

            // compare the password
          const isMatch = await bcrypt.compare(password, user.password);

          // if matching
          if(isMatch){
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
            res.json({ success: true, token }); // CORRECTED: Added this response
          }
           else {
            res.json({ success: false, message: "Invalid credentials" });
        }

         } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
         }
}