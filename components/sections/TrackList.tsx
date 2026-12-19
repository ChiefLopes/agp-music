"use client";

import { motion } from "framer-motion";
import { songs } from "@/lib/data";
import { staggerContainer, viewportOnce } from "@/lib/motion";
import SongCard from "./SongCard";

/** Renders the full track listing as playful stacked cartoon track rows. */
export default function TrackList() {
  return (
    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={staggerContainer}
      className="space-y-3"
    >
      {songs.map((song, i) => (
        <SongCard key={song.id} song={song} index={i} />
      ))}
    </motion.ul>
  );
}
