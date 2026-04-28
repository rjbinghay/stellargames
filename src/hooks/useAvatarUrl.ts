import { useEffect, useState } from "react";
import { getAvatar } from "../services/userService";

const useAvatarUrl = (avatarUpdatedAt?: string | null) => {
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    let objectUrl = "";

    if (!avatarUpdatedAt) {
      setAvatarUrl("");
      return;
    }

    getAvatar()
      .then((res) => {
        objectUrl = URL.createObjectURL(res.data);
        setAvatarUrl(objectUrl);
      })
      .catch(() => setAvatarUrl(""));

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [avatarUpdatedAt]);

  return avatarUrl;
};

export default useAvatarUrl;
