const obj = {
    name: "Micky",
    city: "Caserta",
    hobby: "football",
    job: "developer",
    age: 25
};

function getKeys(obj){
    let result = [];

    for (let key in obj){
        let value = obj[key];

        if(typeof value === "string" && value.length > 5) {
            result.push(key);
        }
    }

    return result;
}

console.log(getKeys(obj));