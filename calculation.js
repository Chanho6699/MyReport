onmessage = function(e){
    let num1 = e.data.num1;
    let num2 = e.data.num2;

    let divResult;
    if(num2 == 0){
        divResult=null;
    }
    else{
        divResult = num1/num2;
    }

    let resultSet = {
        add:num1+num2,
        sub:num1-num2,
        mul:num1*num2,
        div:divResult
    };

    postMessage(resultSet);
}