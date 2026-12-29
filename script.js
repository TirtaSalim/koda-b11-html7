$(function() {
    let input = "";
    $(".keypad button").on("click" , function() {
        let val = $(this).text();

        if(val === "AC") {
            input = "";
            $(".result").text("=0")
        }else if (val === "⌫") { 
            input = input.slice(0, -1);
        } else if(val === "=") {
            try {
                let expr = input.replace(/x/g, "*").replace(/-/g, "-").replace(/%/g, "/100").replace(/÷/g, "/");
                $(".result").text("=" + eval(expr));
            } catch{
                $(".result").text("Error");
            }

        } else if(val !== "⇄") {
            input += val;
        }
        $(".expression").text(input || "0");
    });
});