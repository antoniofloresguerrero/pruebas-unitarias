const isUpperCase = require('../utils/esmayuscula');

test("Es palindromo", () => {

        expect(isUpperCase("oso")).toBe(True);

}) 
test("No es palíndromo", () => {

        expect(isUpperCase("perro")).toBe(false);

}) 
