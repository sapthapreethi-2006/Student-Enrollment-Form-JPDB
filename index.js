var connToken = "90934789|-31949238571465388|90958167";
var dbName = "SCHOOL-DB";
var relName = "STUDENT-TABLE";
var baseUrl = "http://api.login2explore.com:5577";
var iml = "/api/iml";
var irl = "/api/irl";

function resetForm() {
    $("#rollNo").val("").prop("disabled", false);
    $("#fullName, #class, #birthDate, #address, #enrollDate")
        .val("").prop("disabled", true);

    $("#saveBtn, #updateBtn, #resetBtn").prop("disabled", true);

    $("#rollNo").focus();
}

function getStudent() {
    var rollNo = $("#rollNo").val();

    if (rollNo === "") {
        alert("Enter Roll No");
        return;
    }

    var req = {
        token: connToken,
        cmd: "GET_BY_KEY",
        dbName: dbName,
        rel: relName,
        record: { "Roll-No": rollNo }
    };

    jQuery.ajaxSetup({async: false});
    var res = executeCommandAtGivenBaseUrl(JSON.stringify(req), baseUrl, irl);

    if (res.status === 400) {
        enableSave();
    } else {
        fillData(JSON.parse(res.data).record);
    }
}

function enableSave() {
    $("#fullName, #class, #birthDate, #address, #enrollDate")
        .prop("disabled", false);

    $("#saveBtn, #resetBtn").prop("disabled", false);

    $("#fullName").focus();
}

function fillData(data) {
    $("#fullName").val(data["Full-Name"]);
    $("#class").val(data["Class"]);
    $("#birthDate").val(data["Birth-Date"]);
    $("#address").val(data["Address"]);
    $("#enrollDate").val(data["Enrollment-Date"]);

    $("#rollNo").prop("disabled", true);
    $("#fullName, #class, #birthDate, #address, #enrollDate")
        .prop("disabled", false);

    $("#updateBtn, #resetBtn").prop("disabled", false);

    $("#fullName").focus();
}

function validateForm() {
    if ($("#fullName").val() === "" ||
        $("#class").val() === "" ||
        $("#birthDate").val() === "" ||
        $("#address").val() === "" ||
        $("#enrollDate").val() === "") {
        alert("All fields are required!");
        return false;
    }
    return true;
}

function saveData() {
    if (!validateForm()) return;

    var jsonStr = {
        "Roll-No": $("#rollNo").val(),
        "Full-Name": $("#fullName").val(),
        "Class": $("#class").val(),
        "Birth-Date": $("#birthDate").val(),
        "Address": $("#address").val(),
        "Enrollment-Date": $("#enrollDate").val()
    };

    var req = {
        token: connToken,
        cmd: "PUT",
        dbName: dbName,
        rel: relName,
        jsonStr: jsonStr
    };

    jQuery.ajaxSetup({async: false});
    executeCommandAtGivenBaseUrl(JSON.stringify(req), baseUrl, iml);

    alert("Data Saved Successfully!");
    resetForm();
}

function updateData() {
    if (!validateForm()) return;

    var jsonStr = {
        "Roll-No": $("#rollNo").val(),
        "Full-Name": $("#fullName").val(),
        "Class": $("#class").val(),
        "Birth-Date": $("#birthDate").val(),
        "Address": $("#address").val(),
        "Enrollment-Date": $("#enrollDate").val()
    };

    var req = {
        token: connToken,
        cmd: "UPDATE",
        dbName: dbName,
        rel: relName,
        jsonStr: jsonStr
    };

    jQuery.ajaxSetup({async: false});
    executeCommandAtGivenBaseUrl(JSON.stringify(req), baseUrl, iml);

    alert("Data Updated Successfully!");
    resetForm();
}

