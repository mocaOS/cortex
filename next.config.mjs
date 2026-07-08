/** @type {import('next').NextConfig} */

// Rybbit tracker host — baked default for our self-hosted instance, overridable
// via NEXT_PUBLIC_RYBBIT_HOST. Used to proxy the tracker + beacon through this
// site's own origin so ad blockers don't drop events. See src/lib/rybbit.ts.
const RYBBIT_HOST =
  process.env.NEXT_PUBLIC_RYBBIT_HOST || "https://analytics.cortex.eco";

const nextConfig = {
  async rewrites() {
    return [
      { source: "/api/script.js", destination: `${RYBBIT_HOST}/api/script.js` },
      { source: "/api/track", destination: `${RYBBIT_HOST}/api/track` },
    ];
  },
};

export default nextConfig;
