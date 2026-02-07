import assets from "../assets/assets";

const ScrollToTopIcon = () => {
  return (
    <img
      src={assets.uparrow}
      alt="Scroll to top"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
      className="fixed bottom-6 right-6 z-50
                 w-10 cursor-pointer
                 hover:scale-110 transition"
    />
  );
};

export default ScrollToTopIcon;
