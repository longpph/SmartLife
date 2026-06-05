// /**
//  * HỆ THỐNG QUẢN LÝ THIẾT BỊ IOT - SMARTLIFE (LEGACY CODE)
//  * Vấn đề: Khởi tạo thủ công, thiếu nhất quán, quên biến trạng thái.
//  */

// // Kỹ thuật viên 1 thêm thiết bị: Quên thiết lập trạng thái bật/tắt (isOn)
// let livingRoomLamp = { 
//     deviceName: "Đèn phòng khách", 
//     type: "Light" 
// };

// // Kỹ thuật viên 2 thêm thiết bị: Thiết lập sai logic (Thiết bị mới mua về mặc định phải đang tắt, nhưng lại set là true)
// let bedroomAC = { 
//     deviceName: "Điều hòa phòng ngủ", 
//     type: "AirConditioner", 
//     isOn: true,
//     battery: 100
// };

class SmartDevice{
    static nextId = 1;
    constructor (name, type, isOn, battery){
        this.id = SmartDevice.nextId++;
        this.name = name;
        this.type = type;
        this.isOn = false;
        this.battery = 100;
    }

    checkDeviceStatus(){
        console.log(`[ID]: ${this.id}. Thiết bị ${this.name}. Type: ${this.type} đang ở trạng thái: ${this.isOn ? "BẬT" : "TẮT"}. Battery: ${this.battery}`);
    }
    turnOn() {
        this.isOn = true;
        console.log(`${this.name} đã BẬT`);
    }

    turnOff() {
        this.isOn = false;
        console.log(`${this.name} đã TẮT`);
    }
}
let device1 = new SmartDevice("Đèn phòng khách", "Light");
let device2 = new SmartDevice("Điều hòa phòng ngủ", "AirConditioner");
let device3 = new SmartDevice("Sạc dự phòng", "SecondBattery");
device1.checkDeviceStatus();
device2.checkDeviceStatus();
device3.checkDeviceStatus();
device2.turnOn();
device2.checkDeviceStatus();


