const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

const wallet = new ethers.Wallet(
    "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80",
    provider
);

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const abi = [
    "function storeCertificate(string memory certId, bytes32 pubHash, address studentWallet)"
];

const contract = new ethers.Contract(contractAddress, abi, wallet);

async function main() {
    const certId = "CERT-001";

    // ⚠️ TEMP HASH
    const pubHash = ethers.keccak256(
        ethers.toUtf8Bytes("12345")
    );

    const tx = await contract.storeCertificate(
        certId,
        pubHash,
        wallet.address
    );

    await tx.wait();

    console.log("✅ Certificate stored on blockchain");
}

main();