//1
class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public int Price { get; set; }
    public int Quantity { get; set; }
    public Product(int id, string name, string category, int price, int quantity)
    {
        Id = id;
        Name = name;
        Category = category;
        Price = price;
        Quantity = quantity;
    }
    public void Display()
    {
        Console.WriteLine("Product ID: " + Id);
        Console.WriteLine("Product Name: " + Name);
        Console.WriteLine("Product Category: " + Category);
        Console.WriteLine("Product Price: " + Price);
        Console.WriteLine("Product Quantity: " + Quantity);
        Console.WriteLine();
    }
}
class Program
{
    public static void Main()
    {
        List<Product> products = new List<Product>()
        {
            new Product(101, "Laptop","Electronics", 55000, 10),
            new Product(102, "Mouse", "Accessories", 800, 20),
            new Product(103, "Keyboard", "Accessories", 1500, 15),
            new Product(104, "Monitor", "Electronics", 12000, 5),
            new Product(105, "Webcam", "Accessories", 3000, 3),
            new Product(106, "Tablet", "Electronics", 25000, 8)
        };
        Console.WriteLine("Products priced above 5000:");
        var above5000 = products.Where(p => p.Price > 5000);
        foreach (Product p in above5000) p.Display();

        var productNames = products.Select(p => p.Name);
        Console.WriteLine("Product Names: " + string.Join(", ", productNames));

        var sortedProducts = products.OrderByDescending(p => p.Price).Select(p => p.Name);
        Console.WriteLine("Sorted Products by Price (highest to lowest): " + string.Join(", ", sortedProducts));

        var mostExpensive = products.OrderByDescending(p => p.Price).Take(3);
        Console.WriteLine("Top 3 most expensive products:");
        foreach (Product p in mostExpensive) p.Display();

        var categorywise = products.GroupBy(p => p.Category);
        foreach (var group in categorywise)
        {
            foreach (var product in group)
            {
                Console.WriteLine(group.Key + " - " + product.Name);
            }
        }
        Console.WriteLine("Average product price: " + products.Average(p => p.Price));
        Console.WriteLine("Total inventory value: " + products.Sum(p => p.Price * p.Quantity));

        var filtered = products.Where(p => p.Quantity < 5);
        Console.WriteLine("Products with quantity below 5:");
        foreach (Product p in filtered) p.Display();
    }
}

//2
class Program
{
    public delegate int DeliveryCharge(int distance);
    public static int Standard(int d) { return d * 10; }
    public static int Express(int d) { return d * 20; }
    public static int Premium(int d) { return d * 30; }
    public static void CalculateDelivery(int distance, DeliveryCharge calculator)
    {
        Console.WriteLine("Delivery Cost = Rs." + calculator(distance));
    }

    public static void Main()
    {
        DeliveryCharge[] calculators = [Standard, Express, Premium, d => d * 25];
        foreach (DeliveryCharge calculator in calculators)
        {
            CalculateDelivery(25, calculator);
        }

    }
}
//3
class TemperatureSensor
{
    public int Temperature { get; set; }
    public delegate void TemperatureHandler(int temp);
    public event TemperatureHandler? TemperatureExceeded;
    public void UpdateTemperature(int temp)
    {
        if (temp > 40) TemperatureExceeded?.Invoke(temp);
        Temperature = temp;
        Console.WriteLine("Temperature: " + Temperature);
    }
}
class Program
{
    public static void SendAlert(int temp)
    {
        Console.WriteLine($"Alert: Temperature has reached {temp}deg Celsius");
    }
    public static void LogTemperature(int temp)
    {
        Console.WriteLine($"Logging: Temperature is {temp}deg Celsius");
    }

    public static void Main(string[] args)
    {
        TemperatureSensor sensor = new TemperatureSensor();
        sensor.TemperatureExceeded += SendAlert;
        sensor.TemperatureExceeded += LogTemperature;

        sensor.UpdateTemperature(30);
        sensor.UpdateTemperature(38);
        sensor.UpdateTemperature(42);
        sensor.UpdateTemperature(45);

        Console.WriteLine();
        sensor.TemperatureExceeded -= SendAlert;

        sensor.UpdateTemperature(50);
    }
}

//4
class Student
{
    public int StudentId { get; set; }
    public string Name { get; set; } = "";
    public int CourseId { get; set; }
}
class Course
{
    public int CourseId { get; set; }
    public string CourseName { get; set; } = "";
}
class Program
{
    public static void Main()
    {
        List<Student> students = new List<Student>
        {
            new Student{StudentId=101,Name="Rahul",CourseId=1},
            new Student{StudentId=102,Name="Priya",CourseId=2},
            new Student{StudentId=103,Name="Amit",CourseId=1},
            new Student{StudentId=104,Name="Sneha",CourseId=3},
            new Student{StudentId=105,Name="Kiran",CourseId=5}
        };
        List<Course> courses = new List<Course>
        {
            new Course{CourseId=1,CourseName="C#"},
            new Course{CourseId=2,CourseName="Angular"},
            new Course{CourseId=3,CourseName="SQL"},
            new Course{CourseId=4,CourseName="Python"}
        };
        var common = students.Join(courses,
            s => s.CourseId, c => c.CourseId,
            (s, c) => new { s.Name, c.CourseName });
        foreach (var student in common)
        {
            Console.WriteLine($"{student.Name} -  {student.CourseName}");
        }
        Console.WriteLine();
        var leftjoin = students.LeftJoin(courses,
            s => s.CourseId, c => c.CourseId,
            (s, c) => new { s.Name, CourseName = c?.CourseName ?? "Not Assigned" });
        foreach (var student in leftjoin)
        {
            Console.WriteLine($"{student.Name} -  {student.CourseName}");
        }
        Console.WriteLine();
        var studentGroups = courses.GroupJoin(students,
           c => c.CourseId, s => s.CourseId,
            (c, studentGroup) => new { c.CourseId, Count = studentGroup.Count() });
        foreach (var group in studentGroups)
        {
            Console.WriteLine($"Course Id: {group.CourseId} -  {group.Count} students");
        }
    }
}
//5
using System;
using System.Linq;
static class StringExtensions
{
    public static int WordCount(this string str)
    {
        return str.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
    }
    public static string ReverseText(this string str)
    {
        return string.Join(" ", str.Split(' ', StringSplitOptions.RemoveEmptyEntries).Reverse());
    }
    public static bool IsPalindrome(this string str)
    {
        string reversed = new string(str.Reverse().ToArray());
        return str.Equals(reversed);
    }
    public static string RemoveSpaces(this string str)
    {
        return string.Join("", str.Split(' ', StringSplitOptions.RemoveEmptyEntries));
    }
}
class Program
{
    public static void Main()
    {
        string text = "Welcome to C Sharp";
        string word = "madam";
        Console.WriteLine(text.WordCount());
        Console.WriteLine(text.ReverseText());
        Console.WriteLine(word.IsPalindrome());
        Console.WriteLine(text.RemoveSpaces());
    }
}

//6
class SupportTicket
{
    public int TicketId { get; set; }
    public string Description { get; set; } = "Support Ticket";
    public int Priority { get; set; }
    public string Status { get; set; }
}
class Program
{
    public static void Main()
    {
        List<SupportTicket> list = new List<SupportTicket>()
    {
        new SupportTicket{TicketId=1, Priority=1, Status="Open"},
        new SupportTicket{TicketId=2, Priority=3, Status="Closed"},
        new SupportTicket{TicketId=3, Priority=4, Status="Open"},
        null,
        new SupportTicket{TicketId=5, Priority=2, Status="Closed"},
        new SupportTicket{TicketId=6, Priority=5, Status="Open"}
    };
        foreach (SupportTicket t in list)
        {
            if (t != null) Console.WriteLine($"{t.Description}: {t.TicketId}");
            switch (t)
            {
                case null:
                    Console.WriteLine("Missing Ticket");
                    break;
                case { Status: "Closed" }:
                    Console.WriteLine("Closed");
                    break;
                case { Priority: 1 }:
                    Console.WriteLine("Critical");
                    break;
                case { Priority: 2 }:
                    Console.WriteLine("High Priority");
                    break;
                case { Priority: 3 }:
                    Console.WriteLine("Medium Priority");
                    break;
                case { Priority: 4 }:
                    Console.WriteLine("Low Priority");
                    break;
                default:
                    Console.WriteLine("Invalid Ticket");
                    break;
            }
        }
    }
}

//7
class InsufficientStockException : Exception
{
    public InsufficientStockException(string message) : base(message) { }
}
class Product
{
    public int Stock { get; set; } = 20;
    public void Purchase(int q)
    {
        if (q <= 0) throw new ArgumentException("Quantity to purchase must be a positive integer.");
        if (q > Stock) throw new InsufficientStockException("Innsufficient stock");
        Stock -= q;
        Console.WriteLine("New stock: " + Stock);
    }

}
class Program
{
    public static void Main()
    {
        Product p = new Product();
        try
        {
            Console.WriteLine("Enter the quantity to purchase: ");
            p.Purchase(int.Parse(Console.ReadLine()!));
        }
        catch (FormatException e)
        {
            Console.WriteLine(e.Message);
        }
        catch (ArgumentException e)
        {
            Console.WriteLine(e.Message);
        }
        catch (InsufficientStockException e)
        {
            Console.WriteLine(e.Message);
        }
        finally
        {
            Console.WriteLine("Order processing completed");
        }
    }
}