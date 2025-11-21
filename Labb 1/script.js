// Uppgift 2 - Varbiabler samt scope

console.log("Före blocket - var a:", a); // Var skapas iförväg (hoisting) och har värdet undefined här.


{
    var a = 1;
    let b = 2;
    const c = 3;
    
    console.log("Inuti blocket;", a, b, c);

}

console.log("Utanför blocket - var:, a");

// console.Log(b); // Ger fel: b is not defined
// console.Log(c); // Ger fel: c is not defined

/* Reflektion om uppgift 2:
1. var ser till att block-scope ingnoreras och att det nås utanför blocket.
   let och const är block-scope och finns bara innanför {...}.

2. console.Log() före blocket orsakar ett fel om varaiabeln inte är deklarerad ännu.
   Inom blocket fungerar alla tre.
   När det kommer till efter blocket då är det bara var som fungerar, därför att let och const försvinner när blocket avslutas.
*/

// Uppgift 3 jämförelser 
console.log("'3' ==", '3' == 3);  // true
console.log("'3' === 3:", '3' === 3); // false

console.log("NaN === NaN:", NaN === NaN);  // false
console.log ("null == undefined:", null == undefined);  // true
console.log("null === undefined:", null === undefined);  // false

// Ternary test
let result = undefined ? "truthy" : "falsy";
console.log ("undefined är:", result);

/* Reflektion om uppgift 3:
1. == gör typkonvertering ("3" blir 3), samtidgt som === jämför både typ och värde.
   på grund av detta ger '3' == 3 true och '3' === ger false.
   NaN === NaN betraktas som false eftersom NaN är aldrig är likvärdig med något, inte ens sig själv till och med. 

2. Ett uttryck i en ternary eller if-sats bedöms till ett trthy eller falsy värde.
   Exepmelvis undefined blir falsy och då utses "else"-delen i en ?: operator.

3. NaN = resultatet utav felaktiga matematiska beräkningar.
   undefined = en variabel som är definierad men saknar värde.
   null = ett värde som programmeraren avsiktligt sätter till tomt.
*/

// Uppgift 4 Funktioner

// Funktioner greet
// (Exempel med arrowfunktioner)

const greet = (name) => {
    return "Hej " + name;

};

// Anrop
console.log(greet("Hodan"));

// Variabeln som även heter name
let name = "Nabil";

console.log("Global name", name);

function testFunction() {
    console.log("Inuti funktion - name:", name);

}

testFunction();

/* Reflektion om uppgift 4:
1. Funktionsdeklarationer (function f( {}) blir hoistade, där man kan anropa dem innan de skrivs i koden. 
   Funktionsuttryck och arrowfunktioner går inte anropa innan raden före deras definition.
   JAg valde mig utav arrowfunktioner eftersom att är kort och passar enkla enkla funktioner.

2. Funktionsdeklarationer går att anropas innan de skapas i koden dock så måste arrowfunktioner och funktionsuttryck nödvändigt komma före anropet.

3. Om jag skulle ändra parametern name inne i fuktionen så kommer det inte ha effekt på den globala variabeln name.
   Parametrar är lokala variabler för funktionen. Den globala name förbrukas enbart om funktionen inte har en egen parameter med samma namn.

4. Parameter = variabel i funktionsdefinitionen (till exempel. name i greet(name)).
   Argument = värdet du skickar med vid anropet (till exempel. greet("Hodan")).
   Variabel = ett variabel som lagrar data som används i resten av koden.
*/





