// Création du canal de communication
const channel = new BroadcastChannel("scoreboard");

// A réception d'un signal
channel.onmessage = (e) => {
    const data = e.data;
    // Transfert d'image de logo visiteur
    // if (data.action === "addImage" && data.file) {
    //     const imageURL = URL.createObjectURL(data.file);
    //     document.getElementById("logoVisitor").src = imageURL;
    // }
    switch (data.action) {
        // Transfert d'image de logo visiteur
        case "addImage":
            const imageURL = URL.createObjectURL(data.file);
            document.getElementById("logoVisitor").src = imageURL;
            break;
        // Incrémentation score saulx
        case "plusSaulx":
            document.getElementById("score-saulx").innerHTML++;
            break;
        // Décrémentation score saulx
        case "minusSaulx":
            document.getElementById("score-saulx").innerHTML--;
            break;
        // Incrémentation score visiteur
        case "plusVisitor":
            document.getElementById("score-visitor").innerHTML++;
            break;
        // Décrémentation score visiteur
        case "minusVisitor":
            document.getElementById("score-visitor").innerHTML--;
            break;
    }
};
