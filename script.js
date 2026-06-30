var ArrCompanyName = [];
var editIndex = -1;
document.addEventListener("DOMContentLoaded",function(){
    loadDemoData(); // load demo data only when localStorage is empty
    ArrCompanyName = JSON.parse(localStorage.getItem("CompanyDetails")) || [];
    LoadCompanyDetails();
    document.getElementById("BtnAdd").addEventListener("click", function () {
      document.getElementById("companyModal").style.display = "flex";
   });   
});


function loadDemoData() {   // load demo data only when localStorage is empty
    var savedData = JSON.parse(localStorage.getItem("CompanyDetails"));

    if (!savedData || savedData.length === 0) {

        ArrCompanyName = [
            {
                companyname: "Zoho",
                rolename: "Frontend Developer",
                salary: "8 LPA",
                status: "Applied"
            },
            {
                companyname: "TCS",
                rolename: "React Developer",
                salary: "6 LPA",
                status: "Interview"
            },
            {
                companyname: "Infosys",
                rolename: "SQL Developer",
                salary: "5.5 LPA",
                status: "Rejected"
            },
            {
                companyname: "CTS",
                rolename: "Web Developer",
                salary: "4LPA",
                status: "Applied"
            }
        ];

        localStorage.setItem("CompanyDetails", JSON.stringify(ArrCompanyName));
    }
}


function saveCompany(){
    debugger
    var CompanyName = document.getElementById("companyName").value.trim();
    var RoleName = document.getElementById("roleName").value.trim();
    var salary = document.getElementById("salary").value.trim();
    var status = document.getElementById("status").value;

    var tablebody = document.getElementById("jobTableBody");

    if(CompanyName == ""|| RoleName == "" || salary == "" || status == ""){
        showPopup("Please fill all required fields");
        return;
    }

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
        var exists = ArrCompanyName.some(function(item) {
            return item.companyname.toLowerCase() === CompanyName.toLowerCase() &&
                   item.rolename.toLowerCase() === RoleName.toLowerCase();
        });

        if (exists) {
            showPopup("This company and role already exist!");
            return;
        }
        ArrCompanyName.push(data);
    }
    localStorage.setItem("CompanyDetails", JSON.stringify(ArrCompanyName));
    LoadCompanyDetails();
    clearModalInputs();
}

function LoadCompanyDetails(FilterDatas){
    debugger
    var ArrCompanydetails = FilterDatas || JSON.parse(localStorage.getItem("CompanyDetails")) || [];
    if(ArrCompanydetails.length > 0){
        var build = "";
        for(var i=0; i< ArrCompanydetails.length; i++){
            build += '<tr>';
            build += '<td>'+ArrCompanydetails[i].companyname+'</td>';
            build += '<td>'+ArrCompanydetails[i].rolename+'</td>';
            build += '<td>'+ArrCompanydetails[i].status+'</td>';
            build += '<td>'+ArrCompanydetails[i].salary+'</td>';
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


function loadInterviewCards(FilterDatas) {
    debugger
    var card ="";
    var container = document.getElementById("interviewCards");
    container.innerHTML = "";
    var FilterCards = FilterDatas || JSON.parse(localStorage.getItem("CompanyDetails")) || [];

    var interviewList = FilterCards.filter(item => item.status === "Interview");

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
            card +='<p><strong>Status:</strong> '+item.status +'</p>';
            card +='</div>';          
        });
    }
    container.innerHTML = card;
}


function filterJobs() {
    debugger
    var SearchValue = document.getElementById("Btnsearch").value.toLowerCase().trim();
    var jobs = JSON.parse(localStorage.getItem("CompanyDetails")) || [];
    var status = document.getElementById("btnstatus").value;
    var filterjobdetails = jobs.filter(job =>  {
        var statusMatch = status === "All"|| job.status.toLowerCase().trim() === status.toLowerCase().trim();
        var searchMatch =  SearchValue === "" || job.companyname.toLowerCase().includes(SearchValue) ||
        job.rolename.toLowerCase().includes(SearchValue)
          
        return  statusMatch && searchMatch;
});


    LoadCompanyDetails(filterjobdetails);
    loadInterviewCards(filterjobdetails);
}


function onChangeSearch(){
  debugger
    document.getElementById("Btnsearch").addEventListener("keyup", function () {
        document.getElementById("btnstatus").value = "All";         
    });
     // Status change event
    document.getElementById("btnstatus").addEventListener("change", function () {
        document.getElementById("Btnsearch").value = ''; 
    }); 
   filterJobs() ;
}



function showPopup(message) {
    document.getElementById("popupMessage").innerText = message;
    document.getElementById("alertPopup").style.display = "flex";
}

function closePopup() {
    document.getElementById("alertPopup").style.display = "none";
    document.getElementById("companyModal").style.display = "flex";
}
