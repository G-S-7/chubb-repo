In .NET, collections group and manage multiple objects dynamically, unlike fixed-size arrays. They are split into two main categories:

* Generic Collections (System.Collections.Generic). These enforce a specific data type at compile time (e.g., List<int>). 
* Non-Generic Collections (System.Collections). These are legacy classes (e.g., ArrayList, Hashtable) that store every item as a general object. They allow mixed data types in a single collection, which requires explicit casting upon retrieval and can trigger runtime errors.



**Feature			Generic Collections				Non-Generic Collections**

Namespace		System.Collections.Generic			System.Collections

Type Safety		Strong (checked at compile time)		Weak (checked at runtime)

Boxing / Unboxing	None (value types stay unboxed)			Required for value types (hurts performance)

Casting			Not needed when reading items			Required to convert object back to original type

Common Classes		List<T>, Dictionary<TKey, TValue>, HashSet<T>	ArrayList, Hashtable, non-generic Queue/Stack





Core Generic Collections \& Practical Use Cases:



List<T> (Dynamic Array)



• How it works. Stores an ordered sequence of elements that automatically resizes as items are added or removed. Supports fast index-based access (myList\[0]).

• Practical use cases. Storing a list of products in a shopping cart, holding rows returned from a database query, or managing items that need sorting and filtering via LINQ.



Dictionary<TKey, TValue> (Key-Value Map)



• How it works. Stores pairs of unique keys and associated values using a hash table, enabling near-instantaneous (O(1)) lookups by key.

• Practical use cases. Caching user profiles mapped by UserId, looking up product prices by SKU code, or storing application configuration settings.



HashSet<T> (Unique Collection)



• How it works. An unordered collection that automatically ignores duplicate entries and supports mathematical set operations (union, intersection, difference).

• Practical use cases. Deduplicating a list of email addresses, tracking unique website visitors, or checking if a username is already taken in O(1) time.



Queue<T> (FIFO — First-In, First-Out)



• How it works. Processes items strictly in the order they arrived; elements are added at the back (Enqueue) and removed from the front (Dequeue).

• Practical use cases. Processing incoming web requests or e-commerce orders in arrival order, managing background print jobs, or implementing breadth-first search (BFS).



Stack<T> (LIFO — Last-In, First-Out)



• How it works. Reverses arrival order; elements are added (Push) and removed (Pop) from the exact same top position.

• Practical use cases. Building Undo/Redo history in a text editor, tracking browser back-button navigation, or parsing nested brackets and expressions.

