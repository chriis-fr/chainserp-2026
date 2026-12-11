/* eslint-disable react/no-unescaped-entities -- apostrophes in the copy */
import NextLink from 'next/link';
import DocsLayout, { Callout, LINKS } from 'components/docs/DocsLayout';
import { Icon } from 'components/site/Icon';

/**
 * The driver app.
 *
 * For the person who has to get riders onto their phones: what the app does for a rider,
 * and the four steps from "rider added" to "rider signed in". The QR code itself is not on
 * this page (it belongs to signed-in customers): this says where to find it.
 */
export default function LogisticsDriverAppGuide() {
  const console_ = LINKS.logistics;

  return (
    <DocsLayout
      title="The driver app"
      seoTitle="The driver app for your riders — Chains Logistics"
      description="How your riders get onto the Fleetbase Navigator app with Chains Logistics: add the rider, scan one QR code, sign in with a phone number. And what the app does for them on the road."
      lead="Your riders work from Fleetbase Navigator, free on Android and iPhone. One QR code connects the app to Chains Logistics, and the rider's phone number decides which business they sign in to."
      keywords={['driver app', 'rider app Kenya', 'Fleetbase Navigator', 'proof of delivery app', 'delivery driver onboarding']}
    >
      <h2>Getting a rider onto the app</h2>
      <ol className="cx-steps">
        <li>
          <b>Add the rider.</b> In your{' '}
          <a href={console_} target="_blank" rel="noopener">
            FleetOps console
          </a>
          , open <b>Drivers</b> and add them with the phone number they will sign in with. The number is what ties the rider to
          your business.
        </li>
        <li>
          <b>They install Navigator.</b> "Fleetbase Navigator" on the Play Store or the App Store.
        </li>
        <li>
          <b>They scan the code.</b> On the app's first screen they tap <b>Scan its QR code</b> and scan your code. The phone's own
          camera works too. The app shows the server it is about to connect to; they confirm it.
        </li>
        <li>
          <b>They sign in.</b> With the same phone number, and the code sent to it by text message. Their jobs are there as soon as
          they are in.
        </li>
      </ol>
      <Callout title="Where your QR code is">
        In Chains ERP, open <b>Logistics</b> and find the <b>Driver app</b> card: the code is there to download or print, next to
        the list of riders who can sign in. Print it once and keep it where riders start their shift.
      </Callout>
      <Callout tone="warn" title="A rider can't sign in?">
        Nine times in ten the phone number in <b>Drivers</b> is not the one they are typing, or it was saved without the country
        code. Save it as <code>+254…</code> and ask them to try again.
      </Callout>

      <h2>What the app does for a rider</h2>
      <div className="cx-cards">
        <div className="cx-card">
          <h3>
            <Icon name="truck" /> The day's work
          </h3>
          <p>
            A home screen that follows the shift, and a jobs list with the route to the next stop, the distance and the time to
            get there.
          </p>
        </div>
        <div className="cx-card">
          <h3>
            <Icon name="check" /> Proof of delivery
          </h3>
          <p>A photo, a signature or a scan at the door, attached to the order and visible to you the moment it is captured.</p>
        </div>
        <div className="cx-card">
          <h3>
            <Icon name="wifi" /> Works without signal
          </h3>
          <p>Steps completed where there is no network are kept on the phone and sent once the rider is back online.</p>
        </div>
        <div className="cx-card">
          <h3>
            <Icon name="chat" /> Chat with dispatch
          </h3>
          <p>Messages, photos and voice notes, kept with the order they are about.</p>
        </div>
        <div className="cx-card">
          <h3>
            <Icon name="receipt" /> The vehicle and the cash
          </h3>
          <p>Vehicle checks, a fuel log and reported issues, and a record of cash collected and handed in.</p>
        </div>
        <div className="cx-card">
          <h3>
            <Icon name="pin" /> Live on your map
          </h3>
          <p>While a rider is online, their position shows on the map in your console, with what they are carrying.</p>
        </div>
      </div>

      <h2>What you control</h2>
      <p>
        In the console, under <b>Fleet-Ops, Settings, Navigator App</b>, you decide what riders may do from the app: whether they
        see what an order is charged at, whether they can start an order themselves or must wait for dispatch, and whether they
        can change their own route for the day. Changes reach the app the next time it checks in.
      </p>

      <h2>Where to go next</h2>
      <div className="cx-cards">
        <NextLink className="cx-card" href="/logistics/docs/console">
          <h3>
            <Icon name="truck" /> Your FleetOps console
          </h3>
          <p>Signing in, Sandbox and Live, and where drivers and orders are.</p>
        </NextLink>
        <a className="cx-card" href={LINKS.email}>
          <h3>
            <Icon name="chat" /> Stuck?
          </h3>
          <p>Write to hello@chains-erp.com and we will get your rider signed in.</p>
        </a>
      </div>
    </DocsLayout>
  );
}
