import { persistentAtom } from '@nanostores/persistent'
import { atom } from 'nanostores'
import type { Player, Room } from './supabase'

// Persistent store for the list of local players
export const $localPlayers = persistentAtom<string[]>('impostor_local_players', [], {
  encode: JSON.stringify,
  decode: JSON.parse
})

// Current active player index (for passing the phone)
export const $activePlayerIndex = atom<number>(0)

// Current active room
export const $currentRoom = atom<Room | null>(null)

// Current round data
export const $roundData = atom<any | null>(null)

// Current game players (with roles)
export const $gamePlayers = persistentAtom<Player[]>('impostor_game_players', [], {
  encode: JSON.stringify,
  decode: JSON.parse
})

// Helper functions
export const setLocalPlayers = (names: string[]) => $localPlayers.set(names)
export const setGamePlayers = (players: Player[]) => $gamePlayers.set(players)
export const setRound = (round: any) => $roundData.set(round)
export const nextPlayer = () => $activePlayerIndex.set($activePlayerIndex.get() + 1)
export const resetPlayerIndex = () => $activePlayerIndex.set(0)
export const setRoom = (room: Room) => $currentRoom.set(room)
