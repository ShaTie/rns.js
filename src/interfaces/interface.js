import Cryptography from "../cryptography.js";

class Interface {

    constructor(name) {
        this.rns = null;
        this.name = name;
        this.hash = this.getHash();

        // Interface statistics (match Python implementation)
        this.rxb = 0;      // Received bytes counter
        this.txb = 0;      // Transmitted bytes counter
        this.online = false;  // Interface connection status
        this.OUT = false;     // Whether interface can send data
    }

    setReticulumInstance(rns) {
        this.rns = rns;
    }

    getHash() {
        return Cryptography.sha256(this.name);
    }

    /**
     * Send data to from this interface.
     * This method should be implemented by subclasses.
     * @param data the data to send
     */
    sendData(data) {
        throw new Error("sendData should be implemented by Interface subclasses!");
    }

}

export default Interface;
