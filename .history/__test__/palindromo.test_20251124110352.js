const palindromo = require('../utils/palindromo');

test("Es palíndromo", () => {

        expect(palindromo("oso")).toBe("oso");

}) 
test("No es palíndromo", () => {

        expect(palindromo("gato")).toBe("otag");

}) 
test("Es palidromo",() => {
        expect(palindromo("ara")).toBe("ara");
})


        
