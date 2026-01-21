var ArrCompanyName = [];
var editIndex = -1;
document.addEventListener("DOMContentLoaded",function(){
    ArrCompanyName = JSON.parse(localStorage.getItem("CompanyDetails")) || [];
    LoadCompanyDetails();
   document.getElementById("BtnAdd").addEventListener("click", function () {
      document.getElementById("companyModal").style.display = "flex";
   });
});

function saveCompany(){
    debugger
    var CompanyName = document.getElementById("companyName").value.trim();
    var RoleName = document.getElementById("roleName").value.trim();
    var salary = document.getElementById("salary").value.trim();
    var status = document.getElementById("status").value;

    var tablebody = document.getElementById("jobTableBody");

    var data = {
        companyname :CompanyName ,
        rolename :RoleName,
        salary: salary,
        status : status
    }
    if(editIndex >= 0){ 
        ArrCompanyName[editIndex] = data;
        editIndex = -1; 
    } 
    else { 
        ArrCompanyName.push(data);
    }
    localStorage.setItem("CompanyDetails", JSON.stringify(ArrCompanyName));
    LoadCompanyDetails();
    clearModalInputs();
}



function LoadCompanyDetails(){
    var ArrCompanydetails = JSON.parse(localStorage.getItem("CompanyDetails")) || [];
    if(ArrCompanyName.length > 0){
        var build = "";
        for(var i=0; i< ArrCompanyName.length; i++){
            build += '<tr>';
            build += '<td>'+ArrCompanyName[i].companyname+'</td>';
            build += '<td>'+ArrCompanyName[i].rolename+'</td>';
            build += '<td>'+ArrCompanyName[i].status+'</td>';
            build += '<td>'+ArrCompanyName[i].salary+'</td>';
            build += '<td>';
            build += '<i class="fas fa-pen" onclick="fnEdit('+ i +')"></i>';
            build += '<i class="fa-solid fa-trash" onclick="fnDelete('+ i +')"></i>';
            build += '</td>';
            build += '</tr>';
            
        }

        document.getElementById("jobTableBody").innerHTML = build;
    }
    loadInterviewCards();
}

function clearModalInputs() {
    var modal = document.getElementById("companyModal");
    var inputs = modal.querySelectorAll("input, textarea, select");
    inputs.forEach(function(input) {
        input.value = "";
    });
    document.getElementById("companyModal").style.display = "none";
}

function fnEdit(index){
    debugger
    editIndex = index;
    document.getElementById("companyModal").style.display = "flex";
    document.getElementById("companyName").value = ArrCompanyName[index].companyname;
    document.getElementById("roleName").value =  ArrCompanyName[index].rolename;
    document.getElementById("salary").value =  ArrCompanyName[index].salary;
    document.getElementById("status").value =  ArrCompanyName[index].status;
}
function fnDelete(index){
    debugger
    ArrCompanyName.splice(index ,1);
    localStorage.setItem("CompanyDetails",JSON.stringify(ArrCompanyName));
    LoadCompanyDetails();
}


function loadInterviewCards() {
    debugger
    var card ="";
    var container = document.getElementById("interviewCards");
    container.innerHTML = "";

    var interviewList = ArrCompanyName.filter(item => item.status === "Interview");

    if (interviewList.length === 0) {
        card += '<div class="empty-interview">';
        card +='<i class="fa-solid fa-calendar-xmark"></i>';
        card +='<h4>No Upcoming Interviews</h4>';
        card +='<p>You don’t have any interviews scheduled yet.</p>';
        card +='</div>'; 
    }
    else{
        interviewList.forEach(item => {
            card +='<div class="interview-card">';
            card +='<h4>'+item.companyname +'</h4>';
            card +='<p><strong>Role:</strong> '+item.rolename +'</p>';
            card +='<p><strong>Salary:</strong> '+item.salary +'</p>';
            card +='<p><strong>Status:</strong> '+item.status +'</p>';
            card +='</div>';          
        });
    }

    container.innerHTML = card;

}
