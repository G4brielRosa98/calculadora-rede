console.log("Calculadora de rede de casa");

const rede = process.argv[2]
const quantidade = Number(process.argv[3]);

if (process.argv.length <4) {
    console.log("Uso: node rede.js <rede> <quantidade>");
    console.log("Exemplo: node rede.js 192.168.1 10");
    process.exit(1);
}

if (quantidade > 253) {
    console.log("Erro: uma rede /24 cabe no máximo 253 máquinas");
    process.exit(1);
}

if (isNaN(quantidade) || quantidade < 1) {
    console.log("Erro: a quantidade precisa ser um número maior que 0");
    process.exit(1);
}

console.log("Rede:", rede + ".0");
console.log("Máscara: 255.255.255.0 (/24)");
console.log("Gateway:", rede + ".1");
console.log("Broadcast:", rede + ".255")

for (let i = 1; i <= quantidade; i++) {
    console.log("Máquina", i + ":", rede + "." + (i + 1));
}

const livres = 253 - quantidade;
console.log("IPs livres:", livres);