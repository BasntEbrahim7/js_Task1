function checkGrade() {
    const grade = document.getElementById("mark").value;
    if (100 >= grade && grade >= 90) {
        document.getElementById("result").innerText = "Excellent";
    } else if (89 >=grade && grade >= 75) {
        document.getElementById("result").innerText = "very good";
    } else if (74 >= grade && grade >= 50) {
        document.getElementById("result").innerText = "pass";
    } else if (49 >= grade && grade >= 0) {
        document.getElementById("result").innerText = "fail";
    }
    else{
        document.getElementById("result").innerText = "Invalid grade";
    }

}