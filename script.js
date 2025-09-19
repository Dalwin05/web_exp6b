$(document).ready(function() {
    function calculateGST() {
    let amount = parseFloat($("#amount").val()) || 0;
    let gstRate = parseFloat($("#gstRate").val());
    
    let gstAmount = (amount * gstRate) / 100;
    let totalAmount = amount + gstAmount;
    
    $("#actualAmount").text("Actual Amount: " + amount.toFixed(2));
    $("#gstAmount").text("GST: " + gstAmount.toFixed(2));
    $("#totalAmount").text("Total: " + totalAmount.toFixed(2));
    }
    
    // Calculate when input changes
    $("#amount, #gstRate").on("input change", calculateGST);
    
    // Reset button
    $("#reset").click(function() {
    $("#amount").val("");
    $("#gstRate").val("0");
    $("#actualAmount").text("Actual Amount: 0.00");
    $("#gstAmount").text("GST: 0.00");
    $("#totalAmount").text("Total: 0.00");
    });
    });