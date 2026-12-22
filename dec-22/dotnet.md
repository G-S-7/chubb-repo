.NET Framework is Microsoft's original .NET implementation, released in 2002. It provides a runtime and class library for developing Windows applications.

.NET Core is an open-source development platform introduced by Microsoft in 2016. It evolved into modern .NET for developing web applications, cloud services and console applications.



.NET Framework vs .NET Core:

.NET Core and .NET Framework are Microsoft development platforms used to build and run applications. They differ in platform compatibility, deployment and supported application models. 



|.NET Core|.NET Framework|
|-|-|
|.NET Core provides cross-platform support(Windows, Linux and macOS) and flexible deployment.|.NET Framework primarily supports existing Windows applications.|
|It evolved into modern .NET for developing web applications, cloud services and console applications.|It is used for developing Web, console and Windows desktop applications.|
|It supports framework-dependent and self-contained deployment.|It requires a compatible .NET Framework runtime for deployment.|



Common Language Runtime (CLR):

The Common Language Runtime (CLR) is the managed execution environment of .NET. It manages programs written in languages such as C#, VB.NET and F#. 

* Uses Just-in-Time (JIT) compilation in the typical execution model.
* Provides memory management, type safety and exception handling.



Managed Code and Garbage Collection:

Managed code executes under the control of the CLR and benefits from its runtime services.

* C# programs are typically executed as managed code. 
* Managed object memory is automatically maintained by the runtime.



Key Components of CLR:

The following components and services support managed code execution.

1\. Just-in-Time (JIT) Compiler: The JIT compiler translates IL into machine code for the target processor at runtime.



2\. Garbage Collector (GC): The garbage collector automatically manages memory on the managed heap and reclaims memory occupied by unreachable objects.

* Reduces common memory management errors.
* Provides multithreading support.
* Supports debugging, profiling and runtime diagnostics.



3\. Common Type System (CTS): The CTS defines how types are declared and used across .NET languages.

It classifies types into two main categories:

* Value Types Variables contain their values directly. Examples include int, float, bool and structs.
* Reference Types Variables hold references to objects. Examples include classes, strings and arrays.

Note: Value types are not always stored on the stack. Their storage location depends on how they are used.



4\. Common Language Specification (CLS): The CLS defines a subset of CTS rules that supports interoperability between .NET languages.

* Defines common rules for publicly exposed types and members.
* Enables CLS-compliant libraries to be used across supporting .NET languages.



5\. Exception Handling: The CLR provides a common mechanism for handling runtime exceptions. C# exposes this mechanism through constructs such as try, catch and finally.



.NET SDK

The .NET SDK includes all essentials you need to build, develop, test, and publish .NET applications.

Components:

Everything in the .NET Runtime

C# / F# / VB compilers

dotnet CLI (e.g., dotnet build, dotnet run, dotnet publish)

Project templates (like ASP.NET Web API, Console App, etc.)



.NET Runtime

The .NET Runtime is what you need to run applications that are built with .NET. It contains everything required to execute .NET apps:

CLR (Common Language Runtime)

Core libraries (e.g., System.\*, Microsoft.\*)

JIT (Just-In-Time) compiler

Garbage Collector (GC)



C# compilation process

1. Compilation: The C# compiler generates Common Intermediate Language (CIL) and metadata stored in an assembly.
2. Code Loading: The CLR loads the required assemblies and uses metadata to identify types and members.
3. JIT Compilation: The JIT compiler converts IL methods into native machine code as needed.
4. Execution: The processor executes native code while the CLR provides runtime services.
5. Memory Management: The garbage collector reclaims memory occupied by unreachable managed objects.

Note: Modern .NET also supports Native AOT compilation, which generates native code before execution.

