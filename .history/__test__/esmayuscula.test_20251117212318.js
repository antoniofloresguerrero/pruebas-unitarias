const palindromo = require('../../utils/mayuscula');

test("Es palindromo", () => {

        expect(palindromo("oso")).toBe(true);

}) 
test("No es palíndromo", () => {

        expect(palindromo("perro")).toBe(false);

}) 
