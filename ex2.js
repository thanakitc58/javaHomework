function temperature(c){
    if(c>30){
      return `ร้อนชิบหาย ! 🤬return`
    }else if(c >= 20 && c <= 30) {
       return `อุ่นๆ กำลังดีเลยวันนี้ 🥵`
} else{
    return `วันนี้อากาศหนาวแหะ 🥶`
}
}

console.log(temperature(31))
console.log(temperature(25))
console.log(temperature(19))