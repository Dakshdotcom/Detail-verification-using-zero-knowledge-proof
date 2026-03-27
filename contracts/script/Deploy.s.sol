// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "../src/CredentialRegistry.sol";
import "forge-std/Script.sol";

contract Deploy is Script {
    function run() external {
        vm.startBroadcast();

        new CredentialRegistry();

        vm.stopBroadcast();
    }
}
