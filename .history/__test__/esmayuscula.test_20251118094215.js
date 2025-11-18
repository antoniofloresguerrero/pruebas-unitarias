const isUpperCase = require('../utils/esmayuscula');

test("Es palindromo", () => {

        expect(isUpperCase("ama")).toBe(true);

}) 
test("No es palíndromo", () => {

        expect(isUpperCase("perro")).toBe(false);

}) 
