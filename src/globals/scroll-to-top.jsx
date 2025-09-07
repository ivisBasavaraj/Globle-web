import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyDefaultSkinStyle } from "./constants";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    try {
      document.documentElement.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
      });

      applyDefaultSkinStyle();
    } catch (error) {
      console.warn('Error in ScrollToTop:', error);
    }
  }, [pathname]);
  
  return null;
};

export default ScrollToTop;