using Dapper;
using LibraryDapper;
using Microsoft.Data.SqlClient;
using System;
using System.Data;

class Program
{
    static string connectionString =
        "Server=(localdb)\\MSSQLLocalDB;Database=LibraryPracticeDB;Integrated Security=True;TrustServerCertificate=True;";

    static async Task Main(string[] args)
    {
        try
        {
            using SqlConnection connection =
                new SqlConnection(connectionString);

            await connection.OpenAsync();

            Console.WriteLine("Connected successfully");

            // 1. Object mapping
            DisplayBooks(connection);

            // 2. Read by ID
            Console.Write("\nEnter Book ID: ");

            if (int.TryParse(Console.ReadLine(), out int id))
            {
                GetBookById(connection, id);
            }
            else
            {
                Console.WriteLine("Invalid Book ID");
            }

            // 3. Insert and update
            int newBookId = InsertBook(connection);

            UpdateBook(connection, newBookId);

            // 4. Delete
            DeleteBook(connection, newBookId);

            // 5. Asynchronous operations
            await AsyncOperations(connection);
        }
        catch (Exception ex)
        {
            Console.WriteLine("Error: " + ex.Message);
        }
    }

    // Exercise 1: Retrieve all books
    static void DisplayBooks(SqlConnection connection)
    {
        string query = "SELECT * FROM Books ORDER BY Id";

        var books = connection.Query<Book>(query);

        Console.WriteLine("\nAll Books:");

        foreach (var book in books)
        {
            Console.WriteLine(
                $"{book.Id} | {book.Title} | " +
                $"{book.Category} | {book.AvailableCopies}");
        }
    }

    // Exercise 2: Read book by ID
    static void GetBookById(SqlConnection connection, int id)
    {
        string query = "SELECT * FROM Books WHERE Id = @Id";

        var book = connection.QueryFirstOrDefault<Book>(
            query,
            new { Id = id });

        if (book == null)
        {
            Console.WriteLine("Book not found");
            return;
        }

        Console.WriteLine($"\nBook ID: {book.Id}");
        Console.WriteLine($"Title: {book.Title}");
        Console.WriteLine($"Category: {book.Category}");
        Console.WriteLine($"Available Copies: {book.AvailableCopies}");
    }

    // Exercise 3: Insert book
    static int InsertBook(SqlConnection connection)
    {
        string query = @"
            INSERT INTO Books (Title, Category, AvailableCopies)
            VALUES (@Title, @Category, @AvailableCopies);

            SET @NewId = CAST(SCOPE_IDENTITY() AS INT);";

        var parameters = new DynamicParameters();

        parameters.Add("@Title", "Computer Networks");
        parameters.Add("@Category", "Technology");
        parameters.Add("@AvailableCopies", 4);

        parameters.Add(
            "@NewId",
            dbType: DbType.Int32,
            direction: ParameterDirection.Output
        );

        int rows = connection.Execute(query, parameters);

        int newId = parameters.Get<int>("@NewId");

        Console.WriteLine($"\nInserted Rows: {rows}");
        Console.WriteLine($"Inserted Book ID: {newId}");

        return newId;
    }

    // Exercise 3: Update book
    static void UpdateBook(SqlConnection connection, int bookId)
    {
        string query = @"
            UPDATE Books
            SET AvailableCopies = @AvailableCopies
            WHERE Id = @Id";

        int rows = connection.Execute(query, new
        {
            AvailableCopies = 9,
            Id = bookId
        });

        Console.WriteLine($"Updated Rows: {rows}");
    }

    // Exercise 4: Delete book
    static void DeleteBook(SqlConnection connection, int bookId)
    {
        string query = "DELETE FROM Books WHERE Id = @Id";

        int rows = connection.Execute(query, new
        {
            Id = bookId
        });

        Console.WriteLine($"Deleted Rows: {rows}");
    }

    // Exercise 5: Asynchronous operations
    static async Task AsyncOperations(SqlConnection connection)
    {
        Console.WriteLine("\nAsynchronous Operations:");

        string insertQuery = @"
            INSERT INTO Books (Title, Category, AvailableCopies)
            VALUES (@Title, @Category, @AvailableCopies)";

        int rows = await connection.ExecuteAsync(
            insertQuery,
            new
            {
                Title = "Nature Guide",
                Category = "Science",
                AvailableCopies = 3
            });

        Console.WriteLine($"Async Inserted Rows: {rows}");

        var books = await connection.QueryAsync<Book>(
            "SELECT * FROM Books ORDER BY Id");

        Console.WriteLine("\nBooks After Async Insert:");

        foreach (var book in books)
        {
            Console.WriteLine(
                $"{book.Id} | {book.Title} | " +
                $"{book.Category} | {book.AvailableCopies}");
        }
    }
}