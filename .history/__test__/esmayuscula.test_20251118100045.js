const isUpperCase = require('../utils/esmayuscula');

test("Es palindromo", () => {

        expect(isUpperCase("Antonio")).toBe(true);

})
test("No es palíndromo", () => {

        expect(isUpperCase("perro")).toBe(false);

}) 
