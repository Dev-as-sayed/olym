import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, logout } from "@/store/slices/authSlice";

export const useAuthSync = () => {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      dispatch(
        setUser({
          id: session.user.id,
          name: session.user.name,
          role: session.user.role,
        })
      );
    }

    if (status === "unauthenticated") {
      dispatch(logout());
    }
  }, [session, status, dispatch]);
};
