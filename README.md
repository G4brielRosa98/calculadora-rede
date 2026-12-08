# Calculadora de rede de casa

Calculadora em **Node.js** que monta uma rede doméstica `/24`: mostra a rede, a máscara, o gateway, o broadcast e o IP de cada máquina.

## Como usar

```
node rede.js <rede> <quantidade>
```

Exemplo, para uma casa com 10 máquinas:

```
node rede.js 192.168.1 10
```

Resultado:

```
Calculadora de rede de casa
Rede: 192.168.1.0
Máscara: 255.255.255.0 (/24)
Gateway: 192.168.1.1
Broadcast: 192.168.1.255
Máquina 1: 192.168.1.2
Máquina 2: 192.168.1.3
...
Máquina 10: 192.168.1.11
```

## Conceitos

- **IP**: o endereço de cada máquina na rede.
- **Máscara** (`255.255.255.0` ou `/24`): separa a parte da rede (`192.168.1`) da parte da máquina (o último número).
- **Rede** (`.0`) e **broadcast** (`.255`): reservados, nenhuma máquina usa.
- **Gateway** (`.1`): o roteador, a saída para a internet.
- **Loopback** (`127.0.0.1`): a própria máquina.

## O que aprendi

- Ler valores do terminal com `process.argv`
- Juntar textos com `+`
- Repetir ações com o laço `for`

## Próximos passos

- Aceitar outras máscaras (`/25`, `/26`...)
- Calcular redes de OLTs
