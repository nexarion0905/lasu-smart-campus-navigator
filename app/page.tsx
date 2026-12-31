import Navigator from "@/components/navigator";
import evidence from "@/docs/destination-evidence.json";

// Send the two display fields to the client, leaving review notes out of the bundle.
const listingInfo = Object.fromEntries(
  evidence.map(({ id, campus, locator }) => [id, { campus, locator }]),
);

export default function Home() {
  return <Navigator listingInfo={listingInfo} />;
}
