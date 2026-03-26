import { Link, createFileRoute } from '@tanstack/react-router'
import games from '@/data/games'
import { useState } from 'react'

export const Route = createFileRoute('/games/$gameId')({
  component: GamePage,
  loader: ({ params }) => {
    const game = games.find((g) => g.id === params.gameId)
    if (!game) throw new Error('Game not found')
    return game
  },
})

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-gray-300 text-sm ml-1">{rating.toFixed(1)}</span>
    </div>
  )
}

function GamePage() {
  const game = Route.useLoaderData()
  const [isFullscreen, setIsFullscreen] = useState(false)
  const relatedGames = games
    .filter((g) => g.category === game.category && g.id !== game.id)
    .slice(0, 6)

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V9.236a1 1 0 00-1.447-.894l-4 2a1 1 0 00-.553.894V17zM15.211 6.276a1 1 0 000-1.788l-4.764-2.382a1 1 0 00-.894 0L4.789 4.488a1 1 0 000 1.788l4.764 2.382a1 1 0 00.894 0l4.764-2.382zM4.447 8.342A1 1 0 003 9.236V15a1 1 0 00.553.894l4 2A1 1 0 009 17v-5.764a1 1 0 00-.553-.894l-4-2z" />
              </svg>
            </div>
            <span className="font-bold text-lg hidden sm:block">CrazyPlay</span>
          </Link>
          <svg
            className="w-4 h-4 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
          <span className="text-gray-400 text-sm truncate">{game.title}</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col xl:flex-row gap-6">
          {/* Game Area */}
          <div className="flex-1 min-w-0">
            {/* Game Frame */}
            <div
              className={`relative bg-black rounded-xl overflow-hidden border border-gray-700 ${isFullscreen ? 'fixed inset-0 z-50 rounded-none border-none' : ''}`}
            >
              <div
                className={`relative ${isFullscreen ? 'h-screen' : 'aspect-video'}`}
              >
                <iframe
                  src={game.embedUrl}
                  title={game.title}
                  className="w-full h-full"
                  allowFullScreen
                  allow="autoplay; fullscreen; gamepad"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                />
                {isFullscreen && (
                  <button
                    onClick={() => setIsFullscreen(false)}
                    className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white p-2 rounded-lg z-10 transition-colors"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                )}
              </div>

              {/* Game Controls Bar */}
              <div className="bg-gray-950 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded">
                    {game.category}
                  </span>
                  {game.featured && (
                    <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
                      FEATURED
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setIsFullscreen(true)}
                  className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                    />
                  </svg>
                  Fullscreen
                </button>
              </div>
            </div>

            {/* Game Info */}
            <div className="mt-4 bg-gray-800 rounded-xl p-5 border border-gray-700">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-1">
                    {game.title}
                  </h1>
                  <StarRating rating={game.rating} />
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-bold text-purple-400">
                    {game.plays.toLocaleString()}
                  </div>
                  <div className="text-gray-500 text-xs">total plays</div>
                </div>
              </div>
              <p className="mt-3 text-gray-300 leading-relaxed">
                {game.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-700 text-gray-300 text-xs px-2.5 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Related Games */}
          {relatedGames.length > 0 && (
            <aside className="xl:w-64 shrink-0">
              <h2 className="text-lg font-bold text-white mb-3">
                More {game.category} Games
              </h2>
              <div className="grid grid-cols-2 xl:grid-cols-1 gap-3">
                {relatedGames.map((related) => (
                  <Link
                    key={related.id}
                    to="/games/$gameId"
                    params={{ gameId: related.id }}
                    className="group flex xl:flex-row gap-3 bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all duration-200 xl:items-center flex-col"
                  >
                    <img
                      src={related.thumbnail}
                      alt={related.title}
                      className="w-full xl:w-20 xl:h-14 h-24 object-cover shrink-0 group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="px-3 pb-3 xl:py-2 xl:px-0 xl:pr-3">
                      <p className="text-white text-sm font-medium leading-tight">
                        {related.title}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <svg
                          className="w-3 h-3 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-gray-400 text-xs">
                          {related.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to="/"
                className="mt-4 block text-center text-purple-400 hover:text-purple-300 text-sm transition-colors"
              >
                ← All Games
              </Link>
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}
