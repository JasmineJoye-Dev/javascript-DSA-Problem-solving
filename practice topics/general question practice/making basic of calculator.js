function btnValue(value) {
    let InputBox = document.getElementById("inputBox").value += value;
}
function ClearInput() {
    document.getElementById("inputBox").value = "";
}
function calculate() {
    try {
        const result = eval(document.getElementById("inputBox").value);
        document.getElementById("inputBox").value = result;

    }
    catch {
        document.getElementById("inputBox").value = "Error"
    }
}