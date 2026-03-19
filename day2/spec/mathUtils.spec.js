//task2
const { MathUtils } = require("../index");

describe("MathUtils", () => {
  let math;

  beforeEach(() => {
    math = new MathUtils();
  });

  describe("sum", () => {
    it("should add two positive numbers", () => {
      expect(math.sum(1, 2)).toEqual(3);
    });

    it("should add positive and negative numbers", () => {
      expect(math.sum(5, -3)).toEqual(2);
    });

    it("should add two negative numbers", () => {
      expect(math.sum(-1, -2)).toEqual(-3);
    });

    it("should add with zero", () => {
      expect(math.sum(0, 5)).toEqual(5);
    });
  });

  describe("subtract", () => {
    it("should subtract two positive numbers", () => {
      expect(math.substract(5, 3)).toEqual(2);
    });

    it("should subtract resulting in negative", () => {
      expect(math.substract(3, 5)).toEqual(-2);
    });

    it("should subtract with zero", () => {
      expect(math.substract(5, 0)).toEqual(5);
    });

    it("should subtract negative numbers", () => {
      expect(math.substract(-5, -3)).toEqual(-2);
    });
  });

  describe("multiply", () => {
    it("should multiply two positive numbers", () => {
      expect(math.multiply(2, 3)).toEqual(6);
    });

    it("should multiply positive and negative", () => {
      expect(math.multiply(2, -3)).toEqual(-6);
    });

    it("should multiply two negative numbers", () => {
      expect(math.multiply(-2, -3)).toEqual(6);
    });

    it("should multiply with zero", () => {
      expect(math.multiply(5, 0)).toEqual(0);
    });
  });

  describe("divide", () => {
    it("should divide two positive numbers", () => {
      expect(math.divide(6, 3)).toEqual(2);
    });

    it("should divide resulting in float", () => {
      expect(math.divide(5, 2)).toEqual(2.5);
    });

    it("should divide with zero numerator", () => {
      expect(math.divide(0, 5)).toEqual(0);
    });

    it("should divide by negative", () => {
      expect(math.divide(6, -3)).toEqual(-2);
    });

    it("should handle division by zero", () => {
      expect(math.divide(5, 0)).toEqual(Infinity);
    });
  });

  describe("average", () => {
    it("should calculate average of two positive numbers", () => {
      expect(math.average(10, 20)).toEqual(15);
    });

    it("should calculate average with negatives", () => {
      expect(math.average(-10, 20)).toEqual(5);
    });

    it("should calculate average of same numbers", () => {
      expect(math.average(5, 5)).toEqual(5);
    });
  });

  describe("factorial", () => {
    it("should calculate factorial of 5", () => {
      expect(math.factorial(5)).toEqual(120);
    });

    it("should calculate factorial of 1", () => {
      expect(math.factorial(1)).toEqual(1);
    });

    it("should calculate factorial of 0", () => {
      expect(math.factorial(0)).toEqual(1);
    });

    it("should calculate factorial of 3", () => {
      expect(math.factorial(3)).toEqual(6);
    });

    it("should throw error for negative numbers", () => {
      expect(() => math.factorial(-1)).toThrow();
    });
  });

  describe("checkPositivity", () => {
    it("should return true for positive number", () => {
      expect(math.checkPositivity(3)).toBeTrue();
    });

    it("should return true for zero", () => {
      expect(math.checkPositivity(0)).toBeTrue();
    });

    it("should return false for negative number", () => {
      expect(math.checkPositivity(-1)).toBeFalse();
    });
  });
});
//npx jasmine
