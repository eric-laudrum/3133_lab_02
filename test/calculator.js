const { expect } = require('chai');
const { add, sub, mul, div } = require('../app/calculator');


describe('Calculator tests', () =>{
// Add
it('should return 7 when adding 5 and 2', () =>{
    const result = add(5, 2);
    expect(result).to.equal(7);
});
it('should NOT return 8 when adding 5 and 2', () =>{
    const result = add(5, 2);
    expect(result).to.not.equal(8);
});

// Subtract
it('should return 3 when subtracting 2 from  5', () =>{
    const result = sub(5, 2);
    expect(result).to.equal(3);
});
it('should NOT return 5 when subtracting 2 from  5', () =>{
    const result = add(5, 2);
    expect(result).to.not.equal(5);
});

// Multiply
it('should return 10 when multiplying 5 and 2', () =>{
    const result = mul(5, 2);
    expect(result).to.equal(10);
});
it('should NOT return 12 when multiplying 5 and 2', () =>{
    const result = mul(5, 2);
    expect(result).to.not.equal(12);
});

// Divide
it('should return 5 when dividing 10 by 2', () =>{
    const result = div(10, 2);
    expect(result).to.equal(5);
});
it('should NOT return 2 when dividing 10 by 2', () =>{
    const result = div(10, 2);
    expect(result).to.not.equal(2);
});

} )






