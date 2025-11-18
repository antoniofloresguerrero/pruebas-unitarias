const isUpperCase = require('../utils/esmayuscula');

test("Es palindromo", () => {

        expect(isUpperCase("ama")).toBe("ama");

}) 
test("No es palíndromo", () => {

        expect(isUpperCase("perro")).toBe(false);

}) 
