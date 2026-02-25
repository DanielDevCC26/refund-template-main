// SELECIONA OS ELEMNTOS DO FORMULÁRIO
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

// seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expensesTotal = document.querySelector("aside header h2")
const expensesQuantity = document.querySelector("aside header p span")

// Captura o evento de input para formatar o valor.
amount.oninput = () => {
  // Obtém o valor atual do input e remove caracteres não numéricos
  let value = amount.value.replace(/\D/g, "")

  // transforma o valor em centavos
  value = Number(value) / 100

  // Atualiza o valor do input formatado em BRL
  amount.value = formatCurrencyBRL(value)
}

function formatCurrencyBRL(value){
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}

// captura o evento de submit do formulário
form.onsubmit = (event) => {
  event.preventDefault()

  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }

  expenseAdd(newExpense)
}

// adiciona item na lista
function expenseAdd(newExpense) {
  try {
    const expenseItem = document.createElement("li")
    expenseItem.classList.add("expense")

    // ícone categoria
    const expenseIcon = document.createElement("img")
    expenseIcon.setAttribute("src", `./img/${newExpense.category_id}.svg`)
    expenseIcon.setAttribute("alt", newExpense.category_name)

    // info despesa
    const expenseInfo = document.createElement("div")
    expenseInfo.classList.add("expense-info")

    const expenseName = document.createElement("strong")
    expenseName.textContent = newExpense.expense

    const expenseCategory = document.createElement("span")
    expenseCategory.textContent = newExpense.category_name

    expenseInfo.append(expenseName, expenseCategory)

    // valor da despesa
    const expenseAmount = document.createElement("span")
    expenseAmount.classList.add("expense-amount")
    expenseAmount.innerHTML =
      `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

    // ícone remover
    const removeIcon = document.createElement("img")
    removeIcon.classList.add("remove-icon")
    removeIcon.setAttribute("src", "img/remove.svg")
    removeIcon.setAttribute("alt", "remover")

    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

    expenseList.append(expenseItem)

    //limpa o formulario para adicionar um novo item
    formClear()

    // atualiza totais
    updateTotals()

  } catch (error) {
    alert("Não foi possível atualizar a lista de despesas.")
    console.log(error)
  }
}

// ATUALIZA OS TOTAIS
function updateTotals(){
  try {
    const items = expenseList.children

    // quantidade de despesas
    expensesQuantity.textContent =
      `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

    let total = 0

    // percorre itens
    for(let item = 0; item < items.length; item++){
      const itemAmount = items[item].querySelector(".expense-amount")

      // remove caracteres não numéricos (mantém centavos)
      let value = itemAmount.textContent
        .replace(/[^\d]/g, "")

      value = parseFloat(value)

      if(isNaN(value)){
        return alert(
          "Não foi possível calcular o total. O valor não parece ser um número."
        )
      }

      total += value
    }

    // total está em centavos → converter e formatar em BRL
    const formattedTotal = formatCurrencyBRL(total / 100)

    // separa símbolo e valor
    expensesTotal.innerHTML =
    `<small>R$</small>${formattedTotal.replace("R$", "").trim()}`

  } catch (error) {
    console.log(error)
    alert("não foi possível atualizar os totais")
  }
}

// evento de remover item
expenseList.addEventListener("click", function (event) {

  if(event.target.classList.contains("remove-icon")){
    const item = event.target.closest(".expense")
    item.remove()
  }

  // atualiza totais após remover
  updateTotals()
})

function formClear(){
  // limpa os inputs
  expense.value = ""
  category.value = ""
  amount.value = ""

  //coloca o foco no input de amount
  expense.focus()
}