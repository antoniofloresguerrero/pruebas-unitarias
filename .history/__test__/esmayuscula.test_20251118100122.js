const isUpperCase = require('../utils/esmayuscula');

test("Es Mayúscula", () => {

        expect(isUpperCase("ANTONIO")).toBe(true);

})
test("No es Mayúscula", () => {

        expect(isUpperCase("perro")).toBe(false);

}) 
