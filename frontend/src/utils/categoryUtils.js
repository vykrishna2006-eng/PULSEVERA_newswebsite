export function getCategoryColor(category) {
  const map = {
    sports: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400' },
    politics: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400' },
    business: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400' },
    technology: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400' },
    entertainment: { bg: 'bg-pink-100 dark:bg-pink-900/30', text: 'text-pink-700 dark:text-pink-400' },
    world: { bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-400' },
    health: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400' },
    science: { bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-400' },
    automobile: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400' },
    education: { bg: 'bg-cyan-100 dark:bg-cyan-900/30', text: 'text-cyan-700 dark:text-cyan-400' },
    general: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400' },
  };
  return map[category?.toLowerCase()] || map.general;
}

export const CATEGORIES = [
  { key: 'sports', label: 'Sports', emoji: '🏏' },
  { key: 'politics', label: 'Politics', emoji: '🏛' },
  { key: 'business', label: 'Business', emoji: '💼' },
  { key: 'technology', label: 'Technology', emoji: '💻' },
  { key: 'entertainment', label: 'Entertainment', emoji: '🎬' },
  { key: 'world', label: 'World', emoji: '🌍' },
  { key: 'health', label: 'Health', emoji: '🏥' },
  { key: 'science', label: 'Science', emoji: '🔬' },
  { key: 'automobile', label: 'Automobile', emoji: '🚗' },
  { key: 'education', label: 'Education', emoji: '🎓' },
];
