const palindromo = require('../../utils/palindromo');

test("Es palindromo", () => {

        expect(palindromo("oso")).toBe(true);

}) 
test("No es palíndromo", () => {

        expect(palindromo("perro")).toBe(false);

}) 
