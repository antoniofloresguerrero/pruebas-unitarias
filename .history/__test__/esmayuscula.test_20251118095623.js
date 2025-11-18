const isUpperCase = require('../utils/esmayuscula');

test("Es palindromo", () => {

        expect(isUpperCase("reconocer")).toBe(true);

}) 
test("No es palíndromo", () => {

        expect(isUpperCase("perro")).toBe(false);

}) 
