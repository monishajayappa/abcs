   for (let i = 1; i <= 10; i++) {
        let factorial = 1;
        for (let j = 2; j <= i; j++) {
            factorial *= j;
        }
        console.log(Factorial of ${i} is: ${factorial});
    }
}

    if (n < 0) {
        throw new Error("Factorial is not defined for negative numbers");
    } else if (n === 0 || n === 1) {
        return 1;
    } else {
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
