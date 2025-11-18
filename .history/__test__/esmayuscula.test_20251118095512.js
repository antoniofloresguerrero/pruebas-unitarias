const isUpperCase = require('../utils/esmayuscula');

test("Es palindromo", () => {

        expect(isUpperCase("poso")).toBe(false);

}) 
test("No es palíndromo", () => {

        expect(isUpperCase("perro")).toBe(false);

}) 
