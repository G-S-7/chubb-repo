class Program
{
    public static void Main()
    {
        List<string> studentNames = new List<string> { "Rahul", "Priya", "Arjun", "Sneha", "Kiran" };
        studentNames.AddRange(new string[] { "Manoj", "Sonam" });
        studentNames.Insert(2, "Lily");
        studentNames.Remove("Arjun");
        studentNames.Insert(studentNames.IndexOf("Priya"), "Anjali"); studentNames.Remove("Priya");
        Console.WriteLine(studentNames.Contains("Sneha"));
        studentNames.Sort();
        foreach (string student in studentNames)
        {
            Console.WriteLine(student);
        }
        Console.WriteLine(studentNames.Count());

        Dictionary<string, int> products = new Dictionary<string, int>(){
            { "Laptop", 55000 } ,
            { "Mouse", 800},
            {"Keyboard", 1500 },
            {"Monitor", 12000 },
            {"Headphones", 2500 }
        };
        products.Add("Webcam", 3000);
        products["Laptop"] = 52000;
        products.Remove("Mouse");
        Console.WriteLine(products["Monitor"]);
        Console.WriteLine(products.ContainsKey("Printer"));
        Console.WriteLine(products.TryAdd("Keyboard", 2000));
        Console.WriteLine(products.TryGetValue("Printer", out int value));
        Console.WriteLine(value);
        foreach (var item in products)
        {
            Console.WriteLine(item.Key + " - " + item.Value);
        }
        Console.WriteLine(products.Count);

        Dictionary<string, List<string>> departmentEmps = new Dictionary<string, List<string>>
        {
            {"IT", ["Rahul", "Priya", "Arjun"]  },
            {"HR", ["Sneha", "Kiran"]  },
            {"Finance", ["Amit", "Neha"] }
        };
        departmentEmps["IT"].Add("Meera");
        departmentEmps["HR"].Remove("Kiran");
        departmentEmps["Marketing"] = ["Prakash", "Zoya"];
        Console.WriteLine(departmentEmps["IT"]);
        foreach (var dep in departmentEmps)
        {
            Console.WriteLine(dep.Key + ": " + dep.Value.Count);
            foreach (string emp in dep.Value)
            {
                Console.WriteLine(emp);
            }
            Console.WriteLine();
        }
    }
}