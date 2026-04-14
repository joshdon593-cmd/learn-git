addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const input = document.querySelector("#input");
    const output = document.querySelector("#output");
    form.addEventListener("submit", (e) => {        
        e.preventDefault();
        const value = input.value.trim();
        if (value) {
            output.textContent = `You entered: ${value}`;
            input.value = "";
        } else {
            output.textContent = "Please enter something!";
        }


    });

    
});

