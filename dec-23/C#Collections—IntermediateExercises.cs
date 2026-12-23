// C# Collections — Intermediate Exercises PDF: https://drive.google.com/file/d/19n4io3x8ajwOCp-vJBbiPC9F61ASaKob/view
using System.Collections.Generic;

namespace ConsoleApp1
{
    class Product
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public int Price { get; set; }
        public int Quantity { get; set; }
        public Product(int id, string name, int price, int quantity)
        {
            Id = id; Name = name; Price = price; Quantity = quantity;
        }
        public void Display()
        {
            Console.WriteLine($"Product Id: {Id}");
            Console.WriteLine($"Product Name: {Name}");
            Console.WriteLine($"Product Price: {Price}");
            Console.WriteLine($"Product Quantity: {Quantity}\n");
        }
    }
    class Program
    {
        public static void Main()
        {
            List<Product> products = new List<Product>()
            {
                new Product(101, "Laptop", 55000, 10),
                new Product(102, "Mouse", 800, 25),
                new Product(103, "Keyboard", 1500, 15),
                new Product(104, "Monitor", 12000, 3),
                new Product(105, "Webcam", 3000, 2)
            };


            Product newProduct = new Product(106, "Headphones", 400, 10);
            if (products.Find(p => p.Id == newProduct.Id) == null) products.Add(newProduct);

            int searchId = 106;
            if (products.Find(p => p.Id == searchId) != null) Console.WriteLine($"Product with Id {searchId} is present in the inventory.");
            else Console.WriteLine($"Product with Id {searchId} is not present in the inventory.");

            products.Find(p => p.Id == 103)?.Quantity = 50;

            Product toRemove = products.Find(p => p.Id == 102);
            if (toRemove != null) products.Remove(toRemove);

            foreach (Product p in products.FindAll(p => p.Quantity < 5))
            {
                p.Display();
            }

            int totalValue = 0;
            foreach (Product p in products) totalValue += p.Price * p.Quantity;
            Console.WriteLine("The total inventory value = " + totalValue);

            Product mostExpensive = products[0];
            for (int i = 1; i < products.Count; i++)
            {
                if (products[i].Price > mostExpensive.Price) mostExpensive = products[i];
            }
            Console.WriteLine("Most expensive product: ");
            mostExpensive.Display();
        }

    }
}

class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Designation { get; set; } = "";

    public void Display()
    {
        Console.WriteLine($"Employee Id:{Id}, Name: {Name}, Designation: {Designation}");
    }
}
class Program
{
    public static void Main()
    {
        Dictionary<string, List<Employee>> departments = new Dictionary<string, List<Employee>>()
        {
            {"IT", [
                new Employee() { Id=1, Name="Rahul", Designation="Developer"},
                new Employee() { Id=2, Name="Priya", Designation="Developer"},
                new Employee() { Id=3, Name="Arjun", Designation="Team Lead"}
                ]
            },
            {"HR", [
                new Employee() { Id=10, Name="Sneha", Designation="HR-IT"},
                new Employee() { Id=12, Name="Kiran", Designation="HR-Sales"}
                ]
            },{"Operations", [
                new Employee() { Id=11, Name="Amit", Designation="Lead"},
                new Employee() { Id=13, Name="Neha", Designation="Manager"}
                ]
            }
        };
        departments.Add("Sales", [new Employee() { Id = 18, Name = "Adam", Designation = "Manager" }]);
        departments["HR"].Add(new Employee() { Id = 15, Name = "Avika", Designation = "HR-Operations" });
        int searchId = 18;
        bool found = false;
        foreach (var dep in departments)
        {
            foreach (var emp in dep.Value)
            {
                if (emp.Id == searchId) { found = true; Console.WriteLine("Found Employee"); emp.Display(); break; }
                if (found) break;
            }
        }
        if (!found) Console.WriteLine("Employee not found");

        departments["HR"].Add(departments["IT"][0]);
        departments["IT"].RemoveAt(0);

        string maxEmployeeDept = "IT";
        int totalEmpoyees = 0;
        foreach (var dep in departments)
        {
            Console.WriteLine(dep.Key + ": " + dep.Value.Count);
            if (dep.Value.Count > departments[maxEmployeeDept].Count) maxEmployeeDept = dep.Key;
            totalEmpoyees += dep.Value.Count;
        }
        Console.WriteLine("The department with the highest employee count is " + maxEmployeeDept);

        Console.WriteLine("The total number of employees across all departments is " + totalEmpoyees);
    }
}

class Ticket
{
    public int TicketId { get; set; }
    public string Description { get; set; } = "";
    public string Status { get; set; } = "Pending";
    public Ticket(int id, string description)
    {
        TicketId = id;
        Description = description;
    }
    public void Display()
    {
        Console.WriteLine($"Ticket Id:{TicketId}, Desciption:{Description}, Status:{Status}");
    }
}
class Program
{
    public static void Main()
    {
        Queue<Ticket> queue = new Queue<Ticket>();
        Stack<Ticket> stack = new Stack<Ticket>();
        queue.Enqueue(new Ticket(101, "Password reset"));
        queue.Enqueue(new Ticket(102, "Network issue"));
        queue.Enqueue(new Ticket(103, "Software installation"));
        queue.Enqueue(new Ticket(104, "Printer issue"));
        queue.Enqueue(new Ticket(105, "Email configuration"));

        queue.Enqueue(new Ticket(106, "Monitor issue"));

        for (int i = 0; i < 6; i++)
        {
            Ticket t = queue.Dequeue();
            if (i % 2 == 0) t.Status = "Resolved";
            else queue.Enqueue(t);
            if (t.Status == "Resolved") stack.Push(t);

            t.Display();
        }
        Console.WriteLine("\nPending Tickets: ");
        foreach (Ticket t in queue) { t.Display(); }
        Console.WriteLine("\nMost recently resolved Ticket: ");
        if (stack.Count != 0) stack.Peek().Display();
        else Console.WriteLine("None");

        Ticket reopen = stack.Pop();
        reopen.Status = "Pending";
        queue.Enqueue(reopen);

        Console.WriteLine("\nPending tickets: " + queue.Count);
        Console.WriteLine("Resolved tickets: " + stack.Count);
    }
}

class Program
{
    public static void Main()
    {
        Dictionary<string, HashSet<string>> registrations = new Dictionary<string, HashSet<string>>()
        {
            {"C#", ["Rahul", "Priya", "Amit"] },
            {"Angular", ["Priya", "Sneha", "Rahul"] },
            {"SQL", ["Amit", "Kiran", "Sneha"] }
        };
        registrations["C#"].Add("Lily");
        Console.WriteLine(registrations["C#"].Add("Lily"));
        registrations["SQL"].Remove("Kiran");

        HashSet<string> uniqueParticipants = new HashSet<string>(registrations["C#"]);
        uniqueParticipants.UnionWith(registrations["Angular"]);
        uniqueParticipants.UnionWith(registrations["SQL"]);
        Console.WriteLine("All Unique Participants: " + string.Join(", ", uniqueParticipants));

        HashSet<string> commonParticipants = new HashSet<string>(registrations["C#"]);
        commonParticipants.IntersectWith(registrations["Angular"]);
        Console.WriteLine("Participants attending both C# and Angular: " + string.Join(", ", commonParticipants));

        HashSet<string> attendingAllCourses = new HashSet<string>(registrations["C#"]);
        attendingAllCourses.IntersectWith(registrations["Angular"]);
        attendingAllCourses.IntersectWith(registrations["SQL"]);
        Console.WriteLine("Participants attending all three courses: " + string.Join(", ", attendingAllCourses.Count == 0 ? "None" : attendingAllCourses));

        Console.WriteLine("Coursewise participant count: ");
        foreach (var course in registrations)
        {
            Console.WriteLine(course.Key + " - " + course.Value.Count);
        }

        Console.WriteLine("Total number of unique participants: " + uniqueParticipants.Count);

    }
}