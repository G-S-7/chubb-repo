using System;
using System.Data;
using Microsoft.Data.SqlClient;

class Program
{
    static string connectionString =
        @"Server=(localdb)\MSSQLLocalDB;Database=LibraryPracticeDB;Integrated Security=True;TrustServerCertificate=True;";

    static void Main(string[] args)
    {
        try
        {
            using SqlConnection connection =
                new SqlConnection(connectionString);

            // Exercise 1: Connection
            connection.Open();
            Console.WriteLine("Connection opened: " + connection.State);

            // Exercise 2: Read all books
            DisplayBooks(connection);

            // Exercise 3: Filter books
            Console.Write("\nEnter a category: ");
            string category = Console.ReadLine() ?? "";

            FilterBooks(connection, category);

            // Exercise 4: Insert book
            int bookId = InsertBook(connection);

            // Exercise 5: Update and delete
            UpdateBook(connection, bookId);
            DeleteBook(connection, bookId);

            // Exercise 6: Count books
            CountBooks(connection);

            // Exercise 7: Transactions
            Console.WriteLine("\nFirst borrowing attempt:");
            BorrowBook(connection, 1, "L003", "Anil");

            Console.WriteLine("\nSecond borrowing attempt:");
            BorrowBook(connection, 1, "L003", "Anil");

            connection.Close();
            Console.WriteLine("\nConnection closed: " + connection.State);
        }
        catch (SqlException ex)
        {
            Console.WriteLine("Database Error: " + ex.Message);
        }
        catch (Exception ex)
        {
            Console.WriteLine("Error: " + ex.Message);
        }
    }

    // Exercise 2: Display all books
    static void DisplayBooks(SqlConnection connection)
    {
        string query = "SELECT Id, Title, Category, AvailableCopies FROM Books";

        using SqlCommand command = new SqlCommand(query, connection);
        using SqlDataReader reader = command.ExecuteReader();

        Console.WriteLine("\nAll Books:");

        while (reader.Read())
        {
            Console.WriteLine(
                $"Book ID: {reader["Id"]}\n" +
                $"Title: {reader["Title"]}\n" +
                $"Category: {reader["Category"]}\n" +
                $"Available Copies: {reader["AvailableCopies"]}\n"
            );
        }
    }

    // Exercise 3: Filter by category
    static void FilterBooks(SqlConnection connection, string category)
    {
        string query =
            "SELECT Id, Title, Category, AvailableCopies FROM Books WHERE Category = @Category";

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@Category", SqlDbType.NVarChar, 50)
            .Value = category;

        using SqlDataReader reader = command.ExecuteReader();

        if (!reader.HasRows)
        {
            Console.WriteLine("No books found");
            return;
        }

        Console.WriteLine("\nMatching Books:");

        while (reader.Read())
        {
            Console.WriteLine(
                $"Book ID: {reader["Id"]}\n" +
                $"Title: {reader["Title"]}\n" +
                $"Category: {reader["Category"]}\n" +
                $"Available Copies: {reader["AvailableCopies"]}\n"
            );
        }
    }

    // Exercise 4: Insert book
    static int InsertBook(SqlConnection connection)
    {
        string query = @"
            INSERT INTO Books (Title, Category, AvailableCopies)
            VALUES (@Title, @Category, @AvailableCopies);

            SET @NewId = CAST(SCOPE_IDENTITY() AS INT);";

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@Title", SqlDbType.NVarChar, 100)
            .Value = "Data Structures";

        command.Parameters.Add("@Category", SqlDbType.NVarChar, 50)
            .Value = "Technology";

        command.Parameters.Add("@AvailableCopies", SqlDbType.Int)
            .Value = 5;

        SqlParameter idParameter =
            command.Parameters.Add("@NewId", SqlDbType.Int);

        idParameter.Direction = ParameterDirection.Output;

        int rows = command.ExecuteNonQuery();
        int newId = Convert.ToInt32(idParameter.Value);

        Console.WriteLine($"\nInserted Rows: {rows}");
        Console.WriteLine($"Inserted Book ID: {newId}");

        return newId;
    }

    // Exercise 5: Update book
    static void UpdateBook(SqlConnection connection, int bookId)
    {
        string query = @"
            UPDATE Books
            SET AvailableCopies = @Copies
            WHERE Id = @BookId";

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@Copies", SqlDbType.Int).Value = 7;
        command.Parameters.Add("@BookId", SqlDbType.Int).Value = bookId;

        int rows = command.ExecuteNonQuery();

        Console.WriteLine($"\nUpdated Rows: {rows}");
    }

    // Exercise 5: Delete book
    static void DeleteBook(SqlConnection connection, int bookId)
    {
        string query = "DELETE FROM Books WHERE Id = @BookId";

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@BookId", SqlDbType.Int).Value = bookId;

        int rows = command.ExecuteNonQuery();

        Console.WriteLine($"Deleted Rows: {rows}");
    }

    // Exercise 6: Count books
    static void CountBooks(SqlConnection connection)
    {
        string query = "SELECT COUNT(*) FROM Books";

        using SqlCommand command = new SqlCommand(query, connection);

        int count = Convert.ToInt32(command.ExecuteScalar());

        Console.WriteLine($"\nTotal Books: {count}");
    }

    // Exercise 7: Borrow book using transaction
    static void BorrowBook(
        SqlConnection connection,
        int bookId,
        string loanCode,
        string borrower)
    {
        using SqlTransaction transaction = connection.BeginTransaction();

        try
        {
            // Step 1: Reduce available copies
            string updateQuery = @"
                UPDATE Books
                SET AvailableCopies = AvailableCopies - 1
                WHERE Id = @BookId
                AND AvailableCopies > 0";

            using SqlCommand updateCommand =
                new SqlCommand(updateQuery, connection, transaction);

            updateCommand.Parameters.Add("@BookId", SqlDbType.Int)
                .Value = bookId;

            int rows = updateCommand.ExecuteNonQuery();

            if (rows == 0)
            {
                throw new Exception(
                    "Book not found or no copies available");
            }

            // Step 2: Insert loan
            string insertQuery = @"
                INSERT INTO BookLoans (LoanCode, BookId, Borrower)
                VALUES (@LoanCode, @BookId, @Borrower)";

            using SqlCommand insertCommand =
                new SqlCommand(insertQuery, connection, transaction);

            insertCommand.Parameters.Add("@LoanCode", SqlDbType.NVarChar, 20)
                .Value = loanCode;

            insertCommand.Parameters.Add("@BookId", SqlDbType.Int)
                .Value = bookId;

            insertCommand.Parameters.Add("@Borrower", SqlDbType.NVarChar, 100)
                .Value = borrower;

            insertCommand.ExecuteNonQuery();

            // Step 3: Commit both operations
            transaction.Commit();

            Console.WriteLine("Loan processed successfully");
            Console.WriteLine("Transaction committed");
        }
        catch (Exception ex)
        {
            transaction.Rollback();

            Console.WriteLine("Error: " + ex.Message);
            Console.WriteLine("Transaction rolled back");
        }

        // Verify stock after transaction
        DisplayStock(connection, bookId);
    }

    static void DisplayStock(SqlConnection connection, int bookId)
    {
        string query =
            "SELECT AvailableCopies FROM Books WHERE Id = @BookId";

        using SqlCommand command = new SqlCommand(query, connection);

        command.Parameters.Add("@BookId", SqlDbType.Int)
            .Value = bookId;

        object? result = command.ExecuteScalar();

        if (result != null && result != DBNull.Value)
        {
            Console.WriteLine(
                $"Book ID {bookId} Available Copies: {result}");
        }
        else
        {
            Console.WriteLine("Book not found");
        }
    }
}