import Link from 'next/link';

interface HealthTopicCardProps {
  title: string;
  description: string;
  icon: string;  // Using string for emoji
  link: string;  // Changed from 'href' to 'link' to match page.tsx
  color: string;
}

export default function HealthTopicCard({ title, description, icon, link, color }: HealthTopicCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 transform transition hover:scale-105 cursor-pointer ${color}`}>
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <Link href={link} className="text-purple-600 font-semibold hover:text-purple-800">
        Learn More →
      </Link>
    </div>
  );
}