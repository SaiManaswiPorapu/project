## 🗳️ Blockchain Voting System

A decentralized voting application built on Ethereum blockchain that stores votes immutably, prevents double voting, and calculates results on-chain.

### ✨ Key Features

- **Immutable Voting Records**: All votes stored permanently on blockchain
- **Double Voting Prevention**: Smart contract prevents the same address from voting twice
- **On-Chain Result Calculation**: Results calculated directly in smart contract
- **Transparent Voting History**: Complete audit trail of all votes
- **Real-time Results**: Live dashboard showing voting progress
- **Blockchain Network Status**: Monitor network information and contract details

### 🏗️ Architecture

#### Smart Contract (VotingSystem.sol)
- Manages proposals and voting
- Stores vote records immutably
- Calculates results on-chain
- Prevents double voting with mapping

#### Backend (server.js)
- Express.js server
- Web3.js for blockchain interaction
- RESTful API endpoints for voting operations
- Calls smart contract functions

#### Frontend (voting.html)
- Bootstrap responsive UI
- Real-time proposal and results display
- Vote casting interface
- Blockchain network monitoring
- Voting history viewer

### 🚀 Setup Instructions

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Deploy Smart Contract

**Option A: Using Remix IDE**
- Go to [Remix IDE](https://remix.ethereum.org/)
- Create new file: `VotingSystem.sol`
- Copy contract code from `contracts/VotingSystem.sol`
- Compile and deploy to local Ganache network
- Copy deployed contract address

**Option B: Using Hardhat**
```bash
npm install --save-dev hardhat
npx hardhat init
# Follow prompts and deploy using scripts
```

#### 3. Configure Environment

Create `.env` file in project root:
```env
ETHEREUM_RPC_URL=http://127.0.0.1:8545
VOTING_CONTRACT_ADDRESS=0x<YOUR_DEPLOYED_CONTRACT_ADDRESS>
PORT=3000
```

#### 4. Start Ganache (Local Ethereum Network)

**Install Ganache CLI:**
```bash
npm install -g ganache-cli
```

**Start Ganache:**
```bash
ganache-cli --deterministic
```

This will give you 10 test accounts with private keys.

#### 5. Start the Application
```bash
npm start
```

Access at: `http://localhost:3000`

### 📡 API Endpoints

#### Get Proposals
```
GET /api/proposals
```
Returns all proposals from blockchain

#### Add Proposal
```
POST /api/proposals
Content-Type: application/json

{
  "title": "Proposal Title",
  "description": "Proposal Description"
}
```

#### Cast Vote
```
POST /api/vote
Content-Type: application/json

{
  "voterAddress": "0x...",
  "proposalId": 0
}
```

#### Get Results
```
GET /api/results
```
Returns calculated voting results

#### Get Voting History
```
GET /api/voting-history
```
Returns all votes cast on blockchain

#### Blockchain Info
```
GET /api/blockchain-info
```
Returns network details

#### Voter Status
```
GET /api/voter/:address
```
Returns which proposals an address has voted on

### 🔐 Security Features

✅ **Double Voting Prevention**: Smart contract tracks voters per proposal
✅ **Immutable Records**: Votes cannot be modified once recorded
✅ **Transparent**: All votes visible on-chain
✅ **On-Chain Verification**: Results calculated by smart contract
✅ **Complete Audit Trail**: Full voting history preserved

### 📊 How It Works

1. **Proposal Creation**: Owner adds proposals to smart contract
2. **Voting**: Users cast votes, preventing duplicates automatically
3. **Result Calculation**: Smart contract functions calculate results on-chain
4. **Transparency**: All transactions visible on blockchain

### 🛠️ Technology Stack

- **Blockchain**: Ethereum
- **Smart Contract**: Solidity ^0.8.0
- **Backend**: Node.js + Express.js
- **Blockchain Interaction**: Web3.js
- **Frontend**: HTML5 + Bootstrap 4 + JavaScript
- **Local Dev Network**: Ganache

### 📝 Example Workflow

1. Deploy `VotingSystem.sol` to Ganache
2. Start server: `npm start`
3. Open `http://localhost:3000`
4. Add proposals (as contract owner)
5. Cast votes from different addresses
6. View live results calculated on-chain
7. Check voting history and blockchain info

### ⚠️ Important Notes

- Store private keys securely
- Test thoroughly on local network before mainnet
- Gas fees apply on public networks
- Smart contract is immutable once deployed

### 📚 Learning Resources

- [Ethereum Docs](https://ethereum.org/en/developers/docs/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Web3.js Documentation](https://web3js.readthedocs.io/)
- [Ganache Documentation](https://www.trufflesuite.com/ganache)

### 🤝 Contributing

Feel free to submit issues and enhancement requests!

### 📄 License

ISC License

---

Built with ❤️ for transparent voting
