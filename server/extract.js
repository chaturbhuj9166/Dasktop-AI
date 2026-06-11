const ws = require("windows-shortcuts");

const shortcut =
"C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Google Chrome.lnk";

ws.query(shortcut, function(err, options) {

    if(err){
        console.log(err);
        return;
    }

    console.log(options);
});