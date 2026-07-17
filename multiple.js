
//----------------------------------------------------
//rule: if he gets marks above 80 , others rule not apply to him
const age =18;
const hsc=true;
const marks = 80;
if ( (age >=18 && hsc) || marks ===80)
{
    console.log(' admision');

}
else
    console.log("not admission");
//---------------------------------------------------------


//rule:2 he has to clear all points
if ( age >= 18 && hsc && marks ===80)
{
    console.log(' get admision');

}
else
    console.log("not admission");
//--------------------------------------------


let username = "admin";
let password = "12345";
let isBlocked = false;

if(username == "admin" && password == "12345" && !isBlocked)
{
    console.log(" access accept");

}
else
        console.log(" access denied");

