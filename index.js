const prices = [0, 3, 6, 9, 12, 15]

// Параметры: prices - массив числовых цен
// Результат: сумма всех цен
// Граничные случаи: calculateTotal([]) -> 0, calculateTotal([0]) -> 0
function calculateTotal (prices) {
    return prices.reduce((acc, current) => acc + current, 0)   
}

console.log('Начальный массив: ', prices)
console.log('Total price: ', calculateTotal(prices))
console.log('Пустой массив: ', calculateTotal([]))
console.log('Нулевое значение: ', calculateTotal([0]))