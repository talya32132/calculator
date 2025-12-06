let current = "";        // מה מוצג כרגע
let previous = "";       // המספר הראשון
let operator = "";       // הפעולה הנבחרת

const screen = document.getElementById("screen");
const history = document.getElementById("targil");
const opScreen = document.getElementById("op");

// פונקציה שמעדכנת את המסך
function updateScreen(value) {
    // אם זה "C" – איפוס מלא
    if (value === "C") {
        current = "";
        previous = "";
        operator = "";
        screen.textContent = "0";
        opScreen.textContent = "";
        history.textContent = "";
        return;
    }

    // אם זה מחיקה ← מוחק תו אחד
    if (value === "DEL") {
        current = current.slice(0, -1);
        screen.textContent = current || "0";
        return;
    }

    // אם פשוט לוחצים מספר → מוסיפים למסך
    current += value;
    screen.textContent = current;
}

// בחירת פעולה
function plusScreen(op) {
    if (!current) return; // אם לא הוכנס מספר – לא עושים כלום

    previous = current;
    current = "";
    operator = op;

    opScreen.textContent = op;
    history.textContent = previous;
    screen.textContent = "0";
}

// ביצוע החישוב
function calculate() {
    if (!previous || !current || !operator) return;

    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result = 0;

    switch (operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": result = b ? a / b : "ERR"; break;
    }

    history.textContent = `${previous} ${operator} ${current} = ${result}`;
    screen.textContent = result;

    // אפס לשימוש נוסף
    previous = result.toString();
    current = "";
    operator = "";
    opScreen.textContent = "";
}
