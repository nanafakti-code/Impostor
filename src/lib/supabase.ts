import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase URL or Anon Key is missing. Check your .env file.')
}

export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : { from: () => ({ select: () => ({ eq: () => ({ single: () => ({ data: null, error: new Error('Supabase not configured') }) }) }) }) } as any

export type RoomStatus = 'LOBBY' | 'PLAYING' | 'VOTING' | 'FINISHED'

export interface Character {
  id: string
  name: string
}

export interface Player {
  id: string
  room_id: string
  user_id: string
  nickname: string
  is_impostor: boolean
}

export interface Room {
  id: string
  code: string
  host_id: string
  status: RoomStatus
}

export interface Clue {
    id: string
    character_id: string
    text: string
}

export interface Round {
    id: string
    room_id: string
    character_id: string
    state: any
}

export interface Vote {
    id: string
    round_id: string
    voter_id: string
    voted_id: string
}

export const createRoom = async (nickname: string) => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    const userId = crypto.randomUUID()
    
    // Create room
    const { data: roomData, error: roomError } = await supabase
        .from('rooms')
        .insert({ code, host_id: userId })
        .select()
        .single()

    if (roomError) throw roomError

    // Add host as player
    const { data: playerData, error: playerError } = await supabase
        .from('players')
        .insert({ room_id: roomData.id, user_id: userId, nickname })
        .select()
        .single()

    if (playerError) throw playerError

    return { room: roomData as Room, player: playerData as Player }
}

export const joinRoom = async (code: string, nickname: string) => {
    // Check room
    const { data: roomData, error: roomError } = await supabase
        .from('rooms')
        .select()
        .eq('code', code.toUpperCase())
        .single()

    if (roomError) throw new Error('Room not found')

    const userId = crypto.randomUUID()

    // Add player
    const { data: playerData, error: playerError } = await supabase
        .from('players')
        .insert({ room_id: roomData.id, user_id: userId, nickname })
        .select()
        .single()

    if (playerError) throw playerError

    return { room: roomData as Room, player: playerData as Player }
}

export const getPlayers = async (roomId: string) => {
    const { data, error } = await supabase
        .from('players')
        .select()
        .eq('room_id', roomId)
    
    if (error) throw error
    return data as Player[]
}

export const startRound = async (roomId: string) => {
    // Choose random character
    const { data: charData, error: charError } = await supabase
        .from('characters')
        .select('*')
    
    if (charError || !charData.length) throw charError

    const character = charData[Math.floor(Math.random() * charData.length)]

    // Set one player as impostor
    const players = await getPlayers(roomId)
    if (!players.length) throw new Error('No players found')

    const impostorIndex = Math.floor(Math.random() * players.length)
    const impostorId = players[impostorIndex].id

    // Update players table
    await supabase.from('players').update({ is_impostor: false }).eq('room_id', roomId)
    await supabase.from('players').update({ is_impostor: true }).eq('id', impostorId)

    // Create round
    const { data: roundData, error: roundError } = await supabase
        .from('rounds')
        .insert({ room_id: roomId, character_id: character.id })
        .select()
        .single()
    
    if (roundError) throw roundError

    // Move room to PLAYING
    await supabase.from('rooms').update({ status: 'PLAYING' }).eq('id', roomId)

    return { round: roundData, character, players }
}

export const getCharacter = async (characterId: string) => {
    const { data, error } = await supabase
        .from('characters')
        .select()
        .eq('id', characterId)
        .single()
    
    if (error) throw error
    return data as Character
}

export const castVote = async (roundId: string, voterId: string, votedId: string) => {
    const { error } = await supabase
        .from('votes')
        .insert({ round_id: roundId, voter_id: voterId, voted_id: votedId })
    
    if (error) throw error
}

export const getVotes = async (roundId: string) => {
    const { data, error } = await supabase
        .from('votes')
        .select()
        .eq('round_id', roundId)
    
    if (error) throw error
    return data as Vote[]
}
