const itemKey = "saved-copy"
const savedCopy = localStorage.getItem(itemKey)

const textarea = document.getElementById("input-area")
const resultDisplay = document.getElementById("result-display")
const status = document.getElementById("status")
const buttons = {
    0: {
        element: document.getElementById("encode"),
        func: () => resultDisplay.innerText = btoa(textarea.value)
    },
    1: {
        element: document.getElementById("decode"),
        func: () => resultDisplay.innerText = atob(textarea.value)
    },
    2: {
        element: document.getElementById("copy"),
        func: () => {
            try {
                navigator.clipboard.writeText(resultDisplay.innerText)
                displayStatus("Successfully copied to clipboard!")
            } catch (err) {
                console.log(err)
                displayStatus("The result did not copy! Something went wrong!")
            }
        }
    },
    3: {
        element: document.getElementById("save"),
        func: () => {
            try {
                localStorage.setItem(itemKey, resultDisplay.innerText)
                displayStatus("Successfully saved the result!")
            } catch (err) {
                console.log(err)
                displayStatus("The result did not save! Something went wrong!")
            }

        }
    }
}

textarea.innerText = savedCopy
Object.values(buttons).forEach(button => {
    button.element.addEventListener("click", button.func)
})

function displayStatus(statusText) {
    status.innerText = statusText
    setTimeout(() => status.innerText = "", 2000)
}