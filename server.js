const express = require('express');
const Web3 = require('web3');
const bodyParser = require('body-parser');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = 3000;

// Web3 initialization
const web3 = new Web3('http://127.0.0.1:8545');
const CONTRACT_ADDRESS = process.env.VOTING_CONTRACT_ADDRESS;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// Smart Contract ABI (Voting contract)
const votingABI = [
  {
    "inputs": [{"internalType": "string", "name": "proposal", "type": "string"}],
    "name": "addProposal",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "proposalId", "type": "uint256"}],
    "name": "vote",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getProposals",
    "outputs": [{"internalType": "string[]", "name": "", "type": "string[]"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "uint256", "name": "proposalId", "type": "uint256"}],
    "name": "getVoteCount",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getWinningProposal",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllVoters",
    "outputs": [{"internalType": "address[]", "name": "", "type": "address[]"}],
    "stateMutability": "view",
    "type": "function"
  }
];

const votingContract = new web3.eth.Contract(votingABI, CONTRACT_ADDRESS);

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public/voting.html')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running on blockchain mode', timestamp: new Date() });
});

// Get blockchain info
app.get('/api/blockchain-info', async (req, res) => {
  try {
    const blockNumber = await web3.eth.getBlockNumber();
    const networkId = await web3.eth.net.getId();
    const accounts = await web3.eth.getAccounts();
    
    res.json({
      blockNumber,
      networkId,
      accountsAvailable: accounts.length,
      contractAddress: CONTRACT_ADDRESS,
      web3Version: web3.version
    });
  } catch (err) {
    res.status(500).json({ error: 'Error fetching blockchain info', details: err.message });
  }
});

// Get all proposals
app.get('/api/proposals', async (req, res) => {
  try {
    const proposals = await votingContract.methods.getProposals().call();
    const proposalsWithVotes = await Promise.all(
      proposals.map(async (proposal, index) => ({
        id: index,
        name: proposal,
        votes: await votingContract.methods.getVoteCount(index).call()
      }))
    );
    res.json(proposalsWithVotes);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching proposals', details: err.message });
  }
});

// Add new proposal to blockchain
app.post('/api/proposals', async (req, res) => {
  try {
    const { proposalName } = req.body;
    if (!proposalName) return res.status(400).json({ error: 'Proposal name required' });
    
    const accounts = await web3.eth.getAccounts();
    const tx = votingContract.methods.addProposal(proposalName);
    const gas = await tx.estimateGas({ from: accounts[0] });
    
    const receipt = await tx.send({
      from: accounts[0],
      gas: gas,
      gasPrice: await web3.eth.getGasPrice()
    });
    
    res.json({
      success: true,
      message: 'Proposal added to blockchain',
      transactionHash: receipt.transactionHash,
      blockNumber: receipt.blockNumber
    });
  } catch (err) {
    res.status(500).json({ error: 'Error adding proposal', details: err.message });
  }
});

// Cast vote on blockchain
app.post('/api/vote', async (req, res) => {
  try {
    const { proposalId } = req.body;
    if (proposalId === undefined) return res.status(400).json({ error: 'Proposal ID required' });
    
    const accounts = await web3.eth.getAccounts();
    const tx = votingContract.methods.vote(proposalId);
    const gas = await tx.estimateGas({ from: accounts[0] });
    
    const receipt = await tx.send({
      from: accounts[0],
      gas: gas,
      gasPrice: await web3.eth.getGasPrice()
    });
    
    res.json({
      success: true,
      message: 'Vote recorded on blockchain',
      voter: accounts[0],
      transactionHash: receipt.transactionHash,
      blockNumber: receipt.blockNumber
    });
  } catch (err) {
    res.status(500).json({ error: 'Error casting vote', details: err.message });
  }
});

// Get voting results (calculated on blockchain)
app.get('/api/results', async (req, res) => {
  try {
    const proposals = await votingContract.methods.getProposals().call();
    const winningId = await votingContract.methods.getWinningProposal().call();
    
    const results = await Promise.all(
      proposals.map(async (proposal, index) => {
        const voteCount = await votingContract.methods.getVoteCount(index).call();
        return {
          id: index,
          name: proposal,
          votes: parseInt(voteCount),
          percentage: ((parseInt(voteCount) / proposals.length) * 100).toFixed(2) + '%',
          isWinner: index === parseInt(winningId)
        };
      })
    );
    
    const totalVotes = results.reduce((sum, r) => sum + r.votes, 0);
    
    res.json({
      results,
      totalVotes,
      winningProposal: proposals[winningId],
      calculatedOnBlockchain: true
    });
  } catch (err) {
    res.status(500).json({ error: 'Error calculating results', details: err.message });
  }
});

// Get all voters
app.get('/api/voters', async (req, res) => {
  try {
    const voters = await votingContract.methods.getAllVoters().call();
    res.json({
      totalVoters: voters.length,
      voters: voters,
      storedOnBlockchain: true
    });
  } catch (err) {
    res.status(500).json({ error: 'Error fetching voters', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Blockchain Voting Server running at http://localhost:${PORT}`);
  console.log(`📡 Connected to Web3 at http://127.0.0.1:8545`);
  console.log(`🔗 Contract Address: ${CONTRACT_ADDRESS}`);
});
