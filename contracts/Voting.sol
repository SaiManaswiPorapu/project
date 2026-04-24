// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Voting {
    struct Voter {
        bool hasVoted;
        uint256 vote;
    }

    struct Proposal {
        string name;
        uint256 voteCount;
    }

    address public chairperson;
    mapping(address => Voter) public voters;
    Proposal[] public proposals;
    address[] public votersList;

    event ProposalAdded(string indexed proposalName, uint256 indexed proposalId);
    event VoteCast(address indexed voter, uint256 indexed proposalId);

    constructor() {
        chairperson = msg.sender;
    }

    function addProposal(string memory proposalName) public {
        proposals.push(Proposal({
            name: proposalName,
            voteCount: 0
        }));
        emit ProposalAdded(proposalName, proposals.length - 1);
    }

    function vote(uint256 proposalId) public {
        require(!voters[msg.sender].hasVoted, "Voter has already voted!");
        require(proposalId < proposals.length, "Invalid proposal ID");
        
        voters[msg.sender].hasVoted = true;
        voters[msg.sender].vote = proposalId;
        proposals[proposalId].voteCount += 1;
        
        votersList.push(msg.sender);
        emit VoteCast(msg.sender, proposalId);
    }

    function getProposals() public view returns (string[] memory) {
        string[] memory proposalNames = new string[](proposals.length);
        for (uint256 i = 0; i < proposals.length; i++) {
            proposalNames[i] = proposals[i].name;
        }
        return proposalNames;
    }

    function getVoteCount(uint256 proposalId) public view returns (uint256) {
        require(proposalId < proposals.length, "Invalid proposal ID");
        return proposals[proposalId].voteCount;
    }

    function getWinningProposal() public view returns (uint256) {
        uint256 winningVoteCount = 0;
        uint256 winningProposal = 0;
        for (uint256 i = 0; i < proposals.length; i++) {
            if (proposals[i].voteCount > winningVoteCount) {
                winningVoteCount = proposals[i].voteCount;
                winningProposal = i;
            }
        }
        return winningProposal;
    }

    function getAllVoters() public view returns (address[] memory) {
        return votersList;
    }

    function getVoterInfo(address voterAddress) public view returns (bool, uint256) {
        return (voters[voterAddress].hasVoted, voters[voterAddress].vote);
    }
}
