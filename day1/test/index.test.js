import {
  capitalizeText,
  createArray,
  obj1,
  obj2,
  CheckPositivity,
  MathUtils,
  Mult,
  obj3,
} from "../index.js";

import * as chai from "chai";
let { assert, expect } = chai;
chai.should();

// P1
describe("Test capitalizeText Function", () => {
  it("should return a string when given a string", () => {
    expect(typeof capitalizeText("hamada")).equal("string");
  });

  it("should return capitalized text", () => {
    expect(capitalizeText("hamada")).equal("HAMADA");
    capitalizeText("hamada").should.equal("HAMADA");
    assert.equal(capitalizeText("hamada"), "HAMADA");
  });

  it("should throw TypeError if input is not a string", () => {
    expect(() => capitalizeText(12)).to.throw(
      TypeError,
      "parameter should be string",
    );
  });

  it("should accept only one parameter", () => {
    assert.equal(capitalizeText.length, 1);
  });
});

// P2
describe("Test createArray Function", () => {
  it("should return an array", () => {
    expect(createArray(3)).to.be.an("array");
  });

  it("should return array of length 3 and include 1", () => {
    expect(createArray(3)).to.have.lengthOf(3).and.include(1);
  });

  it("should work after 5 seconds delay", function (done) {
    this.timeout(6000);

    setTimeout(() => {
      expect(createArray(3)).to.include(1);
      done();
    }, 5000);
  });

  it("pending test");
});

// P3
describe("Test obj equality", () => {
  it("should check deep equality", () => {
    expect(obj1).deep.equal(obj2);
    obj1.should.deep.equal(obj2);
    assert.deepEqual(obj1, obj2);
  });
});

// P4
describe("Test CheckPositivity Function", () => {
  it("using expect", () => {
    expect(CheckPositivity(4)).equal(true);
    expect(CheckPositivity(-1)).equal(false);
    expect(CheckPositivity(0)).equal(false);
  });

  it("using should", () => {
    CheckPositivity(4).should.equal(true);
    CheckPositivity(-1).should.equal(false);
    CheckPositivity(0).should.equal(false);
  });

  it("using assert", () => {
    assert.equal(CheckPositivity(4), true);
    assert.equal(CheckPositivity(-1), false);
    assert.equal(CheckPositivity(0), false);
  });
});

// P5
describe("Test MathUtils", () => {
  let mathInstance;

  before(() => {
    mathInstance = new MathUtils();
  });

  it("should have sum and sub functions", () => {
    assert.isFunction(MathUtils.prototype.sum);
    assert.isFunction(MathUtils.sub);
  });

  it("should be instance of MathUtils", () => {
    assert.instanceOf(mathInstance, MathUtils);
  });

  it("should accept 2 number params only", () => {
    assert.equal(MathUtils.prototype.sum.length, 2);

    assert.throws(() => mathInstance.sum(1), Error);
    assert.throws(() => mathInstance.sum(1, "2"), Error);
  });
});

// P6
describe("Test Mult Function", () => {
  it("should throw error if x <= 0", () => {
    assert.throws(() => Mult(-1), Error);
  });

  it("should return a value above zero", () => {
    assert.isAbove(Mult(4), 0);
  });
});

// P7
describe("Test obj3 nested", () => {
  it("should include {x:1} at path a.b[0]", () => {
    assert.deepNestedInclude(obj3, { "a.b[0]": { x: 1 } });
  });
});
