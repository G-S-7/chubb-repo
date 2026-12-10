// Create a simple C# .NET 10 console application for order management. The application should allow users to create an order, display all orders, search for an order by ID and cancel an order. Each order should have an OrderID, CustomerName, ProductName, Quantity and UnitPrice. Store data in memory using a List. Keep everything in Program.cs. Do not use a database, external packages or design patterns. Build and run the application.
using System.Globalization;

List<Order> orders = new();
int nextOrderId = 1;

Console.WriteLine("Order Management");
Console.WriteLine("Orders are stored in memory and will be lost when the application exits.");

while (true)
{
    Console.WriteLine();
    Console.WriteLine("1. Create an order");
    Console.WriteLine("2. Display all orders");
    Console.WriteLine("3. Search for an order by ID");
    Console.WriteLine("4. Cancel an order");
    Console.WriteLine("5. Exit");
    Console.Write("Choose an option: ");

    string? choice = Console.ReadLine();
    if (choice is null || choice.Trim() == "5")
    {
        Console.WriteLine("Goodbye!");
        break;
    }

    switch (choice.Trim())
    {
        case "1":
            string? customerName = ReadRequiredText("Customer name: ");
            if (customerName is null) return;

            string? productName = ReadRequiredText("Product name: ");
            if (productName is null) return;

            int? quantity = ReadPositiveInteger("Quantity: ");
            if (quantity is null) return;

            decimal? unitPrice = ReadUnitPrice();
            if (unitPrice is null) return;

            Order order = new(nextOrderId++, customerName, productName, quantity.Value, unitPrice.Value);
            orders.Add(order);
            Console.WriteLine($"Order {order.OrderID} created.");
            break;

        case "2":
            if (orders.Count == 0)
            {
                Console.WriteLine("There are no orders.");
                break;
            }

            foreach (Order existingOrder in orders)
            {
                DisplayOrder(existingOrder);
            }
            break;

        case "3":
            int? searchId = ReadPositiveInteger("Order ID: ");
            if (searchId is null) return;

            Order? foundOrder = orders.Find(item => item.OrderID == searchId);
            if (foundOrder is null)
            {
                Console.WriteLine($"Order {searchId} not found.");
            }
            else
            {
                DisplayOrder(foundOrder);
            }
            break;

        case "4":
            int? cancelId = ReadPositiveInteger("Order ID to cancel: ");
            if (cancelId is null) return;

            Order? orderToCancel = orders.Find(item => item.OrderID == cancelId);
            if (orderToCancel is null)
            {
                Console.WriteLine($"Order {cancelId} not found.");
            }
            else
            {
                orders.Remove(orderToCancel);
                Console.WriteLine($"Order {cancelId} cancelled.");
            }
            break;

        default:
            Console.WriteLine("Invalid option. Choose a number from 1 to 5.");
            break;
    }
}

static string? ReadRequiredText(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;

        input = input.Trim();
        if (input.Length > 0) return input;
        Console.WriteLine("This field cannot be empty.");
    }
}

static int? ReadPositiveInteger(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine();
        if (input is null) return null;

        if (int.TryParse(input, out int value) && value > 0) return value;
        Console.WriteLine("Enter a positive whole number.");
    }
}

static decimal? ReadUnitPrice()
{
    while (true)
    {
        Console.Write("Unit price (use . as the decimal separator): ");
        string? input = Console.ReadLine();
        if (input is null) return null;

        if (decimal.TryParse(input, NumberStyles.AllowLeadingWhite | NumberStyles.AllowTrailingWhite |
            NumberStyles.AllowLeadingSign | NumberStyles.AllowDecimalPoint,
            CultureInfo.InvariantCulture, out decimal value) && value >= 0)
        {
            return value;
        }

        Console.WriteLine("Enter a non-negative price using . as the decimal separator.");
    }
}

static void DisplayOrder(Order order)
{
    Console.WriteLine($"Order ID: {order.OrderID}");
    Console.WriteLine($"Customer: {order.CustomerName}");
    Console.WriteLine($"Product: {order.ProductName}");
    Console.WriteLine($"Quantity: {order.Quantity}");
    Console.WriteLine($"Unit price: {order.UnitPrice.ToString("0.00##########################", CultureInfo.InvariantCulture)}");
    Console.WriteLine();
}

record Order(int OrderID, string CustomerName, string ProductName, int Quantity, decimal UnitPrice);
