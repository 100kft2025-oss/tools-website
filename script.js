function calculateAge() {
    const dob = document.getElementById("dob").value;

    if (dob === "") {
        document.getElementById("result").innerHTML = "कृपया जन्म तिथि दर्ज करें।";
        return;
    }

    const dobDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - dobDate.getFullYear();
    let months = today.getMonth() - dobDate.getMonth();
    let days = today.getDate() - dobDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML = 
        `उम्र: ${years} वर्ष, ${months} महीने, ${days} दिन`;
}
