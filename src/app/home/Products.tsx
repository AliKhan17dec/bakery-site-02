"use client"

import { useState, useEffect, useRef } from "react"

interface Product {
  id: number
  title: string
  description: string
  price: number
  image: string
}

const products: Product[] = [
  {
    id: 1,
    title: "3-tier red velvet cake",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    price: 45.9,
    image: "/Vanilla-Bean-Cupcakes-sq.jpg.webp",
  },
  {
    id: 2,
    title: "Chocolate fudge cake",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    price: 49.5,
    image: "/fried-dough-shaped-tasty-donuts--379 1.png",
  },
  {
    id: 3,
    title: "Vanilla bean cupcakes",
    description:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
    price: 29.9,
    image: "/4-ingredient-healthier-chocolate-cake-no-eggs-3 1.png",
  },
  {
    id: 4,
    title: "3-tier red velvet cake",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    price: 45.9,
    image: "/Vanilla-Bean-Cupcakes-sq.jpg.webp",
  },
  {
    id: 5,
    title: "Chocolate fudge cake",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    price: 49.5,
    image: "/fried-dough-shaped-tasty-donuts--379 1.png",
  },
  {
    id: 6,
    title: "Vanilla bean cupcakes",
    description:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
    price: 29.9,
    image: "/4-ingredient-healthier-chocolate-cake-no-eggs-3 1.png",
  },
  {
    id: 7,
    title: "3-tier red velvet cake",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    price: 45.9,
    image: "/Vanilla-Bean-Cupcakes-sq.jpg.webp",
  },
  {
    id: 8,
    title: "Chocolate fudge cake",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    price: 49.5,
    image: "/fried-dough-shaped-tasty-donuts--379 1.png",
  },
  {
    id: 9,
    title: "Vanilla bean cupcakes",
    description:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
    price: 29.9,
    image: "/4-ingredient-healthier-chocolate-cake-no-eggs-3 1.png",
  },
  {
    id: 10,
    title: "3-tier red velvet cake",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    price: 45.9,
    image: "/Vanilla-Bean-Cupcakes-sq.jpg.webp",
  },
  {
    id: 11,
    title: "Chocolate fudge cake",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    price: 49.5,
    image: "/fried-dough-shaped-tasty-donuts--379 1.png",
  },
  {
    id: 12,
    title: "Vanilla bean cupcakes",
    description:
      "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
    price: 29.9,
    image: "/4-ingredient-healthier-chocolate-cake-no-eggs-3 1.png",
  },
]

// Dynamic grouping based on screen size
const groupProducts = (arr: Product[], groupSize: number) =>
  Array.from({ length: Math.ceil(arr.length / groupSize) }, (_, i) =>
    arr.slice(i * groupSize, i * groupSize + groupSize)
  )

export default function BestSellers() {
  const [currentSlide, setCurrentSlide] = useState(1)
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [transitioning, setTransitioning] = useState(true)
  const [cardsPerSlide, setCardsPerSlide] = useState(3)
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle responsive cards per slide
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerSlide(3) // lg and larger screens
      } else if (window.innerWidth >= 768) {
        setCardsPerSlide(2) // md screens
      } else {
        setCardsPerSlide(1) // phone screens
      }
    }

    handleResize() // Set initial value
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const slides = groupProducts(products, cardsPerSlide)
  const totalSlides = slides.length

  // Duplicate first and last slides for infinite effect
  const loopSlides = [
    slides[totalSlides - 1], // last one at start
    ...slides,
    slides[0], // first one at end
  ]

  const toggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(id)) newFavorites.delete(id)
    else newFavorites.add(id)
    setFavorites(newFavorites)
  }

  // Auto slide forward infinitely
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => prev + 1)
      setTransitioning(true)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Handle loop reset (jump instantly without animation)
  useEffect(() => {
    if (!containerRef.current) return

    const handleTransitionEnd = () => {
      if (currentSlide === loopSlides.length - 1) {
        setTransitioning(false)
        setCurrentSlide(1)
      } else if (currentSlide === 0) {
        setTransitioning(false)
        setCurrentSlide(loopSlides.length - 2)
      }
    }

    const node = containerRef.current
    node.addEventListener("transitionend", handleTransitionEnd)
    return () => node.removeEventListener("transitionend", handleTransitionEnd)
  }, [currentSlide, loopSlides.length])

  useEffect(() => {
    if (!transitioning) {
      const timer = setTimeout(() => setTransitioning(true), 50)
      return () => clearTimeout(timer)
    }
  }, [transitioning])

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex-1 border-t border-dashed border-gray-300"></div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#6e2c91] px-6 sm:px-8 whitespace-nowrap text-center font-sans">
            OUR BEST ITEMS
          </h2>
          <div className="flex-1 border-t border-dashed border-gray-300"></div>
        </div>

        {/* See All Link */}
        <div className="flex justify-end mb-8">
          <a
            href="#"
            className="text-red-500 font-semibold hover:text-red-600 transition"
          >
            See All
          </a>
        </div>

        {/* Products Carousel */}
        <div className="relative overflow-hidden">
          <div
            ref={containerRef}
            className={`flex ${transitioning ? "transition-transform duration-500 ease-in-out" : ""}`}
            style={{
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {loopSlides.map((group, i) => (
              <div
                key={i}
                className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {group.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-transform hover:-translate-y-1"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-[4/3] bg-gray-100">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.title}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                      />

                      {/* Favorite Button */}
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition"
                        aria-label="Add to favorites"
                      >
                        <svg
                          className={`w-6 h-6 transition-colors ${
                            favorites.has(product.id)
                              ? "fill-red-500 text-red-500"
                              : "fill-none text-gray-400 stroke-current stroke-2"
                          }`}
                          viewBox="0 0 24 24"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </button>
                    </div>

                    {/* Product Info */}
                    <div className="p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          {product.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-2">
                          {product.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xl font-bold text-gray-900">
                          €{product.price.toFixed(2)}
                        </span>
                        <button className="bg-[#6e2c91] hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-md transition">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index + 1)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index + 1 ? "bg-purple-600" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}