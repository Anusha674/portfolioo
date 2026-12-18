$(document).ready(function () {
    // jQuery: highlight navigation links when the mouse moves over them.
    $(".nav-links a").hover(
        function () { $(this).css("opacity", "0.75"); },
        function () { $(this).css("opacity", "1"); }
    );

    // JavaScript: show a message in the browser console.
    console.log("Welcome to Anusha S Bhat's resume website!");
});
