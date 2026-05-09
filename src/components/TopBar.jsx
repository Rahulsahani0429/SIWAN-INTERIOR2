import { businessInfo } from '../data';

export default function TopBar() {
  const message = `5.0 Google Rating | 7+ Positive Reviews | Premium Interior Design, Wallpaper Store & Interior Decoration in Siwan | ${businessInfo.address} | ${businessInfo.hours} | Same-Day Delivery Available | Call: ${businessInfo.phone}`;

  return (
    <div className="top-bar">
      <div className="top-bar-marquee">
        <span>{message}</span>
        <span>{message}</span>
      </div>
    </div>
  );
}
