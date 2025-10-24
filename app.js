// function max(a, b) {
//     if (a > b) {
//         console.log("max number: " + a)
//     } else if (a === b) {
//         console.log("equal")
//     } else {
//         console.log("max number is:" + b)
//     }
// }
// max(10, 10)

function pass() {
    //   var p = ""
    var le = 8
    var p = ""
    let aplhbet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUWXYZ@!#$%^&*()_1234567890"
    for (var i = 0; i < le; i++) {
        var random = Math.floor(Math.random() * aplhbet.length)
        p += aplhbet[random]
    }
    console.log(p)
    alert(p)
    document.getElementById("result").innerHTML ="Your Genrated Password is: " +p
}

