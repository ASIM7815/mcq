// Python for Electronics and Data Analysis MCQs - 60 Questions
// BE III Sem Regular FS-3 (2nd Year ECE)
// All 5 Units covered

const fspythonQuestions = [
  // Unit 1 (Questions 1-12)
  {
    id: 1,
    question: "Which of these is used to output text in Python?",
    options: [
      "echo",
      "print()",
      "output()",
      "show()"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "What symbol starts a comment in Python?",
    options: [
      "//",
      "/* */",
      "#",
      "--"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Which data type would represent 3.14 in Python?",
    options: [
      "str",
      "float",
      "bool",
      "int"
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "What will type(\"Hello\") return?",
    options: [
      "int",
      "float",
      "str",
      "bool"
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What does the expression 5 > 3 evaluate to?",
    options: [
      "5",
      "True",
      "False",
      "Error"
    ],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "What is the correct way to get input from a user?",
    options: [
      "input?()",
      "get()",
      "input()",
      "scan()"
    ],
    correctAnswer: 2
  },
  {
    id: 7,
    question: "In Python, which loop runs as long as a condition is true?",
    options: [
      "repeat",
      "for",
      "while",
      "loop"
    ],
    correctAnswer: 2
  },
  {
    id: 8,
    question: "What is the output of: print(2 + 3 * 4)?",
    options: [
      "14",
      "20",
      "16",
      "24"
    ],
    correctAnswer: 0
  },
  {
    id: 9,
    question: "Complete Ohm's law: V = ?",
    options: [
      "I/R",
      "I * R",
      "R / I",
      "None"
    ],
    correctAnswer: 1
  },
  {
    id: 10,
    question: "Which operator checks equality?",
    options: [
      "=",
      "==",
      "!=",
      "<>"
    ],
    correctAnswer: 1
  },
  {
    id: 11,
    question: "The following line is legal in Python: x = True or False?",
    options: [
      "Yes",
      "No",
      "Sometimes",
      "Error"
    ],
    correctAnswer: 0
  },
  {
    id: 12,
    question: "What type is returned by input() by default?",
    options: [
      "int",
      "float",
      "str",
      "bool"
    ],
    correctAnswer: 2
  },
  
  // Unit 2 (Questions 13-24)
  {
    id: 13,
    question: "What will be the output of: for i in range(3): print(\"*\", end=\"\")",
    options: [
      "* * * (with spaces)",
      "***",
      "*",
      "Error"
    ],
    correctAnswer: 1
  },
  {
    id: 14,
    question: "How many times will the inner loop execute in nested loops: for i in range(3): for j in range(i+1): print(\"*\")",
    options: [
      "3 times",
      "6 times",
      "9 times",
      "Depends on the print statement"
    ],
    correctAnswer: 1
  },
  {
    id: 15,
    question: "What does range(1, 10, 2) produce?",
    options: [
      "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]",
      "[1, 3, 5, 7, 9]",
      "[2, 4, 6, 8, 10]",
      "[1, 2, 3, 4, 5, 6, 7, 8, 9]"
    ],
    correctAnswer: 1
  },
  {
    id: 16,
    question: "What is the correct way to define a function that calculates power (P = V²/R)?",
    options: [
      "def power(V, R): return V*2/R",
      "def power(V, R): return V**2 / R",
      "function power(V, R): return V^2/R",
      "def power(V, R) return V**2/R"
    ],
    correctAnswer: 1
  },
  {
    id: 17,
    question: "What will be the output of: def add_resistors(r1, r2): return r1 + r2; result = add_resistors(100, 220); print(result)",
    options: [
      "100220",
      "320",
      "Error",
      "None"
    ],
    correctAnswer: 1
  },
  {
    id: 18,
    question: "What is a local variable?",
    options: [
      "A variable accessible throughout the entire program",
      "A variable defined inside a function that cannot be accessed outside it",
      "A variable that stores location data",
      "A variable that must be declared at the beginning of the program"
    ],
    correctAnswer: 1
  },
  {
    id: 19,
    question: "What is the index of the first element in a Python list?",
    options: [
      "1",
      "0",
      "-1",
      "First"
    ],
    correctAnswer: 1
  },
  {
    id: 20,
    question: "Which method adds an item to the end of a list?",
    options: [
      "list.add()",
      "list.insert()",
      "list.append()",
      "list.extend()"
    ],
    correctAnswer: 2
  },
  {
    id: 21,
    question: "What will voltages = [5.1, 3.3, 2.2, 4.8]; print(voltages[1:3]) output?",
    options: [
      "[5.1, 3.3]",
      "[3.3, 2.2]",
      "[5.1, 3.3, 2.2]",
      "[2.2, 4.8]"
    ],
    correctAnswer: 1
  },
  {
    id: 22,
    question: "What is the key difference between a list and a tuple?",
    options: [
      "Lists use parentheses, tuples use brackets",
      "Lists are mutable, tuples are immutable",
      "Lists can only store numbers, tuples can store any type",
      "There is no difference"
    ],
    correctAnswer: 1
  },
  {
    id: 23,
    question: "How do you access the voltage value in: component = {\"resistor\": 1000, \"voltage\": 5, \"current\": 0.005}",
    options: [
      "component.voltage",
      "component[\"voltage\"]",
      "component<voltage>",
      "component.get(voltage)"
    ],
    correctAnswer: 1
  },
  {
    id: 24,
    question: "What will this code output: specs = {\"resistor\": 330, \"capacitor\": 0.1}; specs[\"resistor\"] = 470; print(specs[\"resistor\"])",
    options: [
      "330",
      "0.1",
      "470",
      "Error"
    ],
    correctAnswer: 2
  },
  
  // Unit 3 (Questions 25-36)
  {
    id: 25,
    question: "What is the NumPy array object called?",
    options: [
      "list",
      "ndarray",
      "matrix",
      "DataFrame"
    ],
    correctAnswer: 1
  },
  {
    id: 26,
    question: "Which library must be imported to use NumPy?",
    options: [
      "import numpy as np",
      "import num as np",
      "import array as np",
      "import matrix as np"
    ],
    correctAnswer: 0
  },
  {
    id: 27,
    question: "How do you create a 1-D NumPy array from a list [1, 2, 3]?",
    options: [
      "np.array((1,2,3))",
      "np.arange(1,2,3)",
      "np.array([1,2,3])",
      "np.list([1,2,3])"
    ],
    correctAnswer: 2
  },
  {
    id: 28,
    question: "What NumPy function gives the shape of an array?",
    options: [
      "size()",
      "shape()",
      "arr.shape",
      "len(arr)"
    ],
    correctAnswer: 2
  },
  {
    id: 29,
    question: "Which indexing retrieves the first element of array arr?",
    options: [
      "arr(0)",
      "arr[0]",
      "arr.first()",
      "arr[-1]"
    ],
    correctAnswer: 1
  },
  {
    id: 30,
    question: "Slicing arr[1:4] returns:",
    options: [
      "First element only",
      "Elements at positions 1 to 3",
      "Elements at positions 2 to 4",
      "Full array"
    ],
    correctAnswer: 1
  },
  {
    id: 31,
    question: "Reshape a 1D array of size 6 into 2×3 using which method?",
    options: [
      "arr.resize(2,3)",
      "arr.reshape(2,3)",
      "reshape(arr,2,3)",
      "arr.partition(2,3)"
    ],
    correctAnswer: 1
  },
  {
    id: 32,
    question: "Which function computes the mean of array elements?",
    options: [
      "np.mean()",
      "np.average()",
      "mean()",
      "arr.sum()"
    ],
    correctAnswer: 0
  },
  {
    id: 33,
    question: "Broadcasting in NumPy means:",
    options: [
      "Printing arrays",
      "Applying operations to arrays of different shapes",
      "Copying arrays",
      "Reshaping arrays"
    ],
    correctAnswer: 1
  },
  {
    id: 34,
    question: "Element-wise multiplication of two arrays uses:",
    options: [
      "np.dot(a,b)",
      "a + b",
      "a * b",
      "np.matmul(a,b)"
    ],
    correctAnswer: 2
  },
  {
    id: 35,
    question: "The dot product of two vectors uses:",
    options: [
      "np.cross()",
      "np.dot()",
      "np.multiply()",
      "np.add()"
    ],
    correctAnswer: 1
  },
  {
    id: 36,
    question: "Which gives standard deviation of an array?",
    options: [
      "np.var()",
      "np.std()",
      "arr.std()",
      "Both B and C"
    ],
    correctAnswer: 3
  },
  
  // Unit 4 (Questions 37-48)
  {
    id: 37,
    question: "Which library do you import to use Matplotlib plotting functions?",
    options: [
      "import numpy",
      "import matplotlib.pyplot as plt",
      "import pandas as pd",
      "import matplotlib.plot as mp"
    ],
    correctAnswer: 1
  },
  {
    id: 38,
    question: "What command installs Matplotlib using pip?",
    options: [
      "pip install numpy",
      "pip install matplotlib",
      "pip install pandas",
      "pip install pyplot"
    ],
    correctAnswer: 1
  },
  {
    id: 39,
    question: "Which function creates a simple line plot?",
    options: [
      "plt.bar()",
      "plt.scatter()",
      "plt.plot()",
      "plt.hist()"
    ],
    correctAnswer: 2
  },
  {
    id: 40,
    question: "To add a title to a plot, you use:",
    options: [
      "plt.title(\"My Plot\")",
      "plt.set_title(\"My Plot\")",
      "plt.add_title(\"My Plot\")",
      "plt.text(\"My Plot\")"
    ],
    correctAnswer: 0
  },
  {
    id: 41,
    question: "Which function produces a histogram of data?",
    options: [
      "plt.plot_hist()",
      "plt.hist()",
      "plt.bar()",
      "plt.scatter()"
    ],
    correctAnswer: 1
  },
  {
    id: 42,
    question: "To change the color of a line plot, you can pass:",
    options: [
      "color='red'",
      "shape='red'",
      "style='red'",
      "type='red'"
    ],
    correctAnswer: 0
  },
  {
    id: 43,
    question: "Which plot type is best for showing the distribution of a dataset?",
    options: [
      "Line plot",
      "Histogram",
      "Scatter plot",
      "Pie chart"
    ],
    correctAnswer: 1
  },
  {
    id: 44,
    question: "A scatter plot is used to:",
    options: [
      "Compare categories",
      "Show distribution",
      "Plot two numerical variables against each other",
      "Draw bar charts"
    ],
    correctAnswer: 2
  },
  {
    id: 45,
    question: "What is the purpose of a legend in a plot?",
    options: [
      "To add gridlines",
      "To label axes",
      "To explain plotted series",
      "To change colors"
    ],
    correctAnswer: 2
  },
  {
    id: 46,
    question: "Which command adds labels to x and y axes?",
    options: [
      "plt.axis()",
      "plt.xlabel() / plt.ylabel()",
      "plt.legend()",
      "plt.title()"
    ],
    correctAnswer: 1
  },
  {
    id: 47,
    question: "To create multiple subplots in one figure, you use:",
    options: [
      "plt.sub()",
      "plt.subplot()",
      "plt.multi()",
      "plt.plot()"
    ],
    correctAnswer: 1
  },
  {
    id: 48,
    question: "To display the created plot on screen you use:",
    options: [
      "plt.show()",
      "plt.display()",
      "plt.draw()",
      "plt.plot()"
    ],
    correctAnswer: 0
  },
  
  // Unit 5 (Questions 49-60)
  {
    id: 49,
    question: "Which module is commonly used to read and write CSV files in Python?",
    options: [
      "json",
      "csv",
      "xml",
      "pickle"
    ],
    correctAnswer: 1
  },
  {
    id: 50,
    question: "To read a CSV file into a list of dictionaries, you would use:",
    options: [
      "csv.writer()",
      "csv.DictReader()",
      "csv.Read()",
      "csv.open()"
    ],
    correctAnswer: 1
  },
  {
    id: 51,
    question: "Which library is best for numerical simulations like an RC circuit decay?",
    options: [
      "matplotlib",
      "numpy",
      "random",
      "datetime"
    ],
    correctAnswer: 1
  },
  {
    id: 52,
    question: "In an RC discharge simulation, the voltage across the capacitor typically decreases:",
    options: [
      "linearly",
      "exponentially",
      "randomly",
      "stays constant"
    ],
    correctAnswer: 1
  },
  {
    id: 53,
    question: "Which of the following is NOT part of a basic data analysis pipeline?",
    options: [
      "Load data",
      "Clean data",
      "Analyze data",
      "Encrypt data"
    ],
    correctAnswer: 3
  },
  {
    id: 54,
    question: "To handle errors without crashing a program, you'd use:",
    options: [
      "if statements only",
      "try/except blocks",
      "switch/case",
      "goto statements"
    ],
    correctAnswer: 1
  },
  {
    id: 55,
    question: "What does try in a try/except block do?",
    options: [
      "Creates a loop",
      "Attempts code that might cause an error",
      "Writes to a file",
      "Deletes data"
    ],
    correctAnswer: 1
  },
  {
    id: 56,
    question: "Which function loads CSV data into a Pandas DataFrame?",
    options: [
      "pd.load_csv()",
      "pd.read_csv()",
      "pd.open()",
      "pd.import_csv()"
    ],
    correctAnswer: 1
  },
  {
    id: 57,
    question: "When cleaning data, which of these might you do?",
    options: [
      "Remove missing values",
      "Add random noise",
      "Encrypt columns",
      "Delete the entire dataset"
    ],
    correctAnswer: 0
  },
  {
    id: 58,
    question: "What type of plot is best for showing trends over time?",
    options: [
      "Pie chart",
      "Line plot",
      "Bar chart",
      "Histogram"
    ],
    correctAnswer: 1
  },
  {
    id: 59,
    question: "A mini-project that analyzes Arduino temperature data would likely use:",
    options: [
      "File I/O",
      "Loops & arrays",
      "Plotting libraries",
      "All of the above"
    ],
    correctAnswer: 3
  },
  {
    id: 60,
    question: "If an error occurs and you want to show a friendly message instead of crashing, you'd use:",
    options: [
      "raise",
      "print_error()",
      "try/except",
      "input()"
    ],
    correctAnswer: 2
  }
];
