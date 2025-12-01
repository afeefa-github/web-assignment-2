$(document).ready(function () {

    $("#regForm").submit(function (e) {
        // Simple validation
        if ($("#name").val() === "" || $("#email").val() === "" || $("#phone").val() === "" || $("#gender").val() === "" || $("#address").val() === "") {
            alert("Please fill all fields!");
            e.preventDefault();
        }
    });

});
