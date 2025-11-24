let age = 5  //INITIALISATION
let status = "None" //INITIALISATION


 if ( age >= 1 && age <=2){ // here if the age is between 1(includes) and 2(includes) it will hold status: baby
   status = "Baby"
}


else if ( age <12 && age > 2 ){  // here if the age is smaller than 12 and greater than 2, it will hold status: child
    status = "Child";
}


else if (age < 18 && age >=12){ // here if the age is between 18 and 12(includes), it will hold status: young
    status = "Young";
}



else if ( age >= 18 && age < 65 ){ //here if the age is between 18(includes) and 65(excludes), it will hold status: adult
    status = "Adult"

} else {
    status = "Old" // if it's out of these options it will hold status: old
}

console.log(status) // with this code we display the result 