function calculateAge(){
    const birthDate = document.getElementById("date").value;
    if(birthDate==""){
        document.getElementById("result").innerHTML="Please select a date";
        return; 
    }
    const birth = new Date(birthDate);
    const today = new Date();

    let years= today.getFullYear()-birth.getFullYear();
    let month= today.getMonth()-birth.getMonth();
    let days = today.getDate()-birth.getDate();

    if(days<0){
        month--;
        days+=30;
    }
    if(month<0){
        years--;    
        month+=12;
    }
    document.getElementById("result").innerHTML="Your age is <span>"+years+"</span> Years <span>" + month+"</span> Months <span>"+ days+"</span> Days ";
}