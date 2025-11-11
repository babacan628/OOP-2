class stock
{
    constructor(name, price, quantity)
    {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    describeStock()
    {
        console.log("Name: " + this.name + ", Price: " + this.price + ", Quantity: " + this.quantity);
    }

    changePrice(newPrice)
    {
        this.price = newPrice;
        console.log("New price of " + this.name + " is " + this.price);
    }
}

function sumOfPrices()
{
    const sum = apple.price + banana.price + orange.price;
    console.log("sum of all numbers " + sum);
}

const apple = new stock("Apple", 1.5, 30);
const banana = new stock("Banana", 0.8, 50);
const orange = new stock("Orange", 1.2, 20);

apple.describeStock();

banana.changePrice(2);

sumOfPrices();