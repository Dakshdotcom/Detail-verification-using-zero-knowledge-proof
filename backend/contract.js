const { ethers } = require("ethers");

// 🔗 connect to anvil
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// 🔐 contract address (YOUR deployed one)
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// 📜 ABI
const abi = [
    "function getCertificate(string memory certId) view returns (bytes32, address)",
    "function storeCertificate(string memory certId, bytes32 pubHash, address studentWallet)"
];

const contract = new ethers.Contract(contractAddress, abi, provider);

// 📥 fetch certificate
async function getCertificate(certId) {
    const [pubHash, owner] = await contract.getCertificate(certId);

    return {
        pubHash: pubHash.toString(),
        owner: owner
    };
}

module.exports = { getCertificate, contract, provider };