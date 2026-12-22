class Patient
{
    public int PatientId { get; }
    public string Name { get; set; } = "";
    private int age;
    public int Age
    {
        get { return age; }
        set
        {
            if (value >= 0 && value <= 120) age = value;
            else { Console.WriteLine("Age must be a positive integer not exceeding 120."); }
        }
    }
    public int NumberOfDays { get; set; } = 0;
    public int ChargePerDay { get; } = 3000;
    public Patient()
    {
        PatientId = 1;
        Name = "David";
        Age = 20;
    }
    public Patient(int patientId, string name, int age, int numberOfDays)
    {
        PatientId = patientId;
        Name = name;
        Age = age;
        NumberOfDays = numberOfDays;
    }
    public void CalculateBill()
    {
        Console.WriteLine("Total bill amount: " + (NumberOfDays * ChargePerDay) + "\n");
    }
    public void DisplayDetails()
    {
        Console.WriteLine("Patient ID: " + PatientId);
        Console.WriteLine("Name: " + Name);
        Console.WriteLine("Age: " + Age);
        Console.WriteLine("Number of Days: " + NumberOfDays);
        Console.WriteLine("Charge Per Day: " + ChargePerDay);
    }
}
class Program
{
    public static void Main()
    {
        Patient p1 = new Patient();
        Patient p2 = new Patient(2, "Krishna", 32, 2);
        p2.Age = -23;
        p1.DisplayDetails();
        p1.CalculateBill();
        p2.DisplayDetails();
        p2.CalculateBill();
    }
}

class Inventory
{
    public int ItemId { get; set; }
    public string ItemName { get; set; } = "";
    private int availablequantity;
    private int AvailableQuantity
    {
        get { return availablequantity; }
        set
        {
            if (value < 0) Console.WriteLine("Stock cannot be negative.");
            else { availablequantity = value; }
        }
    }
    public void AddStock(int quantity)
    {
        if (quantity > 0) AvailableQuantity += quantity;
        else { Console.WriteLine("Quantity to add must be a positive integer."); }
    }
    public void RemoveStock(int quantity)
    {
        if (quantity > 0) AvailableQuantity -= quantity;
        else { Console.WriteLine("Quantity to remove must be a positive integer."); }
    }
    public void DisplayStock()
    {
        Console.WriteLine($"{ItemId}: {ItemName}");
        Console.WriteLine("Available quantity: " + AvailableQuantity);
    }
}
class Program
{
    public static void Main()
    {
        Inventory item = new Inventory();
        item.ItemId = 222131;
        item.ItemName = "Ballpoint Pens";
        item.AddStock(100);
        item.AddStock(-95);
        item.RemoveStock(95);
        item.RemoveStock(6);
        item.DisplayStock();
    }
}

class Vehicle
{
    public string VehicleNumber { get; set; }
    public string Brand { get; set; }
    public string Model { get; set; }
    public Vehicle(string num, string brand, string model)
    {
        VehicleNumber = num;
        Brand = brand;
        Model = model;
    }
    public virtual void Start()
    {
        Console.WriteLine("Starting the vehicle");
    }
}
class Car : Vehicle
{
    public int NumberOfDoors { get; set; } = 4;
    public Car(string num, string brand, string model, int doors) : base(num, brand, model)
    {
        NumberOfDoors = doors;
    }
    public override void Start()
    {
        Console.WriteLine($"Starting the {NumberOfDoors}-door car {VehicleNumber} - {Brand} - {Model}");
    }
}
class Bike : Vehicle
{
    public double EngineCapacity { get; set; }
    public Bike(string num, string brand, string model, double enginecap) : base(num, brand, model)
    {
        EngineCapacity = enginecap;
    }
    public override void Start()
    {
        Console.WriteLine($"Starting the {EngineCapacity}cc bike {VehicleNumber} - {Brand} - {Model}");
    }

}
class Bus : Vehicle
{
    public int SeatingCapacity { get; set; } = 4;
    public Bus(string num, string brand, string model, int seats) : base(num, brand, model)
    {
        SeatingCapacity = seats;
    }
    public override void Start()
    {
        Console.WriteLine($"Starting the {SeatingCapacity}-seater bus {VehicleNumber} - {Brand} - {Model}");
    }
}
class Program
{
    public static void Main()
    {
        Vehicle[] vehicles = new Vehicle[3];
        vehicles[0] = new Car("AP123", "Tata", "Nexon", 6);
        vehicles[1] = new Bike("AP456", "Bajaj", "Chetak", 87.8);
        vehicles[2] = new Bus("AP789", "Tata", "Starbus", 70);
        foreach (Vehicle v in vehicles)
        {
            v.Start();
        }
    }
}

abstract class Shape
{
    public abstract double CalculateArea();
    public abstract double CalculatePerimeter();

}
class Rectangle : Shape
{
    double Length = 7;
    double Width = 8;
    public override double CalculateArea()
    {
        return Length * Width;
    }
    public override double CalculatePerimeter()
    {
        return 2 * (Length + Width);
    }
}
class Circle : Shape
{
    double Radius = 7;
    public override double CalculateArea()
    {
        return Math.PI * Radius * Radius;
    }
    public override double CalculatePerimeter()
    {
        return 2 * Math.PI * Radius;


    }
}
class Square : Shape
{
    double Side = 7;
    public override double CalculateArea()
    {
        return Side * Side;
    }
    public override double CalculatePerimeter()
    {
        return 4 * Side;
    }
}

class Program
{
    public static void Main()
    {
        Shape[] shapes = [new Rectangle(), new Circle(), new Square()];
        int c = 1;
        foreach (Shape i in shapes)
        {
            Console.WriteLine($"{c++}: Area: {i.CalculateArea()}, Perimeter: {i.CalculatePerimeter()}");
        }
    }
}

interface IFileStorage
{
    void Save(string fileName);
    void Delete(string fileName);
}

class LocalFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"File {fileName} saved to Local File System");
    }
    public void Delete(string fileName)
    {
        Console.WriteLine($"File {fileName} deleted from Local File System");
    }
}
class AzureFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"File {fileName} saved to Azure File System");
    }
    public void Delete(string fileName)
    {
        Console.WriteLine($"File {fileName} deleted from Azure File System");
    }
}
class AwsFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"File {fileName} saved to AWS File System");
    }
    public void Delete(string fileName)
    {
        Console.WriteLine($"File {fileName} deleted from AWS File System");
    }
}

class FileManager
{
    public void Upload(IFileStorage storage, string fileName)
    {
        storage.Save(fileName);
    }
    public void Delete(IFileStorage storage, string fileName)
    {
        storage.Delete(fileName);
    }
    public void Upload(IFileStorage storage, string[] fileNames)
    {
        foreach (var file in fileNames)
        {
            storage.Save(file);
        }
    }
}
class Program
{
    public static void Main()
    {
        FileManager m = new FileManager();
        LocalFileStorage l = new LocalFileStorage();
        m.Upload(l, "employee_records.xlx");
        m.Delete(l, "employee_records.xlx");
    }
}
