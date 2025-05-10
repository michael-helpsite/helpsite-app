import Rollbar from "rollbar";

const baseConfig = {
  captureUncaught: true,
  captureUnhandledRejections: true,
  environment: process.env.NODE_ENV,
};

// Conditionally create client config
export const clientConfig =
  process.env.NODE_ENV === "production"
    ? {
        accessToken: process.env.NEXT_PUBLIC_ROLLBAR_CLIENT_TOKEN,
        ...baseConfig,
      }
    : null;

// Conditionally create server instance
export const serverInstance =
  process.env.NODE_ENV === "production"
    ? new Rollbar({
        accessToken: process.env.ROLLBAR_SERVER_TOKEN,
        ...baseConfig,
      })
    : null;
