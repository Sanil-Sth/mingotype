/**
 * codeSnippets.js — small, complete programs in four languages: JavaScript,
 * Python, Java and C. They are original examples written for this project.
 *
 * Every program:
 *  - starts with a comment line that says what the program does,
 *  - is real, correctly indented code that compiles or runs on its own,
 *  - has no blank lines inside it (blank lines are only placed *between*
 *    programs when the typing test chains them together).
 *
 * The text is stored exactly as it would appear in a file (line breaks and
 * indentation included). `utils/text.js` turns it into typeable tokens.
 * Template literals use String.raw so backslashes such as "\n" stay literal.
 */

import { LENGTH_LIMITS } from '../config.js';
import { classifyLength } from '../utils/text.js';

const JS_PROGRAMS = [
  String.raw`// Sum all numbers in an array
function sum(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}
console.log(sum([1, 2, 3, 4]));`,

  String.raw`// Check whether a number is even
function isEven(n) {
  return n % 2 === 0;
}
console.log(isEven(10));
console.log(isEven(7));`,

  String.raw`// Find the largest number in a list
function findMax(values) {
  let max = values[0];
  for (let i = 1; i < values.length; i++) {
    if (values[i] > max) {
      max = values[i];
    }
  }
  return max;
}
console.log(findMax([3, 9, 4]));`,

  String.raw`// Count how many times each word appears
function countWords(text) {
  const counts = {};
  for (const word of text.split(" ")) {
    counts[word] = (counts[word] || 0) + 1;
  }
  return counts;
}
console.log(countWords("a b a"));`,

  String.raw`// Reverse a string
function reverse(text) {
  return text.split("").reverse().join("");
}
console.log(reverse("flamingo"));`,

  String.raw`// Print the first ten Fibonacci numbers
let a = 0;
let b = 1;
for (let i = 0; i < 10; i++) {
  console.log(a);
  [a, b] = [b, a + b];
}`,

  String.raw`// Binary search in a sorted array
function binarySearch(items, target) {
  let low = 0;
  let high = items.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (items[mid] === target) return mid;
    if (items[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
console.log(binarySearch([1, 3, 5, 7], 5));`,

  String.raw`// Check if a word is a palindrome
function isPalindrome(word) {
  const clean = word.toLowerCase();
  return clean === clean.split("").reverse().join("");
}
console.log(isPalindrome("Level"));`,

  String.raw`// Fizz and buzz game from 1 to 15
for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}`,

  String.raw`// Calculate the factorial of a number
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));`,

  String.raw`// Remove duplicate values from an array
function unique(items) {
  return [...new Set(items)];
}
console.log(unique([1, 2, 2, 3, 3, 3]));`,

  String.raw`// Bubble sort an array in place
function bubbleSort(items) {
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items.length - i - 1; j++) {
      if (items[j] > items[j + 1]) {
        [items[j], items[j + 1]] = [items[j + 1], items[j]];
      }
    }
  }
  return items;
}
console.log(bubbleSort([5, 2, 9, 1]));`,
];

const PYTHON_PROGRAMS = [
  String.raw`# Sum all numbers in a list
def total(numbers):
    result = 0
    for n in numbers:
        result += n
    return result
print(total([1, 2, 3, 4]))`,

  String.raw`# Check whether a number is even
def is_even(n):
    return n % 2 == 0
print(is_even(10))
print(is_even(7))`,

  String.raw`# Find the largest number in a list
def find_max(values):
    largest = values[0]
    for v in values[1:]:
        if v > largest:
            largest = v
    return largest
print(find_max([3, 9, 4]))`,

  String.raw`# Count how many times each word appears
def count_words(text):
    counts = {}
    for word in text.split(" "):
        counts[word] = counts.get(word, 0) + 1
    return counts
print(count_words("a b a"))`,

  String.raw`# Reverse a string
def reverse(text):
    return text[::-1]
print(reverse("flamingo"))`,

  String.raw`# Print the first ten Fibonacci numbers
a, b = 0, 1
for _ in range(10):
    print(a)
    a, b = b, a + b`,

  String.raw`# Binary search in a sorted list
def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
print(binary_search([1, 3, 5, 7], 5))`,

  String.raw`# Check if a word is a palindrome
def is_palindrome(word):
    clean = word.lower()
    return clean == clean[::-1]
print(is_palindrome("Level"))`,

  String.raw`# Fizz and buzz game from 1 to 15
for i in range(1, 16):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,

  String.raw`# Calculate the factorial of a number
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
print(factorial(5))`,

  String.raw`# Remove duplicate values but keep the order
def unique(items):
    return list(dict.fromkeys(items))
print(unique([1, 2, 2, 3, 3, 3]))`,

  String.raw`# Bubble sort a list in place
def bubble_sort(items):
    for i in range(len(items)):
        for j in range(len(items) - i - 1):
            if items[j] > items[j + 1]:
                items[j], items[j + 1] = items[j + 1], items[j]
    return items
print(bubble_sort([5, 2, 9, 1]))`,
];

const JAVA_PROGRAMS = [
  String.raw`// Sum all numbers in an array
public class Main {
    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 4};
        int total = 0;
        for (int n : numbers) {
            total += n;
        }
        System.out.println(total);
    }
}`,

  String.raw`// Check whether a number is even
public class Main {
    static boolean isEven(int n) {
        return n % 2 == 0;
    }
    public static void main(String[] args) {
        System.out.println(isEven(10));
        System.out.println(isEven(7));
    }
}`,

  String.raw`// Find the largest number in an array
public class Main {
    public static void main(String[] args) {
        int[] values = {3, 9, 4};
        int max = values[0];
        for (int i = 1; i < values.length; i++) {
            if (values[i] > max) {
                max = values[i];
            }
        }
        System.out.println(max);
    }
}`,

  String.raw`// Reverse a string
public class Main {
    public static void main(String[] args) {
        String text = "flamingo";
        String reversed = new StringBuilder(text).reverse().toString();
        System.out.println(reversed);
    }
}`,

  String.raw`// Print the first ten Fibonacci numbers
public class Main {
    public static void main(String[] args) {
        int a = 0;
        int b = 1;
        for (int i = 0; i < 10; i++) {
            System.out.println(a);
            int next = a + b;
            a = b;
            b = next;
        }
    }
}`,

  String.raw`// Calculate the factorial of a number
public class Main {
    static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
    public static void main(String[] args) {
        System.out.println(factorial(5));
    }
}`,

  String.raw`// Fizz and buzz game from 1 to 15
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            if (i % 15 == 0) System.out.println("FizzBuzz");
            else if (i % 3 == 0) System.out.println("Fizz");
            else if (i % 5 == 0) System.out.println("Buzz");
            else System.out.println(i);
        }
    }
}`,

  String.raw`// Check if a word is a palindrome
public class Main {
    static boolean isPalindrome(String word) {
        String clean = word.toLowerCase();
        return clean.equals(new StringBuilder(clean).reverse().toString());
    }
    public static void main(String[] args) {
        System.out.println(isPalindrome("Level"));
    }
}`,

  String.raw`// Binary search in a sorted array
public class Main {
    static int binarySearch(int[] items, int target) {
        int low = 0;
        int high = items.length - 1;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (items[mid] == target) return mid;
            if (items[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        System.out.println(binarySearch(new int[] {1, 3, 5, 7}, 5));
    }
}`,

  String.raw`// Count the vowels in a word
public class Main {
    public static void main(String[] args) {
        String word = "mingotype";
        int count = 0;
        for (char c : word.toCharArray()) {
            if ("aeiou".indexOf(c) >= 0) {
                count++;
            }
        }
        System.out.println(count);
    }
}`,
];

const C_PROGRAMS = [
  String.raw`// Sum all numbers in an array
#include <stdio.h>
int main(void) {
    int numbers[] = {1, 2, 3, 4};
    int total = 0;
    for (int i = 0; i < 4; i++) {
        total += numbers[i];
    }
    printf("%d\n", total);
    return 0;
}`,

  String.raw`// Check whether a number is even
#include <stdio.h>
int is_even(int n) {
    return n % 2 == 0;
}
int main(void) {
    printf("%d\n", is_even(10));
    printf("%d\n", is_even(7));
    return 0;
}`,

  String.raw`// Find the largest number in an array
#include <stdio.h>
int main(void) {
    int values[] = {3, 9, 4};
    int max = values[0];
    for (int i = 1; i < 3; i++) {
        if (values[i] > max) {
            max = values[i];
        }
    }
    printf("%d\n", max);
    return 0;
}`,

  String.raw`// Reverse a string in place
#include <stdio.h>
#include <string.h>
int main(void) {
    char text[] = "flamingo";
    int length = strlen(text);
    for (int i = 0; i < length / 2; i++) {
        char temp = text[i];
        text[i] = text[length - 1 - i];
        text[length - 1 - i] = temp;
    }
    printf("%s\n", text);
    return 0;
}`,

  String.raw`// Print the first ten Fibonacci numbers
#include <stdio.h>
int main(void) {
    int a = 0;
    int b = 1;
    for (int i = 0; i < 10; i++) {
        printf("%d\n", a);
        int next = a + b;
        a = b;
        b = next;
    }
    return 0;
}`,

  String.raw`// Calculate the factorial of a number
#include <stdio.h>
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
int main(void) {
    printf("%d\n", factorial(5));
    return 0;
}`,

  String.raw`// Fizz and buzz game from 1 to 15
#include <stdio.h>
int main(void) {
    for (int i = 1; i <= 15; i++) {
        if (i % 15 == 0) printf("FizzBuzz\n");
        else if (i % 3 == 0) printf("Fizz\n");
        else if (i % 5 == 0) printf("Buzz\n");
        else printf("%d\n", i);
    }
    return 0;
}`,

  String.raw`// Swap two numbers using pointers
#include <stdio.h>
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
int main(void) {
    int x = 1;
    int y = 2;
    swap(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}`,

  String.raw`// Binary search in a sorted array
#include <stdio.h>
int binary_search(int items[], int size, int target) {
    int low = 0;
    int high = size - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (items[mid] == target) return mid;
        if (items[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}
int main(void) {
    int items[] = {1, 3, 5, 7};
    printf("%d\n", binary_search(items, 4, 5));
    return 0;
}`,

  String.raw`// Count the vowels in a word
#include <stdio.h>
#include <string.h>
int main(void) {
    char word[] = "mingotype";
    int count = 0;
    for (int i = 0; word[i] != '\0'; i++) {
        if (strchr("aeiou", word[i])) {
            count++;
        }
    }
    printf("%d\n", count);
    return 0;
}`,
];

/** @type {Array<{text: string, language: string, length: 'short'|'medium'|'long'}>} */
export const CODE_SNIPPETS = [
  ['js', JS_PROGRAMS],
  ['python', PYTHON_PROGRAMS],
  ['java', JAVA_PROGRAMS],
  ['c', C_PROGRAMS],
].flatMap(([language, programs]) =>
  programs.map((text) => ({ text, language, length: classifyLength(text, LENGTH_LIMITS.code) })),
);
