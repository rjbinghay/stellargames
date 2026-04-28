import { FormEvent, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  Heading,
  HStack,
  Input,
  Link,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { useAuth } from "../services/AuthContext";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const inputBg = useColorModeValue("gray.100", "gray.700");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(email, password);
      rotateStoredBackgroundImage("app");
      navigate("/");
    } catch {
      setError("Invalid credentials. Please try again.");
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
      <Box w="full" maxW="400px">
        <Heading mb={8} textAlign="center" size="lg">
          Sign In
        </Heading>
        <form onSubmit={handleSubmit}>
          <Stack spacing={4}>
            <FormControl isRequired>
              <Input
                placeholder="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                bg={inputBg}
                border="none"
                _placeholder={{ color: "gray.500" }}
                autoComplete="username"
              />
            </FormControl>
            <FormControl isRequired>
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                bg={inputBg}
                border="none"
                _placeholder={{ color: "gray.500" }}
                autoComplete="current-password"
              />
            </FormControl>
            {error && (
              <Text color="red.400" fontSize="sm">
                {error}
              </Text>
            )}
            <HStack justify="space-between" align="center">
              <Checkbox
                isChecked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              >
                Remember me
              </Checkbox>
              <Link as={RouterLink} to="/forgot-password" color="blue.300" fontSize="sm">
                Forgot password?
              </Link>
            </HStack>
            <Button
              type="submit"
              colorScheme="blue"
              isLoading={isLoading}
              width="full"
              size="lg"
            >
              Sign In
            </Button>
            <Text fontSize="sm" color="gray.300" textAlign="center">
              Don't have an account?{" "}
              <Link as={RouterLink} to="/register" color="blue.300" fontWeight="semibold">
                Sign up
              </Link>
            </Text>
          </Stack>
        </form>
      </Box>
    </Box>
  );
};

export default LoginPage;
