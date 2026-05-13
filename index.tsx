import React, { useEffect, useState } from 'react'

export default function NeonDodgeBananaGame() {
  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 overflow-hidden">
      <Game />
    </div>
  )
}



function Game() {
  const [playerX, setPlayerX] = useState(180)
  const [bananas, setBananas] = useState([])
  
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [speed, setSpeed] = useState(3)
  const [playerEmoji, setPlayerEmoji] = useState('🗿')
  const [customImage, setCustomImage] = useState(null)
  const [started, setStarted] = useState(false)

  const [background, setBackground] = useState('bg-gradient-to-b from-sky-400 to-blue-700')
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    const move = (e) => {
      if (gameOver || !started) return

      if (e.key === 'ArrowLeft') {
        setPlayerX((x) => Math.max(0, x - 25))
      }
      if (e.key === 'ArrowRight') {
        setPlayerX((x) => Math.min(360, x + 25))
      }
    }

    window.addEventListener('keydown', move)
    return () => window.removeEventListener('keydown', move)
  }, [gameOver, started])
  useEffect(() => {
    if (gameOver || !started) return

    const spawn = setInterval(() => {
      setBananas((prev) => [
        ...prev,
        {
          x: Math.random() * 360,
          y: 0,
          id: Math.random(),
        },
      ])
    }, 900)

    return () => clearInterval(spawn)
  }, [gameOver, started])

  useEffect(() => {
    if (gameOver || !started) return

    const loop = setInterval(() => {
      setBananas((prev) => {
        const updated = prev
          .map((b) => ({ ...b, y: b.y + speed }))
          .filter((b) => b.y < (fullscreen ? window.innerHeight : 700))

        updated.forEach((b) => {
          const hit =
            b.y > (fullscreen ? window.innerHeight - 140 : 540) &&
            b.y < (fullscreen ? window.innerHeight - 60 : 620) &&
            Math.abs(b.x - playerX) < 35

          if (hit) {
            setGameOver(true)
          }
        })

        return updated
      })

      setScore((s) => s + 1)
    }, 40)

    return () => clearInterval(loop)
  }, [playerX, speed, gameOver, started])

  useEffect(() => {
    if (score % 500 === 0 && score !== 0) {
      setSpeed((s) => s + 1)
    }
  }, [score])

  const startGame = () => {
    setStarted(true)
  }

  const toggleFullscreen = () => {
    setFullscreen((f) => !f)
  }

  const restart = () => {
    setStarted(true)
    setBananas([])
    setScore(0)
    setPlayerX(180)
    setSpeed(3)
    setGameOver(false)
  }

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {!started && (
      <h1 className="text-5xl font-black text-yellow-300 drop-shadow-lg">
        🍌 BANANA DODGE 3000
      </h1>
      )

      {!started && (
      <div className="text-zinc-300 text-center max-w-md bg-zinc-900 p-4 rounded-2xl border border-zinc-700">
        <div className="text-xl font-bold mb-2 text-yellow-300">🎮 遊び方</div>
        <div>
          ・← → キーで左右に移動
          <br />
          ・落ちてくる🍌を避けよう！
          <br />
          ・時間が経つと少しずつ速くなる⚡
          <br />
          ・好きなアイコンや画像でも遊べる📸
        </div>
      </div>
      )}

      {started && (
        <div className="text-2xl md:text-3xl font-black text-yellow-300 bg-black/70 px-6 py-3 rounded-2xl border border-yellow-300 fixed top-3 z-50 backdrop-blur-sm shadow-2xl">
          🍌 SCORE : {score}
        </div>
      )}

      {!started && (
      <div className="flex flex-col items-center gap-2 max-w-md text-sm">
        <div className="font-bold text-yellow-300 text-lg">
          😀 アイコンを変更
        </div>

        <div className="font-bold text-pink-300 text-lg mt-2">
          🌈 背景を変更
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button onClick={() => setBackground('bg-gradient-to-b from-sky-400 to-blue-700')} className="px-3 py-1 bg-blue-500 rounded-xl">空</button>
          <button onClick={() => setBackground('bg-gradient-to-b from-zinc-900 to-black')} className="px-3 py-1 bg-zinc-800 rounded-xl">夜</button>
          <button onClick={() => setBackground('bg-gradient-to-b from-pink-400 to-purple-600')} className="px-3 py-1 bg-pink-500 rounded-xl">ネオン</button>
          <button onClick={() => setBackground('bg-gradient-to-b from-green-300 to-green-700')} className="px-3 py-1 bg-green-600 rounded-xl">草原</button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
        <button onClick={() => setPlayerEmoji('🗿')} className="px-3 py-1 bg-zinc-800 rounded-xl">🗿</button>
        <button onClick={() => setPlayerEmoji('😎')} className="px-3 py-1 bg-zinc-800 rounded-xl">😎</button>
        <button onClick={() => setPlayerEmoji('🐱')} className="px-3 py-1 bg-zinc-800 rounded-xl">🐱</button>
        <button onClick={() => setPlayerEmoji('👽')} className="px-3 py-1 bg-zinc-800 rounded-xl">👽</button>

        <label className="px-3 py-1 bg-yellow-300 text-black rounded-xl cursor-pointer font-bold">
          画像を入れる
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                const url = URL.createObjectURL(file)
                setCustomImage(url)
              }
            }}
          />
        </label>
        </div>
      </div>
      )}

      {!started && (
        <button
          onClick={startGame}
          className="px-8 py-4 bg-yellow-300 text-black text-2xl font-black rounded-3xl hover:scale-105 transition shadow-2xl"
        >
          ▶ ゲームスタート
        </button>
      )}

      <div
        className={`${fullscreen ? 'fixed top-0 left-1/2 -translate-x-1/2 z-40 rounded-none w-[100vw] max-w-[500px] h-[100vh] border-0' : 'relative w-[95vw] max-w-[420px] h-[70vh] min-h-[600px] rounded-3xl border-4 border-yellow-300 mt-20'} ${background} overflow-hidden shadow-2xl transition-all duration-300`}
      >
        {started && (
          <button
            onClick={toggleFullscreen}
            className="absolute top-3 right-3 z-40 px-4 py-2 bg-black/70 rounded-xl text-sm font-bold border border-white/20 backdrop-blur-sm"
          >
            {fullscreen ? '↙ 通常表示' : '⛶ 全画面'}
          </button>
        )}

        {started && bananas.map((b) => (
          <div
            key={b.id}
            className="absolute text-4xl"
            style={{ left: b.x, top: b.y }}
          >
            🍌
          </div>
        ))}

        <div
          className="absolute bottom-4 transition-all duration-75 flex items-center justify-center"
          style={{ left: playerX, width: 60, height: 60 }}
        >
          {customImage ? (
            <img
              src={customImage}
              alt="player"
              className="w-14 h-14 object-cover rounded-full border-2 border-white"
            />
          ) : (
            <div className="text-5xl">{playerEmoji}</div>
          )}
        </div>

        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4">
            <div className="text-5xl font-black text-red-400">GAME OVER</div>
            <div className="text-2xl">🍌に敗北した…</div>
            <button
              onClick={restart}
              className="px-6 py-3 bg-yellow-300 text-black font-black rounded-2xl hover:scale-105 transition"
            >
              もう一回やる
            </button>
          </div>
        )}
      </div>

      {!started && (
      <div className="text-zinc-500 text-sm">
        1000点超えたらバナナ回避の神。
      </div>
      )}

      {!started && (
      <div className="mt-4 text-center text-sm text-zinc-400 max-w-md">
        🌐 みんなに広める方法
        <br />
        Vercel にアップするとURLを作れる！
        <br />
        このコードを GitHub に貼って、Vercelで公開すれば完成🔥
      </div>
      )}

      
    </div>
  )
}

