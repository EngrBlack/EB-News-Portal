import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";

function GoogleSigninButton() {
  return (
    <motion.button
      type="button"
      onClick={() =>
        (window.location.href = window.location.href =
          `http://localhost:3000/api/v1/users/auth/google`)
      }
      whileHover={{ scale: 1.01, y: -1 }}
      whileTap={{ scale: 0.98, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="mt-6 btn-ghost flex items-center justify-center gap-4 text-md border rounded-lg py-2.5 font-medium w-full transform-gpu"
    >
      {/* <img
        src="https://authjs.dev/img/providers/google.svg"
        alt="Google logo"
        height="24"
        width="24"
      /> */}
      <FcGoogle size={22} />
      <span>Continue with Google</span>
    </motion.button>
  );
}

export default GoogleSigninButton;
