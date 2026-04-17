import fs from 'fs';

let content = fs.readFileSync('src/App.jsx', 'utf8');

// Replace imports
content = content.replace(
  "import { GlowCard } from '@/components/ui/spotlight-card';\nimport { SparklesCore } from '@/components/ui/sparkles';",
  "import { SparklesCore } from '@/components/ui/sparkles';\nimport { FeaturesBento } from '@/components/blocks/features-8';"
);

// Delete const Features
content = content.replace(/const Features = \(\) => \{[\s\S]*?\n\};\n\n/, '');

// Delete const HowWeWork
content = content.replace(/const HowWeWork = \(\) => \{[\s\S]*?\n\};\n\n/, '');

// Delete const Numbers
content = content.replace(/const Numbers = \(\) => \{[\s\S]*?\n\};\n\n/, '');

// Delete const Security
content = content.replace(/const Security = \(\) => \{[\s\S]*?\n\};\n\n/, '');

// Update App() render
content = content.replace(
  "<Features />\n      <Sectors />\n      <HowWeWork />\n      <Numbers />\n      <Philosophy />\n      <Security />",
  "<FeaturesBento />\n      <Sectors />\n      <Philosophy />"
);

fs.writeFileSync('src/App.jsx', content);
