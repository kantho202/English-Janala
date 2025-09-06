const createElements =(arr) => {
    const htmlElements = arr.map((el) => ` <span>${el}</span>`)
    console.log(htmlElements.join(" "))
}

const sannoyms = ['abul' ,'dabule ']
createElements(sannoyms)