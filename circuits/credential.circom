pragma circom 2.0.0;

include "circomlib/circuits/poseidon.circom";
include "circomlib/circuits/comparators.circom";

template CGPAVerifier() {

    // 🔐 AUTH
    signal input secret;
    signal input pubHash;

    signal hash;
    hash <== Poseidon(1)([secret]);
    pubHash === hash;

    // 📊 CGPA CHECK
    signal input cgpa;
    signal input threshold;

    signal output result;

    component gt = GreaterThan(32);
    gt.in[0] <== cgpa;
    gt.in[1] <== threshold;

    result <== gt.out;
}

component main = CGPAVerifier();