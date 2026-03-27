// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract CredentialRegistry {
    struct Certificate {
        bytes32 pubHash; // Poseidon(secret)
        address owner; // student's wallet
    }

    mapping(string => Certificate) public certificates;

    // 🏫 University stores certificate
    function storeCertificate(
        string memory certId,
        bytes32 pubHash,
        address studentWallet
    ) public {
        certificates[certId] = Certificate(pubHash, studentWallet);
    }

    // 🔍 Get certificate details
    function getCertificate(
        string memory certId
    ) public view returns (bytes32, address) {
        Certificate memory cert = certificates[certId];
        return (cert.pubHash, cert.owner);
    }
}
