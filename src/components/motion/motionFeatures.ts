"use client";

// Split out so MotionProvider can load framer's animation features as a
// separate chunk. See the comment there.
import { domAnimation } from "framer-motion";

export default domAnimation;
