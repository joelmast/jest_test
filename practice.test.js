// Tests 
const practice = require('./practice.js');

test("capatilize function test 1", () => {
    expect(practice.capitalize("abcde")).toBe("Abcde");
});

test("capitalize function test 2", () => {
    expect(practice.capitalize("lmnp")).toBe("Lmnp");
});

test("capatilize function test 3", () => {
    expect(practice.capitalize("")).toBe("please input a string")
});

test("reverseString function test 1", () => {
    expect(practice.reverseString("abcd")).toBe("dcba");
});

test("reverseSTring function test 2", () => {
    expect(practice.reverseString("deck")).toBe("kced");
});

test("calculator.add function test 1", () => {
    expect(practice.calculator.add(1, 1)).toBe(2);
});

test("calculator.add function test 2", () => {
    expect(practice.calculator.add(4, 3)).toBe(7);
});

test("calculator.add function test 3", () => {
    expect(practice.calculator.add("j", "g")).toBe("You must only input numbers!");
});

test("calculator.add function test 4", () => {
    expect(practice.calculator.add("j", 3)).toBe("You must only input numbers!")
});

test("calculator.subtract function test 1", () => {
    expect(practice.calculator.subtract(2, 1)).toBe(1);
});

test("calculator.subtract function test 2", () => {
    expect(practice.calculator.subtract(4, 2)).toBe(2);
});

test("calculator.subtract function test 3", () => {
    expect(practice.calculator.subtract("f", "g")).toBe("You must only input numbers!");
});

test("calculator.subtract function test 4", () => {
    expect(practice.calculator.subtract("g", 2)).toBe("You must only input numbers!");
})

test("calculator.divide function test 1", () => {
    expect(practice.calculator.divide(4, 2)).toBe(2);
})

test("calculator.divide function test 2", () => {
    expect(practice.calculator.divide(10, 2)).toBe(5);
})

test("calculator.divide function test 3", () => {
    expect(practice.calculator.divide("d", "j")).toBe("You must only input numbers!");
});

test("calculator.divide function test 4", () => {
    expect(practice.calculator.divide(2, "d")).toBe("You must only input numbers!");
});

test("calculator.multiply function test 1", () => {
    expect(practice.calculator.multiply(3, 2)).toBe(6);
});

test("calculator.multipy function test 2", () => {
    expect(practice.calculator.multiply(5, 2)).toBe(10);
});

test("calculator.multiply function test 3", () => {
    expect(practice.calculator.multiply("j", "g")).toBe("You must only input numbers!");
});

test("caesarCipher function test basic functionality 1", () => {
    expect(practice.caesarCipher("abc", 1)).toBe("bcd");
});

test("caesarCipher function test basic functionality 2", () => {
    expect(practice.caesarCipher("efg", 2)).toBe("ghi");
});

test("caesarCipher function test basic functionality 3", () => {
    expect(practice.caesarCipher("hij", 5)).toBe("mno");
});

test("caesarCipher function test wrapping 1", () => {
    expect(practice.caesarCipher("xyz", 3)).toBe("abc");
});

test("caesarCipher funcion test wraping 2", () => {
    expect(practice.caesarCipher("hizx", 5)).toBe("mnec");
});

test("caesarCipher function test uppercase 1", () => {
    expect(practice.caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("caesarCipher function test punctuation 1", () => {
    expect(practice.caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("analyzeArray function test 1", () => {
    expect(practice.analyzeArray([1,8,3,4,2,6])).toStrictEqual({
   average: 4,
   min: 1,
   max: 8,
   length: 6
});
});