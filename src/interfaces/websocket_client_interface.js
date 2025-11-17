import Packet from "../packet.js";
import Interface from "./interface.js";
import Runtime from "../utils/runtime.js";
import RNSLog from "../logging.js";

class WebsocketClientInterface extends Interface {

    constructor(name, url) {
        super(name);
        this.url = url;
    }

    connect() {
        if(Runtime.isBrowser()){
            this.connectInBrowser();
        } else {
            this.connectInNodeJs();
        }
    }

    connectInBrowser() {

        // connect to websocket
        this.websocket = new WebSocket(this.url);

        // connect to server
        this.websocket.addEventListener("open", () => {
            console.log(`Connected to: ${this.name} [${this.url}]`);
            this.online = true;
            this.OUT = true;
        });

        // handle received data
        this.websocket.addEventListener('message', async (message) => {
            const arrayBuffer = await message.data.arrayBuffer();
            this.onDataReceived(Buffer.from(arrayBuffer));
        });

        // handle errors
        this.websocket.addEventListener('error', (error) => {
            this.onSocketError(error);
        });

        // handle socket close
        this.websocket.addEventListener('close', (error) => {
            this.onSocketClose(error);
        });

    }

    async connectInNodeJs() {

        // note: ws module is only available in NodeJS, browsers should use connectInBrowser()
        const { WebSocket } = await import("ws");

        // connect to websocket
        this.websocket = new WebSocket(this.url);

        // connect to server
        this.websocket.on("open", () => {
            console.log(`Connected to: ${this.name} [${this.url}]`);
            this.online = true;
            this.OUT = true;
        });

        // handle received data
        this.websocket.on('message', async (data) => {
            this.onDataReceived(data);
        });

        // handle errors
        this.websocket.on('error', (error) => {
            this.onSocketError(error);
        });

        // handle socket close
        this.websocket.on('close', (error) => {
            this.onSocketClose(error);
        });

    }

    onSocketError(error) {
        console.error('Connection Error', error);
    }

    onSocketClose() {

        console.error('Connection Closed');
        this.online = false;
        this.OUT = false;

        // auto reconnect
        setTimeout(() => {
            this.connect();
        }, 1000);

    }

    sendData(data) {
        // Check if WebSocket is ready (state 1 = OPEN)
        if (!this.websocket || this.websocket.readyState !== 1) {
            RNSLog.warning(`WebSocket not ready (state: ${this.websocket?.readyState}), dropping ${data.length} bytes on ${this.name}`);
            return;
        }

        RNSLog.extreme(`Sending ${data.length} bytes via ${this.name} (tx: ${this.txb} bytes)`);
        this.websocket.send(data);

        // Increment TX byte counter (match Python implementation)
        this.txb += data.length;
    }

    onDataReceived(data) {
        this.processIncoming(data);
    }

    processIncoming(data) {

        // fixme: skipping ifac packets for now
        if((data[0] & 0x80) === 0x80){
            RNSLog.verbose("IFAC packet received on ${this.name}, skipping");
            return;
        }

        // Increment RX byte counter (match Python implementation)
        this.rxb += data.length;

        RNSLog.extreme(`Received ${data.length} bytes on ${this.name} (rx: ${this.rxb} bytes)`);

        // parse packet from bytes
        const packet = Packet.fromBytes(data);

        // pass to rns
        this.rns.onPacketReceived(packet, this);

    }

}

export default WebsocketClientInterface;
