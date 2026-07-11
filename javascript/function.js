const printName = function() {
    console.log("FRALOG");
};

const sayHelloName = function(callback) {
    setTimeout(function() {
        console.log("mi sposi?");
        callback();
    }, 1000);
};

sayHelloName(printName);
