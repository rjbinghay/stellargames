import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormLabel,
  HStack,
  Heading,
  Input,
  Link,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { useAuth } from "../services/AuthContext";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";

interface FormState {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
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

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    dobDay: "",
    dobMonth: "",
    dobYear: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!acceptedTerms) {
      setError("You must agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setIsLoading(true);
    try {
      await register({
        firstname: form.firstname,
        lastname: form.lastname,
        email: form.email,
        password: form.password,
        date_of_birth: `${form.dobYear}-${form.dobMonth}-${form.dobDay}`,
      });
      rotateStoredBackgroundImage("app");
      navigate("/");
    } catch (err) {
      const axiosErr = err as AxiosError<{ detail: string }>;
      setError(
        axiosErr.response?.data?.detail ?? "Registration failed. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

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
      <Box w="full" maxW="480px">
        <Heading mb={8} textAlign="center" size="lg">
          Create Account
        </Heading>
        <form onSubmit={handleSubmit}>
          <VStack spacing={5}>
            <HStack w="full" spacing={4} align="flex-start">
              <FormControl isRequired>
                <FormLabel>First Name</FormLabel>
                <Input
                  name="firstname"
                  value={form.firstname}
                  onChange={handleChange}
                  placeholder="First name"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Last Name</FormLabel>
                <Input
                  name="lastname"
                  value={form.lastname}
                  onChange={handleChange}
                  placeholder="Last name"
                />
              </FormControl>
            </HStack>

            <FormControl isRequired>
              <FormLabel>Email</FormLabel>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Password</FormLabel>
              <Input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Date of Birth</FormLabel>
              <HStack spacing={3}>
                <Select
                  name="dobDay"
                  value={form.dobDay}
                  onChange={handleChange}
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
                  value={form.dobMonth}
                  onChange={handleChange}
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
                  value={form.dobYear}
                  onChange={handleChange}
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

            <Checkbox
              isChecked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              alignItems="flex-start"
            >
              <Text fontSize="sm">
                I agree to the{" "}
                <Link as={RouterLink} to="/terms" color="blue.300">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link as={RouterLink} to="/privacy" color="blue.300">
                  Privacy Policy
                </Link>
                .
              </Text>
            </Checkbox>

            {error && (
              <Text color="red.400" fontSize="sm" alignSelf="flex-start">
                {error}
              </Text>
            )}

            <Button
              type="submit"
              colorScheme="blue"
              w="full"
              mt={2}
              size="lg"
              isLoading={isLoading}
              isDisabled={!acceptedTerms}
            >
              Sign Up
            </Button>

            <Text fontSize="sm" color="gray.300">
              Already have an account?{" "}
              <Link as={RouterLink} to="/login" color="blue.300" fontWeight="semibold">
                Sign in
              </Link>
            </Text>
          </VStack>
        </form>
      </Box>
    </Box>
  );
};

export default RegisterPage;
