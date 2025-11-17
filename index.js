//File System
// const { log } = require('console')
// let fs = require('fs')
//     fs.writeFileSync('index.txt',"hello")

// let data = fs.readFileSync("index.txt")
// console.log(data.toString())
//     fs.appendFileSync("index.txt","")
//     fs.unlinkSync('index.txt')    // will delete index.js 


//os
// const { log } = require('console')

// let os = require('os')
// console.log(os.homedir())


//server
// const express = require('express');
// const app = express();

// app.get('/', (req, res) => {
//     res.send("Ji ha, Mai hu khalnayak");
// });

// app.get('/home', (req, res) => {
//     res.send("Mujhe pehchano");
// });

// app.listen(4000, () => {
//     console.log("Server is running on http://localhost:4000");
// });


// 6 Nov,2025 
// Code 1 : Dynamic Routing
// const express = require('express');
// const app = express();

// app.get('/:id', (req, res) => {
//     let {id}=req.params
//     res.send(id);
// });

// app.listen(4000, () => {
//     console.log("Server is running on http://localhost:4000");
// });


// Code 2 : checking if req.params is present in array or not.
// const express = require('express');
// const app = express();

// let arr=["Tendua", "Tendua", "Cheetah", "Jaguar", "Jaguar", "Cheetah", "Cheetah"]
// app.get('/:Jaanvar', (req, res) => {
//     let {Jaanvar}=req.params
//     let data= arr.filter((a)=>{
//         return a==Jaanvar
//     })
//     res.send(data);
// });

// app.listen(4000, () => {
//     console.log("Server is running on http://localhost:4000");
// });


// Code 3: req.query
//URL: http://localhost:4000/janwar/?firstName=Neela&lastName=Tendua
// const express = require('express');
// const app = express();

// let tenduaSamaaj=["Kaala Tendua", "Peela Tendua", "Laal Tendua", "Neela Tendua",
//                   "Gulabi Tendua", "Hara Tendua", "Safed Tendua"]
// app.get('/JaanvarSamaaj', (req, res) => {
//     let {firstName, lastName}=req.query
//     console.log(`First Name: ${firstName} \n Last Name: ${lastName}`);
    
//     res.send(`First Name: ${firstName} \n Last Name: ${lastName}`);
// });

// app.listen(4000, () => {
//     console.log("Server is running on http://localhost:4000/Jaanvar");
// });




// 7 Nov - Mongoose and DBMS
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const cors = require('cors');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const User = require('./user.js');
const sendOtp = require('./twillioService.js'); 
const {sendEmail} = require('./sendEmail.js');

  mongoose.connect("mongodb://127.0.0.1:27017/5thSem").
  then(()=>{
   console.log("db....");
  })


  let app=     express()
  app.use(express.json())

//   app.use((req,res)=>{
//    res.send("mai hu idherr")

//   })
  app.get('/',(req,res)=>{
   res.send("hello")
   
  })

  // for creating a account
   app.post('/create',  async(req,res)=>{
          let {userName,email,passWord,role}=   req.body
      console.log(userName,email ,"heheh");
      
     let user=     await  User.findOne({email})
     console.log(user,"hiiii");
     
     if(user){
        res.send("user jinda haiii")
     }
         let updatedP=     await  bcrypt.hash(passWord,10)
         console.log(updatedP,"HEH");
         
        let userData=   new  User({
            userName,
            email,
            passWord:updatedP,
            role:role||'user'
         })
              await userData.save()
              res.send("account ban gya hai....")
            //   console.log(userName,email, passWord);
            
 })


// login in account
  app.post("/login",async(req,res)=>{
    let {email,passWord}=   req.body
    console.log(email,passWord);
    
       let userInfo=    await User.findOne({email})
       console.log(userInfo,"kyaa milegaaaaaaaa");
       
       if(!userInfo){
         res.send("user not found")
       }else{
        let validPass=   await bcrypt.compare(passWord,userInfo.passWord,)
        if(validPass){
         let token = jwt.sign({  email: userInfo.email, role: userInfo.role }, "JHBFIUWBFIUWB");
         console.log(token,"tokennnnn");
         
         res.send("login ho gyaa")
        }else{
         res.send("pass sahi nhi haiiii")
        }
       }
        
 })


// sending otp
 app.post('/send-otp', async (req, res) => {
  const { phoneNumber } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);

  otpStore[phoneNumber] = otp;
  console.log("📩 Sending OTP to:", phoneNumber, " - ", otp);

  try {
    await sendOtp(phoneNumber, otp);
    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});



// for forgot password
app.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  try {

    const user = await User.findOne({ email });
    if (!user) return res.status(404).send("User not found");


    const resetToken = crypto.randomBytes(20).toString("hex");

    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 10 * 60 * 1000; // 10 min
    await user.save();

    const resetLink = `http://localhost:5173/reset-password/${resetToken}`;


    await sendEmail(
      user.email,
      "Password Reset Request",
      `Click here to reset your password: ${resetLink}`
    );

    res.send("Password reset link sent to your email!");

  } catch (err) {
    console.log(err);
    res.status(500).send("Error sending reset email");
  }
});




 // check whetrer its admin or user
 function checkRole(role){
   return (req,res,next)=>{
      let token = req.headers.authorization;
      if (!token) {
         return res.send('Unauthorizeddd User ||');
     }else{
      let deCodedToken = jwt.verify(token,  "JHBFIUWBFIUWB");

      if (role!==deCodedToken.role) {
         return res.send('Access denieddd ||')
     }
     else {
         next();
     }

     }

   }
 }



  app.get('/public',(req,res)=>{
   res.send("isko koi bhi dekh sakta hai")

  })
  app.get('/private', checkRole('admin') , (req,res)=>{
   res.send("404......")

  })
  app.listen(4000,()=>{
   console.log("server running on port no 4000");
   
  })
