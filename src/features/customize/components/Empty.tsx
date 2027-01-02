"use client";
import React, { FC } from "react";
import { WrappedLink } from "@/components/WrappedLink";
import { OpenSeaIcon } from "@/components/icons/opensea";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid2 from "@mui/material/Unstable_Grid2";
import { useAccount } from "@/hooks/useAccount";
import { WalletConnectControl } from "@/components/WalletConnectControl";

const NotConnected: FC<{}> = () => {
  return (
    <WalletConnectControl>
      {({ open }) => {
        return (
          <button
            className="rounded-lg border border-gray-200 p-4 text-center mx-auto block"
            onClick={open}
          >
            Connect your wallet to see your Fame Ladies
          </button>
        );
      }}
    </WalletConnectControl>
  );
};

const NotSignedIn: FC<{}> = () => {
  const { signIn } = useAccount();
  return (
    <button
      className="rounded-lg border border-gray-200 p-4 text-center mx-auto block"
      onClick={() => signIn()}
    >
      Sign in with Ethereum
    </button>
  );
};

export const Empty: FC<{}> = ({}) => {
  const { isSignedIn, isConnected } = useAccount();
  return (
    <Grid2 xs={12} sx={{ mt: 16 }}>
      <Box
        component="div"
        display="flex"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        my={2}
        gap={2}
      >
        {!isConnected && <NotConnected />}
        {!isSignedIn && <NotSignedIn />}
        <Box
          component="div"
          display="flex"
          flexDirection="row"
          alignItems="center"
          justifyContent="center"
          gap={2}
        >
          <WrappedLink href="https://opensea.io/collection/fameladysociety">
            <OpenSeaIcon />
          </WrappedLink>
          <Typography component="span" color="text.primary">
            Browse Fame Lady Society on{" "}
            <WrappedLink href="https://opensea.io/collection/fameladysociety">
              OpenSea
            </WrappedLink>
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" textAlign="center">
          Wrapping Fame Lady Squad NFTs is closed (wrap fee set to 69 ETH). We
          no longer provide wrap, Save a Lady, or unwrap frontends.
        </Typography>
      </Box>
    </Grid2>
  );
};
