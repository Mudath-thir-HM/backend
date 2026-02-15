CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    wins INT DEFAULT 0,
    losses INT DEFAULT 0,
    draws INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE games (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player1_id UUID REFERENCES users(id),
    player2_id UUID REFERENCES users(id),
    player1_move VARCHAR(10), --'rock' | 'paper' | 'scissors'
    player2_move VARCHAR(10),
    winner_id UUID REFERENCES users(id), --NULL = draw
    status VARCHAR(20) DEFAULT 'waiting', -- 'waiting' | 'active' | 'finished',
    finished_at TIMESTAMP
)