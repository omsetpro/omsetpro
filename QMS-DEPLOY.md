# OmsetPro on QMS Testnet — deploy plan

Prepared 30 Dec 2026 for QMS Builder Program Cohort 2
(application deadline: 31 Dec 2026, 13:00 UTC / 20:00 WIB,
https://qms.finance/builders-program).

## Network (verified live 30 Dec 2026)

- Network name: QMS Testnet
- Chain ID: 19480 (0x4c18) — confirmed via `eth_chainId` on the public RPC
- RPC: https://rpc.testnet.qms.finance
- Currency: QMS (testnet, no monetary value)
- Explorer: https://testnet.qmsscan.io
- Faucet: https://faucet.testnet.qms.finance (10 QMS/request, 4 requests/24h)

Frontend chain config added at `src/config/qms-testnet.ts`.

## Contract fit

`contracts/src/OmsetPro.sol` escrows the chain's native currency
(`msg.value`), with a 1% protocol fee at funding. On Arc that native
currency is USDC; on QMS Testnet it is test QMS. No contract change is
needed for a testnet deployment. Constructor takes one argument:
`feeRecipient` (address).

## Deploy steps (owner signs)

1. Add QMS Testnet to MetaMask/Rabby with the values above.
2. Claim test QMS from the faucet to the deployer address.
3. Deploy `OmsetPro` with `feeRecipient` = owner's address:
   - Remix: compile `OmsetPro.sol` (Solidity 0.8.28, optimizer as in
     foundry.toml), environment "Injected Provider", constructor arg =
     fee recipient address.
   - Or Foundry:
     `forge script script/DeployOmsetPro.s.sol --rpc-url https://rpc.testnet.qms.finance --broadcast`
     with `OMSETPRO_FEE_RECIPIENT` set and the deployer key in Foundry's
     keystore flow.
4. Record the deployed address + tx hash, verify on QMSScan, and put the
   explorer link in the Builder Program application.
5. Optional but strong: create one test agreement and fund it with test
   QMS so the explorer shows real usage, not just a deployment.

## Notes

- Testnet state can reset; a reset wipes the deployment. Redeploy if so.
- Do not claim mainnet presence on QMS. This is a testnet expansion demo
  ahead of QMS mainnet (targeted Q1–Q2 2027).
- OmsetPro's home chain remains Arc Mainnet
  (contract 0x68f7b5056B0BD68f5768398598BCB30e2F8470c9).
