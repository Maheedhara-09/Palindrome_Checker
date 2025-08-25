const input = document.getElementById("input")
function revstr(str) {
    return str.split("").reverse().join("")
}
function check() {
    const value = input.value
    const reverse = revstr(value)
    if (value == reverse) {
        alert("P A L I N D R O M E !")
    }
    else {
        alert("N O T  P A L I N D R O M E !")
    }
    input.value = ""
}