import { Box, Heading, Link, Stack, Text, UnorderedList, ListItem } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const TermsOfServicePage = () => (
  <Box px={4} pt={{ base: 2, md: 4 }} pb={10}>
    <Box maxW="860px" mx="auto">
      <Stack spacing={6}>
        <Box>
          <Heading size="lg" mb={2}>
            Terms of Service
          </Heading>
          <Text color="gray.400">Last updated: April 26, 2026</Text>
        </Box>

        <Text>
          These Terms of Service govern your access to and use of Stellar Games.
          By creating an account or using the service, you agree to these terms.
          If you do not agree, do not use the service.
        </Text>

        <Box>
          <Heading size="md" mb={3}>
            Accounts
          </Heading>
          <Text>
            You are responsible for maintaining the confidentiality of your
            account credentials and for all activity under your account. You
            agree to provide accurate information and keep it current.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Acceptable Use
          </Heading>
          <UnorderedList spacing={2}>
            <ListItem>Do not use the service for unlawful, harmful, or abusive activity.</ListItem>
            <ListItem>Do not attempt to disrupt, reverse engineer, or compromise the service.</ListItem>
            <ListItem>Do not upload content that infringes rights or contains malicious code.</ListItem>
          </UnorderedList>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Content and Profile Information
          </Heading>
          <Text>
            You retain ownership of content you submit, such as profile details
            and avatars. You grant Stellar Games a limited license to store,
            process, and display that content as needed to operate the service.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Third-Party Data
          </Heading>
          <Text>
            Game information, images, and related metadata may come from
            third-party providers. Stellar Games does not control third-party
            content and is not responsible for its accuracy or availability.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Service Changes
          </Heading>
          <Text>
            We may modify, suspend, or discontinue parts of the service at any
            time. We may also update these terms when needed. Continued use of
            the service after changes means you accept the updated terms.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Disclaimers and Limitation of Liability
          </Heading>
          <Text>
            The service is provided on an "as is" and "as available" basis. To
            the fullest extent permitted by law, Stellar Games disclaims
            warranties and will not be liable for indirect, incidental, special,
            consequential, or punitive damages.
          </Text>
        </Box>

        <Box>
          <Heading size="md" mb={3}>
            Contact
          </Heading>
          <Text>
            Questions about these terms can be sent through the support or
            contact channel provided by Stellar Games.
          </Text>
        </Box>

        <Link as={RouterLink} to="/register" color="blue.300">
          Back to Sign Up
        </Link>
      </Stack>
    </Box>
  </Box>
);

export default TermsOfServicePage;
