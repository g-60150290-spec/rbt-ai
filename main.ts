bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    receivdstring = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
    if (receivdstring == "Sabrini") {
        basic.showIcon(IconNames.Heart)
    }
    if (receivdstring == "Pen") {
        basic.showIcon(IconNames.SmallSquare)
    }
})
let receivdstring = ""
bluetooth.startUartService()
basic.showIcon(IconNames.Square)
