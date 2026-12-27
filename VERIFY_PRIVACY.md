# Independent Privacy & Air-Gapped Verification Guide

BlastTrace ships as precompiled native binary wheels to protect its proprietary **BlastTrace Native Core**. Because you shouldn't have to take any vendor's word on privacy, here are **3 independent, zero-trust tests** you can run yourself in under 2 minutes to verify that **zero bytes of your source code ever leave your machine**.

---

## Test 1: Run BlastTrace With Zero Network Access (Airplane Mode / Network Namespace)

BlastTrace's indexing, cross-stack reachability, and pre-edit verification run entirely in local volatile RAM.

**Linux (isolated network namespace — zero network interfaces):**
```bash
unshare -rn blasttrace check users.balance ./demo-app
```

**macOS / Windows:**
1. Turn on **Airplane Mode** (or disconnect Wi-Fi / Ethernet).
2. Run:
   ```bash
   blasttrace check users.balance ./demo-app
   ```
3. You will get the exact same full-stack blast-radius trace with zero network errors.

*(For Pro and Team licenses, **14-Day Air-Gapped Offline Mode** allows full offline operation for up to 14 consecutive days after activation.)*

---

## Test 2: Inspect Outbound Network Traffic (`tcpdump` / Wireshark / `mitmproxy`)

Run a packet capture while indexing a repository or calling BlastTrace MCP tools:

```bash
# In Terminal 1 (Linux / macOS)
sudo tcpdump -i any -n 'tcp port 443 or udp port 53'

# In Terminal 2
blasttrace check users.balance ./demo-app
```

**Expected Result:**
- **0 outbound DNS queries and 0 outbound HTTPS connections** during repository indexing, symbol reachability, or contract analysis.
- The **only** outbound network call BlastTrace ever makes is during explicit license activation, deactivation, or periodic seat verification:
  - `POST https://blasttrace.dev/api/license/verify`
  - `POST https://blasttrace.dev/api/license/deactivate`
- **Payload sent during license checks:** Only your license key and an anonymous one-way hardware fingerprint hash. **Zero** repository names, file paths, AST nodes, diffs, or source code are ever transmitted.

---

## Test 3: Enterprise Firewall / Egress Policy

For locked-down fintech, healthcare, or defense workstations and CI runners:

- **Strictest (Air-Gapped):** Block 100% of outbound traffic from `blasttrace` after initial activation (valid for up to 14 days on paid Pro/Team seats).
- **Standard Allowlist:** Permit outbound HTTPS (`443`) **only** to `blasttrace.dev` (`/api/license/*`) and deny all other destinations.

---

Questions from your security or compliance team? Email **support@blasttrace.dev**.
