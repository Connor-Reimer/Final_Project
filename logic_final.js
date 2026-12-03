function showtext() {

let dono= Number (document.getElementById("dono").value)

if (dono >=100) {document.getElementById("thank").innerHTML="Thank you for your generous donation."}

 else if (dono >=50) {document.getElementById("thank").innerHTML="Thank you for your kind donation."

} else if (dono >=1) {document.getElementById("thank").innerHTML="Thank you for your donation."

}

}