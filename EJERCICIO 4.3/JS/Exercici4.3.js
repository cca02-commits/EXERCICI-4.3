function NOTA () {

        let n = document.getElementById("numero").value;

        
        if(n<0){

            document.getElementById("output").innerHTML = "NOTA NO VÁLIDA";
        }
        
        
       else if(n<5) {
            document.getElementById("output").innerHTML = "SUSPENDIDO";

        }
        
        else if (n<6){
            document.getElementById("output").innerHTML = "SUFICIENTE"
        }
        
        else if (n<7){

              document.getElementById("output").innerHTML = "BIEN"

        }

        else if (n<9){

              document.getElementById("output").innerHTML = "NOTABLE"

        }

        else if (n<11){

              document.getElementById("output").innerHTML = "EXCELENTE"

        }

        else{

            document.getElementById("output").innerHTML = "TE HAS PASADO"
        }


}