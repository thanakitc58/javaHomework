
function username(name){
    if(name){
      return `สวัสดี,${name}👋`
    }else(name === null)
    return `โปรดระบุผู้ใช้งาน`
}
console.log(username("pong"))
console.log(username(""))