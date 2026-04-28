import { FormEvent, useState } from "react";
import {
  Box,
  Button,
  FormControl,
  Heading,
  Input,
  Link,
  Stack,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const inputBg = useColorModeValue("gray.100", "gray.700");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMessage(
      "If an account exists for that email, password reset instructions will be sent.",
    );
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
          Forgot Password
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

            {message && (
              <Text color="green.300" fontSize="sm">
                {message}
              </Text>
            )}

            <Button type="submit" colorScheme="blue" width="full" size="lg">
              Send Reset Link
            </Button>

            <Text fontSize="sm" color="gray.300" textAlign="center">
              Remember your password?{" "}
              <Link as={RouterLink} to="/login" color="blue.300" fontWeight="semibold">
                Sign in
              </Link>
            </Text>
          </Stack>
        </form>
      </Box>
    </Box>
  );
};

export default ForgotPasswordPage;
