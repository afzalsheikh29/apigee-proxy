var errorContent = JSON.parse(context.getVariable("error.content"));



    var errorMessage = errorContent.error.message;
    var errMsgArr = errorMessage.split("\"o:errorDetails\"");
    var errorMessageStr = errMsgArr[1].trim();
    errorMessageStr = errorMessageStr.substring(1, errorMessageStr.length);
    errorMessageStr = errorMessageStr.trim();

    var temp = errorMessageStr.split("]");
    errorMessageStr = temp[0] + "]";
    var errorDtjson = JSON.parse(errorMessageStr);
    if(errorDtjson.length > 0){
        context.setVariable("error.content", errorDtjson[0].detail);
    } else{
       context.setVariable("error.content", "Internal error!!!");
    }
    