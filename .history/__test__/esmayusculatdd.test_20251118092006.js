const isUpperCase = require('../utils/esmayuscula');

describe('mayuscula', () => {
    test.each`
      Value      | expectedResult    
      ${"hola"}  | ${false}        
      ${"HOLA"}  | ${true}        
    `('$Value should return $expectedResult', ({Value, expectedResult}) => {
      expect(isUpperCase(Value)).toBe(expectedResult);
    });
  });
  