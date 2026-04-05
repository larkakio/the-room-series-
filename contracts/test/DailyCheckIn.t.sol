// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {DailyCheckIn} from "../src/DailyCheckIn.sol";

contract DailyCheckInTest is Test {
    DailyCheckIn public c;

    address alice = address(0xA11CE);
    uint256 internal constant DAY = 1 days;

    function setUp() public {
        c = new DailyCheckIn();
    }

    function test_firstCheckIn_streakOne() public {
        vm.prank(alice);
        vm.expectEmit(true, true, false, true);
        emit DailyCheckIn.CheckedIn(alice, block.timestamp / DAY, 1);
        c.checkIn();
        assertEq(c.lastCheckInDay(alice), block.timestamp / DAY);
        assertEq(c.currentStreak(alice), 1);
    }

    function test_revert_msgValue() public {
        vm.deal(alice, 1 ether);
        vm.expectRevert(DailyCheckIn.NoEthAllowed.selector);
        vm.prank(alice);
        c.checkIn{value: 1 wei}();
    }

    function test_revert_sameDayTwice() public {
        vm.startPrank(alice);
        c.checkIn();
        vm.expectRevert(DailyCheckIn.AlreadyCheckedIn.selector);
        c.checkIn();
        vm.stopPrank();
    }

    function test_nextDay_incrementsStreak() public {
        vm.startPrank(alice);
        uint256 day0 = block.timestamp / DAY;
        c.checkIn();
        vm.warp((day0 + 1) * DAY);
        c.checkIn();
        assertEq(c.currentStreak(alice), 2);
        vm.stopPrank();
    }

    function test_gapDay_resetsStreak() public {
        vm.startPrank(alice);
        uint256 day0 = block.timestamp / DAY;
        c.checkIn();
        vm.warp((day0 + 2) * DAY);
        vm.expectEmit(true, true, false, true);
        emit DailyCheckIn.CheckedIn(alice, block.timestamp / DAY, 1);
        c.checkIn();
        assertEq(c.currentStreak(alice), 1);
        vm.stopPrank();
    }
}
