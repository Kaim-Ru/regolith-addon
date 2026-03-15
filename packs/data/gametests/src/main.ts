import { system, TicksPerSecond, world } from '@minecraft/server';

system.runInterval(() => {
  let player_count = world.getAllPlayers().length;
  if (player_count > 0) {
    world.sendMessage(
      `It has been ${system.currentTick / TicksPerSecond} seconds`,
    );
  }
}, 100);
