---
title: Propositional Logic - Order of Operations
course: SDEV120
---

~.toc

- [Order of Operations](#order-of-operations)
  - [Arithmetic Order of Operations](#arithmetic-order-of-operations)
    - [Modulus](#modulus)
    - [Practice Problems](#practice-problems)
  - [Logical Order of Operations](#logical-order-of-operations)
    - [Practice Problems](#practice-problems-1)

/~

# Order of Operations

## Arithmetic Order of Operations

| Precedence | Operator | Description    |
| :--------: | :------- | :------------- |
|     1      | ()       | Parentheses    |
|     2      | ^        | Exponent       |
|     3      | \*       | Multiplication |
|     3      | /        | Division       |
|     3      | %        | Modulus        |
|     4      | +        | Addition       |
|     4      | -        | Subtraction    |
|     5      | =        | Assignment     |

Order of operations:

- Expressions in brackets evaluate before the outside of the brackets
- Operators with higher precedence evaluate first
- Expressions evaluate left to right

### Modulus

The **modulus** operator returns the remainder of a division operation.

**_Examples:_**

```
4 % 2   = 2, R0 = 0
5 % 2   = 2, R1 = 1
11 % 9  = 1, R2 = 2
1 % 7   = 0, R1 = 1
```

### Practice Problems

<details>
    <summary>Solve: 100 - 25 * 3 / 5 </summary>
    <div>
        <p>100 - ((25 * 3) / 5)</p>
        <p>100 - (75 / 5)</p>
        <p>100 - 15</p>
        <p>85</p>
    </div>
</details>

<details>
    <summary>Solve: 32 / 4 + 12 / 6 - 9 % 2</summary>
    <div>
        <p>(32 / 4) + (12 / 6) - (9 % 2)</p>
        <p>8 + 2 - 1</p>
        <p>9</p>
    </div>
</details>

## Logical Order of Operations

| Precedence | Operator | Operation   | Description |
| :--------: | :------- | :---------- | :---------- |
|     1      | ()       | Parentheses | Grouping    |
|     2      | ¬        | Negation    | NOT         |
|     3      | ∧        | Conjunction | AND         |
|     4      | ∨        | Disjunction | OR          |

### Practice Problems

#### Problem Set 1

For the following values of x, y, and z:

```
x = True, y = True, z = True
```

Plug in the values and evaluate the following expressions:

1. T ∧ T ∧ F = ?

```
(True AND True) AND False
True AND False
False
```

2. T ∨ T ∧ F = ?

```
True OR (True AND False)
True OR False
True
```

3. ( T ∨ T ) ∧ F = ?

```
(True OR True) AND False
True AND False
False
```

4. ¬T ∧ T = ?

```
(NOT True) AND True
False AND True
False
```

5. ¬( T ∧ T ) = ?

```
NOT (True AND True)
NOT True
False
```

6. ¬( T ∨ T ) = ?

```
NOT (True OR True)
NOT True
False
```

#### Problem Set 2

On your own, evaluate the following expressions. We will then check them together:

1. F ∨ ¬T = ?

2. ¬F ∧ T ∨ F = ?

3. T ∧ ( F ∨ T ) = ?

4. ¬( F ∧ T ) ∨ F = ?

5. ( ¬T ∨ T ) ∧ ¬F = ?

6. ¬( ¬F ∨ T ∧ F ) = ?
