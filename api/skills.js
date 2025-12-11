import skills from '../lib/skills.json';

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  
  const skillsList = Object.entries(skills).map(([id, skill]) => ({
    id,
    name: skill.name,
    description: skill.description,
    category: skill.category,
    icon: skill.icon,
    inputPlaceholder: skill.inputPlaceholder,
    inputLabel: skill.inputLabel,
  }));
  
  res.status(200).json(skillsList);
}
