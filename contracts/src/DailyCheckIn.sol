// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @notice Daily on-chain check-in on Base. One successful call per UTC day per address. No ETH accepted.
/// @dev Stores last day as (dayIndex + 1) so "never" (0) is distinct from "day 0".
contract DailyCheckIn {
    /// @notice 0 = never checked in; otherwise blockchain day index + 1
    mapping(address => uint256) public lastCheckInEncoded;
    mapping(address => uint256) public currentStreak;

    event CheckedIn(address indexed user, uint256 indexed dayIndex, uint256 streak);

    error NoEthAllowed();
    error AlreadyCheckedIn();

    function checkIn() external payable {
        if (msg.value != 0) revert NoEthAllowed();

        uint256 today = block.timestamp / 1 days;
        uint256 encoded = lastCheckInEncoded[msg.sender];
        uint256 lastDay = encoded == 0 ? type(uint256).max : encoded - 1;

        if (encoded != 0 && lastDay == today) revert AlreadyCheckedIn();

        uint256 streak = 1;
        if (encoded != 0 && lastDay == today - 1) {
            streak = currentStreak[msg.sender] + 1;
        }

        lastCheckInEncoded[msg.sender] = today + 1;
        currentStreak[msg.sender] = streak;

        emit CheckedIn(msg.sender, today, streak);
    }

    /// @return dayIndex Last UTC day index checked in, or 0 if never.
    function lastCheckInDay(address user) external view returns (uint256 dayIndex) {
        uint256 enc = lastCheckInEncoded[user];
        return enc == 0 ? 0 : enc - 1;
    }
}
