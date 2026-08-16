function btnValue(value) {
    let InputBox = document.getElementById("InputBox").value += value;
}
function ClearInput() {
    document.getElementById("InputBox").value = "";
}
function calculate() {
    try {
        const result = eval(document.getElementById("InputBox").value);
        document.getElementById("InputBox").value = result;

    }
    catch {
        document.getElementById("InputBox").value = "Error"
    }
}