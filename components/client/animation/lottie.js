"use client";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const LottieAnimation = ({ path }) => {
  return <DotLottieReact src={path} loop autoplay />;
};

export default LottieAnimation;
