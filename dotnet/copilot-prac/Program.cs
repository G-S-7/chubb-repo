//Create a Simple Calculator application in c#
using System.Globalization;

Console.WriteLine("Simple Calculator");
Console.WriteLine("Enter q at any prompt to quit.");
Console.WriteLine();

while (true)
{
    decimal? firstNumber = ReadNumber("First number: ");
    if (firstNumber is null)
    {
        break;
    }

    Console.Write("Operator (+, -, *, /): ");
    string? operation = Console.ReadLine()?.Trim();
    if (operation is null || operation.Equals("q", StringComparison.OrdinalIgnoreCase))
    {
        break;
    }

    if (operation is not ("+" or "-" or "*" or "/"))
    {
        Console.WriteLine("Choose +, -, *, or /.");
        Console.WriteLine();
        continue;
    }

    decimal? secondNumber = ReadNumber("Second number: ");
    if (secondNumber is null)
    {
        break;
    }

    if (operation == "/" && secondNumber == 0)
    {
        Console.WriteLine("Cannot divide by zero.");
        Console.WriteLine();
        continue;
    }

    try
    {
        decimal result = operation switch
        {
            "+" => firstNumber.Value + secondNumber.Value,
            "-" => firstNumber.Value - secondNumber.Value,
            "*" => firstNumber.Value * secondNumber.Value,
            "/" => firstNumber.Value / secondNumber.Value,
            _ => throw new InvalidOperationException("Unsupported operation.")
        };

        Console.WriteLine(
            $"Result: {FormatNumber(firstNumber.Value)} {operation} " +
            $"{FormatNumber(secondNumber.Value)} = {FormatNumber(result)}");
    }
    catch (OverflowException)
    {
        Console.WriteLine("The result is outside the supported numeric range.");
    }

    Console.WriteLine();
}

Console.WriteLine("Goodbye!");

static decimal? ReadNumber(string prompt)
{
    while (true)
    {
        Console.Write(prompt);
        string? input = Console.ReadLine()?.Trim();

        if (input is null || input.Equals("q", StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        if (decimal.TryParse(input, NumberStyles.Number, CultureInfo.InvariantCulture, out decimal value))
        {
            return value;
        }

        Console.WriteLine("Enter a valid number using '.' for decimals, or q to quit.");
    }
}

static string FormatNumber(decimal value) =>
    value.ToString("G29", CultureInfo.InvariantCulture);
