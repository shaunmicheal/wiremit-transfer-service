const { calculateFee } = require("../src/services/fee.service");

describe("Wiremit transfer fee calculation", () => {
    test.each([
        ["10.00", "2.00"],
        ["50.00", "2.00"],
        ["66.67", "2.00"],
        ["100.00", "3.00"],
        ["1000.00", "30.00"]
    ])("calculates the correct fee for USD %s", (amount, expectedFee) => {
        expect(calculateFee(amount)).toBe(expectedFee);
    });

    test("calculates a fee above the minimum correctly", () => {
        expect(calculateFee("200.00")).toBe("6.00");
    });

    test("supports numeric input", () => {
        expect(calculateFee(100)).toBe("3.00");
    });

    test("rejects zero", () => {
        expect(() => calculateFee("0.00")).toThrow();
    });

    test("rejects negative amounts", () => {
        expect(() => calculateFee("-50.00")).toThrow();
    });

    test("rejects amounts with more than two decimal places", () => {
        expect(() => calculateFee("10.005")).toThrow();
    });

    test("rejects invalid text", () => {
        expect(() => calculateFee("abc")).toThrow();
    });
});
