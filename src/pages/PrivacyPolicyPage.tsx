import { Box, Heading, Link, Stack, Text, UnorderedList, ListItem } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const PrivacyPolicyPage = () => (
  <Box px={4} pt={{ base: 2, md: 4 }} pb={10}>
    <Box maxW="860px" mx="auto">
      <Stack spacing={6}>
        <Box>
          <Heading size="lg" mb={2}>
            Privacy Policy
          </Heading>
          <Text color="gray.400">Last updated: April 26, 2026</Text>
        </Box>

        <Text>
          This Privacy Policy explains how Stellar Games collects, uses, stores,
          and protects information when you create an account or use the
          service.
        </Text>

        <Box>
          <Heading size="md" mb={3}>
            Information We Collect
          </Heading>
          <UnorderedList spacing={2}>
            <ListItem>Account information, including name, email address, password hash, and date of birth.</ListItem>
            <ListItem>Profile information, including biography and avatar image when provided.</ListItem>
            <ListItem>Authentication data, such as session and refresh tokens stored in secure cookies.</ListItem>
            <ListItem>Usage and technical data needed to operate, secure, and improve the service.</ListItem>
          </UnorderedList>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            How We Use Information
          </Heading>
          <UnorderedList spacing={2}>
            <ListItem>To create accounts, authenticate users, and provide profile features.</ListItem>
            <ListItem>To personalize and maintain the user experience.</ListItem>
            <ListItem>To protect the service from fraud, abuse, and unauthorized access.</ListItem>
            <ListItem>To debug, improve, and operate Stellar Games.</ListItem>
          </UnorderedList>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Passwords and Security
          </Heading>
          <Text>
            Passwords are stored as cryptographic hashes, not plain text. You
            should use a strong password and keep your login credentials private.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Sharing
          </Heading>
          <Text>
            We do not sell personal information. We may share limited
            information with service providers when necessary to operate,
            secure, or host the service, or when required by law.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Data Retention
          </Heading>
          <Text>
            We retain account information for as long as your account is active
            or as needed to provide the service, comply with legal obligations,
            resolve disputes, and enforce agreements.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Your Choices
          </Heading>
          <Text>
            You may update profile information, change your email address, and
            change your password from your account profile. You may request
            account or data deletion through the support or contact channel
            provided by Stellar Games.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Changes to This Policy
          </Heading>
          <Text>
            We may update this Privacy Policy from time to time. Continued use
            of the service after an update means you acknowledge the updated
            policy.
          </Text>
        </Box>

        <Link as={RouterLink} to="/register" color="blue.300">
          Back to Sign Up
        </Link>
      </Stack>
    </Box>
  </Box>
);

export default PrivacyPolicyPage;
