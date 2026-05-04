import Link from 'next/link';
import HeroButton from './Components/HeroButton';
import HealthTopicCard from './Components/HealthTopicCard';
import OutbreakAlert from './Components/OutbreakAlert';
import VaccineTracker from './Components/VaccineTracker';

export default function Home() {
  const healthTopics = [
    {
      title: "Mental Health",
      description: "WHO guidelines for mental wellbeing and stress management",
      icon: "🧠",
      link: "/mental-health",
      color: "hover:shadow-blue-200"
    },
    {
      title: "Vaccination Schedule",
      description: "Track recommended vaccines and stay protected",
      icon: "💉",
      link: "/vaccines",
      color: "hover:shadow-green-200"
    },
    {
      title: "Disease Outbreaks",
      description: "Real-time alerts from WHO disease monitoring",
      icon: "🚨",
      link: "/outbreaks",
      color: "hover:shadow-red-200"
    },
    {
      title: "Healthy Living",
      description: "WHO tips for nutrition, exercise, and prevention",
      icon: "🥗",
      link: "/healthy-living",
      color: "hover:shadow-yellow-200"
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50">
      {/* Header/Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🌍</span>
              <h1 className="text-2xl font-bold text-gray-800">WHO Health Priority Dashboard</h1>
            </div>
            <div className="space-x-4">
              <Link href="/about" className="text-gray-600 hover:text-purple-600">About</Link>
              <Link href="/login" className="text-gray-600 hover:text-purple-600">Login</Link>
              <Link href="/register" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                Sign Up
              </Link>
              <HeroButton />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🎉 Your Global Health Companion
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Successfully running on {new Date().toLocaleDateString()}
          </p>
          <p className="text-lg text-purple-600 mt-2">
            Stay informed with WHO guidelines, track vaccinations, and monitor disease outbreaks
          </p>
        </div>

        {/* Health Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {healthTopics.map((topic, index) => (
            <HealthTopicCard key={index} {...topic} />
          ))}
        </div>

        {/* Two Column Layout for Alerts and Tracker */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OutbreakAlert />
          <VaccineTracker />
        </div>

        {/* WHO Statistics Banner */}
        <div className="mt-12 bg-purple-600 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">WHO Global Health Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold">150+</div>
              <div className="text-purple-100">Countries Monitoring</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">40+</div>
              <div className="text-purple-100">Health Programs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">24/7</div>
              <div className="text-purple-100">Emergency Response</div>
            </div>
          </div>
        </div>

        {/* Emergency Helpline */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-800 font-semibold">
            🆘 Global Emergency Helpline: +1 (WHO) 123-4567 | Mental Health Crisis: 988
          </p>
        </div>

        {/* Original About Link (kept for compatibility) */}
        <div className="mt-8 text-center">
          <a 
            href="/about" 
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Learn More About Us
          </a>
        </div>
      </main>
    </div>
  );
}