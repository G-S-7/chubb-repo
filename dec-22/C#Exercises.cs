using ConsoleApp1;
using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    class Student
    {
        public string Id { get; set; }
        public string Name { get; set; }
        public int Marks1 { get; set; }
        public int Marks2 { get; set; }
        public int Marks3 { get; set; }

        private int CalculateTotal()
        {
            return Marks1 + Marks2 + Marks3;
        }
        private decimal CalculateAverage()
        {
            return CalculateTotal() / 3;
        }
        public void DisplayDetails()
        {
            Console.WriteLine("Student ID:" + Id);
            Console.WriteLine("Name: " + Name);
            Console.WriteLine("Marks scored in test 1: " + Marks1);
            Console.WriteLine("Marks scored in test 2: " + Marks2);
            Console.WriteLine("Marks scored in test 3: " + Marks3);
            Console.WriteLine("Average Score: " + CalculateAverage());
        }
    }
    public class Program
    {
        public static void Main()
        {
            Student s1 = new Student();
            s1.Id = "VE13";
            s1.Name = "Tara";
            s1.Marks1 = 100;
            s1.Marks2 = 87;
            s1.Marks3 = 79;

            Student s2 = new Student();
            s2.Id = "VE17";
            s2.Name = "Adam";
            s2.Marks1 = 97;
            s2.Marks2 = 72;
            s2.Marks3 = 80;

            s1.DisplayDetails();
            Console.WriteLine();
            s2.DisplayDetails();
        }
    }

    class Rectangle
    {
        public int Length;
        public int Width;
        public int CalculateArea()
        {
            return Length * Width;
        }
        public int CalculatePerimeter()
        {
            return 2 * (Length + Width);
        }
    }

    public class Program
    {
        public static void Main()
        {
            Rectangle rectangle = new Rectangle();
            rectangle.Length = 100;
            rectangle.Width = 150;
            Console.WriteLine("Area: " + rectangle.CalculateArea() + " sq m");
            Console.WriteLine("Perimeter: " + rectangle.CalculatePerimeter() + " m");

            Rectangle square = new Rectangle();
            square.Length = square.Width = 100;
            Console.WriteLine("Area: " + square.CalculateArea() + " sq m");
            Console.WriteLine("Perimeter: " + square.CalculatePerimeter() + " m");
        }
    }

    class Vehicle
    {
        public string RegNum { get; set; }
        public string Brand { get; set; }
        public string Model { get; set; }
        public int Speed { get; private set; } = 0;

        public void Accelerate(int v)
        {
            Speed += v;
        }
        public void Brake(int v)
        {
            if (Speed >= v) Speed -= v;
            else Speed = 0;
        }
        public void DisplayDetails()
        {
            Console.WriteLine(RegNum + " - " + Brand + " " + Model);
            Console.WriteLine("Speed: " + Speed);
        }
    }
    public class Program
    {
        public static void Main()
        {
            Vehicle v1 = new Vehicle();
            v1.RegNum = "AP2b5334";
            v1.Brand = "Maruti Suzuki";
            v1.Model = "I10";
            v1.Accelerate(60);
            v1.Brake(100);
            v1.DisplayDetails();

            Vehicle v2 = new Vehicle();
            v1.RegNum = "AP2b5344";
            v1.Brand = "Tata";
            v1.Model = "Tiago";
            v1.Accelerate(60);
            v1.Brake(20);
            v1.DisplayDetails();
        }
    }
    class Book
    {
        public int BookId { get; set; }
        public string Title { get; set; }
        public string Author { get; set; }
        public bool IsAvailable { get; private set; } = true;

        public void BorrowBook()
        {
            if (IsAvailable)
            {
                Console.WriteLine("Borrowing book...");
                IsAvailable = false;
                Console.WriteLine("Borrowed book successfully.");
            }
            else
            {
                Console.WriteLine("The book is unavailable ");
            }
        }
        public void ReturnBook()
        {
            IsAvailable = true;
            Console.WriteLine("Returned book successfully.");
        }
        public void DisplayDetails()
        {
            Console.WriteLine("Book " + BookId + " - " + Title + " by " + Author);
            Console.WriteLine((IsAvailable) ? "Available" : "Not Available");
        }
    }

    public class Program
    {

        public static void Main()
        {
            Book b1 = new Book();
            b1.BookId = 909;
            b1.Title = "Wise and Otherwise";
            b1.Author = "Sudha Murthy";
            b1.BorrowBook();
            b1.DisplayDetails();
            b1.ReturnBook();
            b1.DisplayDetails();
        }
    }
    class HotelRoom
    {
        public int RoomNumber { get; set; }
        public string RoomType { get; set; }
        public int PricePerNight { get; set; }
        public bool IsOccupied { get; private set; } = false;

        public void CheckIn()
        {
            if (!IsOccupied)
            {
                IsOccupied = true;
                Console.WriteLine("Booked room successfully.");
            }
            else
            {
                Console.WriteLine("The room is unavailable.");
            }
        }
        public void CheckOut()
        {
            IsOccupied = false;
            Console.WriteLine("Checked out successfully.");
        }

        public int CalculateBill(int nights)
        {
            return nights * PricePerNight;
        }

        public void DisplayDetails()
        {
            Console.WriteLine("Room Number " + RoomNumber + " - " + RoomType);
            Console.WriteLine((!IsOccupied) ? "Available" : "Not Available");
        }
    }

    public class Program
    {
        public static void Main()
        {
            HotelRoom room = new HotelRoom();
            room.RoomNumber = 501;
            room.RoomType = "Luxury";
            room.PricePerNight = 10000;
            room.DisplayDetails();
            Console.WriteLine("Total Bill: Rs." + room.CalculateBill(3));
            room.CheckIn();
            room.CheckOut();
        }
    }
}
