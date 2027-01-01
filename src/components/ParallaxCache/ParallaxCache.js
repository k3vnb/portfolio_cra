import React, { useLayoutEffect } from "react";
import { node } from "prop-types";
import { useController } from "react-scroll-parallax";
import { onWindowLoad } from "../../lib/pageLoad";

const ParallaxCache = ({ children }) => {
  const { parallaxController } = useController();

  useLayoutEffect(() => {
    // Recalculate parallax offsets once images have loaded and layout settles
    return onWindowLoad(() => parallaxController.update());
  }, [parallaxController]);

  return <>{children}</>;
};

ParallaxCache.propTypes = {
  children: node.isRequired,
}

export default ParallaxCache;
