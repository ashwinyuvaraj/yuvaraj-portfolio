import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import GalleryTile from '../components/ui/GalleryTile';
import { galleryCategories } from '../data/portfolio';

const items = [
  { id: 'g1', title: 'Hydrabug — Field Test', category: 'Robotics', tags: ['Robotics', 'IoT'] },
  { id: 'g2', title: 'Waste Classification Model', category: 'Computer Vision', tags: ['Computer Vision', 'AI'] },
  { id: 'g3', title: 'Sensor Node Assembly', category: 'Embedded Systems', tags: ['Embedded Systems', 'IoT'] },
  { id: 'g4', title: 'Crop Monitoring Dashboard', category: 'Smart Agriculture', tags: ['Smart Agriculture', 'IoT'] },
  { id: 'g5', title: 'LoRa Alert Node', category: 'Embedded Systems', tags: ['Embedded Systems', 'IoT'] },
  { id: 'g6', title: 'CNN Training Run', category: 'AI', tags: ['AI', 'Computer Vision'] },
  { id: 'g7', title: 'Leak Detection Rig', category: 'IoT', tags: ['IoT', 'Embedded Systems'] },
  { id: 'g8', title: 'Hackathon Floor', category: 'AI', tags: ['AI'] },
  { id: 'g9', title: 'Boat Navigation Test', category: 'Robotics', tags: ['Robotics', 'Computer Vision'] },
];

export default function Gallery() {
  const [active, setActive] = useState('All');

  const filtered = items.filter((item) => active === 'All' || item.tags.includes(active));

  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading
        eyebrow="In the field"
        title="Gallery"
        description="A visual log from builds, tests, and presentations across AI and IoT projects."
      />

      <div className="flex flex-wrap gap-2 mt-10">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-full text-xs font-mono transition-colors ${
              active === cat
                ? 'bg-indigo dark:bg-lavender text-paper dark:text-indigo'
                : 'border border-violet/25 dark:border-lavender/20 text-violet dark:text-slate hover:border-violet/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="rounded-2xl overflow-hidden border border-violet/15 dark:border-lavender/10 group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-110">
                  <GalleryTile seed={item.id} category={item.category} />
                </div>
              </div>
              <figcaption className="px-4 py-3 bg-paper dark:bg-ink">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-violet/60 dark:text-slate/60 mt-0.5">{item.category}</p>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
