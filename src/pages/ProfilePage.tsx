import { useEffect, useMemo, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Heading,
  Input,
  Select,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { FiLock, FiMail, FiSave, FiUpload, FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import useAvatarUrl from "../hooks/useAvatarUrl";
import { useAuth } from "../services/AuthContext";
import {
  updateAvatar,
  updateEmail,
  updateMe,
  updatePassword,
} from "../services/userService";

interface ProfileFormState {
  firstname: string;
  lastname: string;
  biography: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
}

interface PasswordFormState {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface EmailFormState {
  newEmail: string;
  verifyEmail: string;
  password: string;
}

const days = Array.from({ length: 31 }, (_, i) =>
  String(i + 1).padStart(2, "0"),
);
const months = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, "0"),
);
const currentYear = new Date().getFullYear();
const years = Array.from({ length: currentYear - 1919 }, (_, i) =>
  String(currentYear - i),
);

const parseDateOfBirth = (dateOfBirth?: string) => {
  if (!dateOfBirth) {
    return { dobDay: "", dobMonth: "", dobYear: "" };
  }

  const [year, month, day] = dateOfBirth.split("T")[0].split("-");

  return {
    dobDay: day ?? "",
    dobMonth: month ?? "",
    dobYear: year ?? "",
  };
};

const ProfilePage = () => {
  const { user, isLoading, refreshUser } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const avatarUrl = useAvatarUrl(user?.avatar_updated_at);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [profileForm, setProfileForm] = useState<ProfileFormState>({
    firstname: "",
    lastname: "",
    biography: "",
    dobDay: "",
    dobMonth: "",
    dobYear: "",
  });
  const [passwordForm, setPasswordForm] = useState<PasswordFormState>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [emailForm, setEmailForm] = useState<EmailFormState>({
    newEmail: "",
    verifyEmail: "",
    password: "",
  });
  const [profileError, setProfileError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingAvatar, setIsSavingAvatar] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [isSavingEmail, setIsSavingEmail] = useState(false);

  const fullName = useMemo(
    () => `${profileForm.firstname} ${profileForm.lastname}`.trim(),
    [profileForm.firstname, profileForm.lastname],
  );

  useEffect(() => {
    if (!isLoading && !user) navigate("/login");
  }, [isLoading, navigate, user]);

  useEffect(() => {
    if (!user) return;
    const { dobDay, dobMonth, dobYear } = parseDateOfBirth(user.date_of_birth);

    setProfileForm((prev) => ({
      ...prev,
      firstname: user.firstname,
      lastname: user.lastname,
      biography: user.biography ?? "",
      dobDay,
      dobMonth,
      dobYear,
    }));
  }, [user]);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  const handleProfileChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmailForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProfileError("");
    setAvatarPreview(URL.createObjectURL(file));
    setIsSavingAvatar(true);

    try {
      await updateAvatar(file);
      await refreshUser();
      showSavedToast("Avatar uploaded");
      setAvatarPreview("");
    } catch (err) {
      const axiosErr = err as AxiosError<{ detail: string }>;
      setProfileError(
        axiosErr.response?.data?.detail ??
          "Avatar upload failed. Please try another image.",
      );
    } finally {
      setIsSavingAvatar(false);
      e.target.value = "";
    }
  };

  const showSavedToast = (title: string) => {
    toast({
      title,
      status: "success",
      duration: 2500,
      isClosable: true,
      position: "top",
    });
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError("");

    if (!profileForm.firstname || !profileForm.lastname) {
      setProfileError("First name and last name are required.");
      return;
    }

    if (!profileForm.dobDay || !profileForm.dobMonth || !profileForm.dobYear) {
      setProfileError("Date of birth is required.");
      return;
    }

    setIsSavingProfile(true);
    try {
      await updateMe({
        firstname: profileForm.firstname,
        lastname: profileForm.lastname,
        date_of_birth: `${profileForm.dobYear}-${profileForm.dobMonth}-${profileForm.dobDay}`,
        biography: profileForm.biography,
      });
      await refreshUser();
      showSavedToast("Profile details saved");
    } catch (err) {
      const axiosErr = err as AxiosError<{ detail: string }>;
      setProfileError(
        axiosErr.response?.data?.detail ?? "Profile update failed. Please try again.",
      );
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New password and confirmation password must match.");
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    setIsSavingPassword(true);
    try {
      await updatePassword({
        current_password: passwordForm.currentPassword,
        new_password: passwordForm.newPassword,
      });
      showSavedToast("Password change saved");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      const axiosErr = err as AxiosError<{ detail: string }>;
      setPasswordError(
        axiosErr.response?.data?.detail ??
          "Password update failed. Please try again.",
      );
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError("");

    if (!user) return;

    if (emailForm.newEmail !== emailForm.verifyEmail) {
      setEmailError("New email address and verification email must match.");
      return;
    }

    setIsSavingEmail(true);
    try {
      await updateEmail({
        current_email: user.email,
        new_email: emailForm.newEmail,
        password: emailForm.password,
      });
      await refreshUser();
      showSavedToast("Email change saved");
      setEmailForm({
        newEmail: "",
        verifyEmail: "",
        password: "",
      });
    } catch (err) {
      const axiosErr = err as AxiosError<{ detail: string }>;
      setEmailError(
        axiosErr.response?.data?.detail ?? "Email update failed. Please try again.",
      );
    } finally {
      setIsSavingEmail(false);
    }
  };

  if (isLoading || !user) return null;

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="flex-start"
      minHeight="calc(100vh - 80px)"
      px={4}
      pt={{ base: 2, md: 4 }}
      pb={8}
    >
      <Box w="full" maxW="560px">
        <Heading mb={8} textAlign="center" size="lg">
          Profile
        </Heading>

        <Tabs variant="enclosed" colorScheme="blue" isFitted>
          <TabList mb={6}>
            <Tab>
              <HStack spacing={2}>
                <FiUser />
                <Text>Info</Text>
              </HStack>
            </Tab>
            <Tab>
              <HStack spacing={2}>
                <FiLock />
                <Text>Password</Text>
              </HStack>
            </Tab>
            <Tab>
              <HStack spacing={2}>
                <FiMail />
                <Text>Email</Text>
              </HStack>
            </Tab>
          </TabList>

          <TabPanels minH={{ base: "500px", md: "460px" }}>
            <TabPanel px={0}>
              <form onSubmit={handleProfileSubmit}>
                <VStack spacing={5}>
                  <HStack w="full" spacing={5} align="center">
                    <Avatar
                      size="2xl"
                      name={fullName || user.email}
                      src={avatarPreview || avatarUrl}
                      bgColor="orange.400"
                    />
                    <Box>
                      <Input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        display="none"
                        onChange={handleAvatarChange}
                      />
                      <Button
                        type="button"
                        leftIcon={<FiUpload />}
                        onClick={() => fileInputRef.current?.click()}
                        isLoading={isSavingAvatar}
                      >
                        Upload Photo
                      </Button>
                    </Box>
                  </HStack>

                  <HStack w="full" spacing={4} align="flex-start">
                    <FormControl isRequired>
                      <FormLabel>First Name</FormLabel>
                      <Input
                        name="firstname"
                        value={profileForm.firstname}
                        onChange={handleProfileChange}
                        placeholder="First name"
                      />
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel>Last Name</FormLabel>
                      <Input
                        name="lastname"
                        value={profileForm.lastname}
                        onChange={handleProfileChange}
                        placeholder="Last name"
                      />
                    </FormControl>
                  </HStack>

                  <FormControl>
                    <FormLabel>Date of Birth (DD-MM-YYYY)</FormLabel>
                    <HStack spacing={3}>
                      <Select
                        name="dobDay"
                        value={profileForm.dobDay}
                        onChange={handleProfileChange}
                        placeholder="DD"
                      >
                        {days.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </Select>
                      <Select
                        name="dobMonth"
                        value={profileForm.dobMonth}
                        onChange={handleProfileChange}
                        placeholder="MM"
                      >
                        {months.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </Select>
                      <Select
                        name="dobYear"
                        value={profileForm.dobYear}
                        onChange={handleProfileChange}
                        placeholder="YYYY"
                      >
                        {years.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </Select>
                    </HStack>
                  </FormControl>

                  <FormControl>
                    <FormLabel>Biography</FormLabel>
                    <Textarea
                      name="biography"
                      value={profileForm.biography}
                      onChange={handleProfileChange}
                      placeholder="Tell us a little about yourself"
                      minH="120px"
                      resize="vertical"
                    />
                  </FormControl>

                  {profileError && (
                    <Text color="red.400" fontSize="sm" alignSelf="flex-start">
                      {profileError}
                    </Text>
                  )}

                  <Button
                    type="submit"
                    colorScheme="blue"
                    leftIcon={<FiSave />}
                    w="full"
                    mt={2}
                    size="lg"
                    isLoading={isSavingProfile}
                  >
                    Save Profile
                  </Button>
                </VStack>
              </form>
            </TabPanel>

            <TabPanel px={0}>
              <form onSubmit={handlePasswordSubmit}>
                <VStack spacing={5}>
                  <FormControl isRequired>
                    <FormLabel>Current Password</FormLabel>
                    <Input
                      name="currentPassword"
                      type="password"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Current password"
                      autoComplete="current-password"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>New Password</FormLabel>
                    <Input
                      name="newPassword"
                      type="password"
                      value={passwordForm.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="New password"
                      autoComplete="new-password"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Confirm Password</FormLabel>
                    <Input
                      name="confirmPassword"
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Confirm password"
                      autoComplete="new-password"
                    />
                  </FormControl>

                  {passwordError && (
                    <Text color="red.400" fontSize="sm" alignSelf="flex-start">
                      {passwordError}
                    </Text>
                  )}

                  <Button
                    type="submit"
                    colorScheme="blue"
                    leftIcon={<FiSave />}
                    w="full"
                    mt={2}
                    size="lg"
                    isLoading={isSavingPassword}
                  >
                    Save Password
                  </Button>
                </VStack>
              </form>
            </TabPanel>

            <TabPanel px={0}>
              <form onSubmit={handleEmailSubmit}>
                <VStack spacing={5}>
                  <FormControl>
                    <FormLabel>Current Email</FormLabel>
                    <Input
                      type="email"
                      value={user.email}
                      isDisabled
                      placeholder="Current email address"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>New Email Address</FormLabel>
                    <Input
                      name="newEmail"
                      type="email"
                      value={emailForm.newEmail}
                      onChange={handleEmailChange}
                      placeholder="New email address"
                      autoComplete="email"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Verify Email Address</FormLabel>
                    <Input
                      name="verifyEmail"
                      type="email"
                      value={emailForm.verifyEmail}
                      onChange={handleEmailChange}
                      placeholder="Verify email address"
                      autoComplete="email"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Password</FormLabel>
                    <Input
                      name="password"
                      type="password"
                      value={emailForm.password}
                      onChange={handleEmailChange}
                      placeholder="Password"
                      autoComplete="current-password"
                    />
                  </FormControl>

                  {emailError && (
                    <Text color="red.400" fontSize="sm" alignSelf="flex-start">
                      {emailError}
                    </Text>
                  )}

                  <Button
                    type="submit"
                    colorScheme="blue"
                    leftIcon={<FiSave />}
                    w="full"
                    mt={2}
                    size="lg"
                    isLoading={isSavingEmail}
                  >
                    Save Email
                  </Button>
                </VStack>
              </form>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Box>
  );
};

export default ProfilePage;
