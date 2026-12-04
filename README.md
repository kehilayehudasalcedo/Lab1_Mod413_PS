# Inventory Tracker - TypeScript and Object-Oriented Programming
## Inventory Tracker - TypeScript and Object-Oriented Programming

#### Project Overview 
This project is a simple object-oriented inventory tracker built with TypeScript. It manages both physical products and digital products, calculates applicable taxes based on product type, applies discounts, and sorts inventory items using modular code structure.
#### Folder Structure 
inventory-tracker/ 
src/interfaces/DiscountableProduct.ts 
src/models/Product.ts 
src/models/PhysicalProduct.ts 
src/models/DigitalProduct.ts 
src/utils/taxCalculator.ts 
src/utils/productSorter.ts 
src/main.ts tsconfig.json
#### Setup and Installation
1.	Initialize the Node project: npm init -y
2.	Install TypeScript and Node types: npm install typescript @types/node --save-dev
3.	Create TypeScript configuration: npx tsc --init
#### How to Compile and Run
1.	Compile TypeScript files into JavaScript: npx tsc
2.	Run the compiled program in the console: node dist/main.js
#### Features Implemented
•	Base Product class with encapsulated price and formatted display details.
•	PhysicalProduct subclass with weight formatting in kilograms, 10% tax calculation, manual discount method via DiscountableProduct interface, and automatic 15% bulk weight discount for items over 5 kg.
•	DigitalProduct subclass with file size formatting in megabytes and 0% tax calculation.
•	Utility modules for calculating tax polymorphically and sorting products by price or name.
### Reflexions
In my inventory tracker code, TypeScript enforces type safety by checking every variable, property, and function input before the program runs. For example, inside the Product class in src/models/Product.ts, I defined sku as string, name as string, and price as number. Because of these rules, TypeScript stops me immediately in Visual Studio Code if I accidentally type a word instead of a number for the price when creating a new Laptop Pro or Standing Desk in src/main.ts. Also, in src/utils/taxCalculator.ts, the calculateTax function only accepts a Product object and guarantees it will return a number. Similarly, the DiscountableProduct interface in src/interfaces/DiscountableProduct.ts forces PhysicalProduct to include an applyDiscount method that accepts a number. This prevents silly mistakes, catches broken connections between files early, and makes sure all parts of my inventory system fit together safely without crashing at runtime.

Inheritance reduced code duplication because I wrote the common properties and actions only one time inside the parent class Product in src/models/Product.ts, instead of copying and pasting them into every product file. Both PhysicalProduct and DigitalProduct use the extends keyword to inherit sku, name, price, the constructor setup, the displayDetails method, and the basePrice getter directly from Product. In src/models/PhysicalProduct.ts and src/models/DigitalProduct.ts, I used the super keyword inside their constructors to send sku, name, and price straight up to the Product parent class. Because of this, PhysicalProduct only needed to define its own unique weight property and formattedWeight getter, while DigitalProduct only needed to define its fileSize property and formattedFileSize getter. If I ever need to change how displayDetails formats the SKU or name, I only edit Product.ts once and both child classes update automatically.


Encapsulation and access modifiers act like safety locks that protect the important data inside my product classes from accidental changes. In src/models/Product.ts, I made sku and name public so any file like src/main.ts or src/utils/productSorter.ts can easily read and print them. However, I marked price as protected so that child classes like PhysicalProduct can modify the price inside applyDiscount, while outside files cannot randomly overwrite the price without using approved discount rules. I also created a public basePrice getter so external functions can read the price safely without changing it. Furthermore, in PhysicalProduct.ts and DigitalProduct.ts, I made weight and fileSize private. This means nothing outside those specific classes can directly mess with the numbers or break the formatting, forcing external code to use the clean formattedWeight and formattedFileSize getters instead.


Polymorphism makes adding a new SubscriptionProduct extremely easy because the rest of my system already knows how to work with any class that extends Product. To add SubscriptionProduct, I would simply create a new file in src/models/SubscriptionProduct.ts that extends Product, add its own billing cycle property, and override the getPriceWithTax method with its specific tax rule. Because of polymorphism, I would not need to rewrite src/utils/taxCalculator.ts at all, since calculateTax accepts any Product object and automatically calls the right getPriceWithTax version for that specific child. Likewise, in src/main.ts, my inventory array holds Product items, so I could drop a new SubscriptionProduct straight into that same list. The existing for loop, displayDetails call, and sorting functions in src/utils/productSorter.ts would all work immediately without changing existing code.

.
