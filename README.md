# Blockchain-Based Voting System

A secure, transparent, and decentralized voting system built with Ethereum smart contracts and Express.js.

## Features

✅ **Blockchain Storage** - All votes and proposals stored immutably on Ethereum
✅ **Smart Contract** - Voting logic executed on blockchain
✅ **Double Voting Prevention** - Cryptographic enforcement at contract level
✅ **On-Chain Results** - Vote tallying and winner determination on blockchain
✅ **Voter Tracking** - Complete voter transparency
✅ **Transaction Hashes** - Every action recorded with TX hash for audit trail
✅ **Real-time Updates** - Live results calculated from blockchain

## Requirements

- Node.js (v14+)
- Ganache CLI (for local Ethereum network)
- Web3.js
- Express.js

## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/SaiManaswiPorapu/project.git
cd project
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Ganache (Local Ethereum Network)
```bash
# Install Ganache globally (if not already)
npm install -g ganache-cli

# Start Ganache on port 8545
ganache-cli --port 8545
```

### 4. Deploy Smart Contract

**Option A: Using Remix IDE**
1. Go to https://remix.ethereum.org
2. Create new file: `Voting.sol`
3. Copy contents from `contracts/Voting.sol`
4. Compile and deploy to Ganache
5. Copy deployed contract address

**Option B: Using Hardhat**
```bash
npm install --save-dev hardhat
npx hardhat init
# Follow prompts and deploy Voting.sol
```

### 5. Configure Environment
```bash
# Copy example env file
cp .env.example .env

# Edit .env with your contract address
VOTING_CONTRACT_ADDRESS=0x<your_deployed_contract_address>
```

### 6. Start the Server
```bash
npm start
```

Server will run at `http://localhost:3000`

## API Endpoints

### Core Voting APIs

#### Get All Proposals
```
GET /api/proposals
```
Returns array of proposals with vote counts.

#### Add Proposal
```
POST /api/proposals
Body: { "proposalName": "Your Proposal" }
```
Adds new proposal to blockchain and returns transaction hash.

#### Cast Vote
```
POST /api/vote
Body: { "proposalId": 0 }
```
Records vote on blockchain for specified proposal.

#### Get Results
```
GET /api/results
```
Calculates and returns voting results from blockchain.

#### Get All Voters
```
GET /api/voters
```
Returns list of all addresses that have voted.

### System APIs

#### Blockchain Info
```
GET /api/blockchain-info
```
Returns network details, block number, contract address.

#### Health Check
```
GET /api/health
```
Verifies server is running.

## Smart Contract Functions

### `addProposal(string memory proposalName)`
Adds a new proposal to the voting system.

### `vote(uint256 proposalId)`
Casts a vote for the specified proposal. Prevents double voting.

### `getProposals()`
Returns array of all proposal names.

### `getVoteCount(uint256 proposalId)`
Returns vote count for a specific proposal.

### `getWinningProposal()`
Returns the index of the proposal with the most votes.

### `getAllVoters()`
Returns array of all voter addresses.

### `getVoterInfo(address voterAddress)`
Returns voting status and vote choice for an address.

## Architecture

```
┌─────────────────────────────────────┐
│         Frontend (voting.html)      │
│  - Vote Interface                   │
│  - Add Proposals                    │
│  - View Results (Real-time)         │
│  - Voter List                       │
└────────────────┬────────────────────┘
                 │ HTTP REST API
┌────────────────▼────────────────────┐
│       Backend (server.js)           │
│  - Express.js Server                │
│  - Web3.js Integration              │
│  - Transaction Handling             │
└────────────────┬────────────────────┘
                 │ Web3 (RPC)
┌────────────────▼────────────────────┐
│   Ethereum Network (Ganache)        │
│  ┌────────────────────────────────┐ │
│  │   Voting Smart Contract        │ │
│  │  - Vote Recording              │ │
│  │  - Results Calculation         │ │
│  │  - Double Voting Prevention    │ │
│  └────────────────────────────────┘ │
└─────────────────────────────────────┘
```

## Usage Example

### Step 1: Add Proposals
```javascript
// POST /api/proposals
{
  "proposalName": "Candidate A"
}
// Returns: { transactionHash: "0x..." }
```

### Step 2: Cast Votes
```javascript
// POST /api/vote
{
  "proposalId": 0
}
// Returns: { voter: "0x...", transactionHash: "0x..." }
```

### Step 3: View Results
```javascript
// GET /api/results
// Returns:
{
  "results": [
    { "id": 0, "name": "Candidate A", "votes": 5, "percentage": "50%", "isWinner": true },
    { "id": 1, "name": "Candidate B", "votes": 3, "percentage": "30%", "isWinner": false }
  ],
  "totalVotes": 8,
  "winningProposal": "Candidate A",
  "calculatedOnBlockchain": true
}
```

## Security Features

1. **Immutability** - All votes stored permanently on blockchain
2. **Transparency** - Every transaction has a hash for verification
3. **Double Voting Prevention** - Enforced at smart contract level
4. **Decentralization** - No central database to tamper with
5. **Cryptographic Security** - Ethereum's security protects votes

## Troubleshooting

### Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:8545
```
**Solution:** Start Ganache: `ganache-cli --port 8545`

### Invalid Contract Address
```
Error: Invalid contract address
```
**Solution:** Ensure `.env` has correct contract address from deployment.

### Already Voted Error
```
Error: Voter has already voted!
```
**Solution:** Use different account (Ganache provides multiple accounts).

### Out of Gas
```
Error: VM Exception while processing transaction
```
**Solution:** Increase gas limit or use different Ganache account.

## Files Structure

```
project/
├── server.js                 # Express server with Web3 integration
├── contracts/
│   └── Voting.sol           # Smart contract (Solidity)
├── public/
│   ├── voting.html          # Main UI
│   ├── index.html           # Sign-up page
│   ├── login.html           # Login page
│   └── main.html            # Dashboard
├── models/
│   └── Notes.js             # (Legacy - not used in v2.0)
├── package.json             # Dependencies
├── .env.example             # Environment template
└── README.md                # This file
```

## Migration from MongoDB

This version replaces the MongoDB-based voting system with blockchain:

- ❌ MongoDB: Centralized, mutable, tamperable
- ✅ Blockchain: Decentralized, immutable, transparent

## Future Enhancements

- [ ] Multi-signature wallet integration
- [ ] Time-locked voting periods
- [ ] Token-weighted voting
- [ ] Voting delegation
- [ ] Mainnet deployment
- [ ] Mobile app

## License

ISC

## Support

For issues and questions, please open a GitHub issue.
