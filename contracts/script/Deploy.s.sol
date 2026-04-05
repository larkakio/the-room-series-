// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {DailyCheckIn} from "../src/DailyCheckIn.sol";

contract DeployScript is Script {
    function run() external {
        vm.startBroadcast();
        DailyCheckIn deployed = new DailyCheckIn();
        console.log("DailyCheckIn:", address(deployed));
        vm.stopBroadcast();
    }
}
