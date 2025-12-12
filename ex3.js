function checkListEmail(email,password){
  const correctemail = "johnza007@gmail.com"
  const correctpassword = "johnlovecoding555"
     if(email==correctemail && password==correctpassword){
        return "ยินดีต้อนรับเข้าสู่ระบบ ✨"
     } else{
        return "กรุณาตรวจสอบ Email หรือ Password ใหม่อีกครั้ง ❌"
     }
} 

console.log(checkListEmail("johnza007@gmail.com","johnlovecoding555"))
console.log(checkListEmail("johnza007@gmails.com","johnlovecoding555"))