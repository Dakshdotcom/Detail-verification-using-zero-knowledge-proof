const express = require("express");
const snarkjs = require("snarkjs");
const fs = require("fs");
const { ethers } = require("ethers");

const { getCertificate } = require("./contract");

const app = express();
app.use(express.json());

// load verification key
const verificationKey = JSON.parse(
    fs.readFileSync("../circuits/verification_key.json")
);


// ==============================
// 🧾 GENERATE PROOF (STUDENT)
// ==============================
app.post("/generate-proof", async (req, res) => {
    try {
        const { certId, cgpa, threshold, secret } = req.body;

        const cert = await getCertificate(certId);

        const { proof, publicSignals } =
            await snarkjs.groth16.fullProve(
                {
                    secret: secret,
                    pubHash: cert.pubHash,
                    cgpa: cgpa,
                    threshold: threshold
                },
                "../circuits/credential_js/credential.wasm",
                "../circuits/credential.zkey"
            );

        res.json({ proof, publicSignals });

    } catch (err) {
        console.error(err);
        res.status(500).send("Proof generation failed");
    }
});


// ==============================
// ✅ VERIFY PROOF (EMPLOYER)
// ==============================
app.post("/verify", async (req, res) => {
    try {
        const { proof, publicSignals, signature, certId } = req.body;

        const isValid = await snarkjs.groth16.verify(
            verificationKey,
            publicSignals,
            proof
        );

        const recovered = ethers.verifyMessage(
            JSON.stringify(proof),
            signature
        );

        const cert = await getCertificate(certId);

        const isOwner =
            recovered.toLowerCase() === cert.owner.toLowerCase();

        res.json({ result: isValid && isOwner });

    } catch (err) {
        console.error(err);
        res.status(500).send("Verification failed");
    }
});


app.listen(3000, () => {
    console.log("🚀 Backend running on port 3000");
});