import * as React from "react";

export type IconProps = React.SVGProps<SVGSVGElement>;

function BaseIcon({ children, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

export function RouteTrackingIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 18a2 2 0 1 0 0.01 0" />
      <path d="M18 6a2 2 0 1 0 0.01 0" />
      <path d="M8 18h3a4 4 0 0 0 4-4V10a4 4 0 0 1 4-4h0" />
    </BaseIcon>
  );
}

export function DriverIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </BaseIcon>
  );
}

export function AnalyticsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 19h16" />
      <path d="M7 16V9" />
      <path d="M12 16V5" />
      <path d="M17 16v-7" />
    </BaseIcon>
  );
}

export function AlertIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
      <path d="M10.3 3.2 2.6 16.3A2 2 0 0 0 4.3 19h15.4a2 2 0 0 0 1.7-2.7L13.7 3.2a2 2 0 0 0-3.4 0Z" />
    </BaseIcon>
  );
}

export function DispatchIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M7 12h10" />
      <path d="M12 8v8" />
    </BaseIcon>
  );
}

export function TimelineIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 7h12" />
      <path d="M6 12h8" />
      <path d="M6 17h12" />
      <circle cx="18" cy="12" r="2" />
    </BaseIcon>
  );
}

export function BookStepIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 8a2 2 0 0 1 2-2h12v12H6a2 2 0 0 0-2 2V8Z" />
      <path d="M8 10h7" />
      <path d="M8 13h5" />
    </BaseIcon>
  );
}

export function TrackStepIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </BaseIcon>
  );
}

export function CompleteStepIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.2 2.2L15.5 9.4" />
    </BaseIcon>
  );
}

export function OptimizeStepIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 19h16" />
      <path d="M6.5 16.5 10 10l3 3 4.5-6" />
      <path d="M16.5 7H19v2.5" />
    </BaseIcon>
  );
}

export function SecurityIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3 5 6v6c0 4.4 2.8 7.7 7 9 4.2-1.3 7-4.6 7-9V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.2-3.4" />
    </BaseIcon>
  );
}

export function DeliveryIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h3l3 3v3h-6z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </BaseIcon>
  );
}

export function ReturnIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M9 14 4 9l5-5" />
      <path d="M20 20v-2a9 9 0 0 0-9-9H4" />
    </BaseIcon>
  );
}

export function PremiumIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 3 2.6 5.3 5.9.9-4.3 4.2 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.3-4.2 5.9-.9L12 3Z" />
    </BaseIcon>
  );
}

export function TrustedIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20a7 7 0 0 1 14 0" />
      <path d="M17 5.5 19.5 8 22 5.5" />
    </BaseIcon>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 3 2.6 5.3 5.9.9-4.3 4.2 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.3-4.2 5.9-.9L12 3Z" />
    </BaseIcon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M22 16.8v2.8a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11 18.3a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.4 4.2 2 2 0 0 1 3.4 2h2.8a2 2 0 0 1 2 1.7c.1 1 .4 2 .8 3a2 2 0 0 1-.4 2.1L7.5 10a16 16 0 0 0 6.5 6.5l1.2-1.1a2 2 0 0 1 2.1-.4c1 .4 2 .7 3 .8A2 2 0 0 1 22 16.8Z" />
    </BaseIcon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </BaseIcon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </BaseIcon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6l3.5 2" />
    </BaseIcon>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className}>
      <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12Zm-1.34 2.2h2.68V19H5.6v-8.3Zm4.2 0h2.57v1.13h.04c.36-.68 1.23-1.4 2.54-1.4 2.72 0 3.22 1.79 3.22 4.11V19h-2.68v-3.97c0-.95-.02-2.17-1.32-2.17-1.32 0-1.52 1.03-1.52 2.1V19H9.8v-8.3Z" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className}>
      <path d="M18.9 3H22l-6.76 7.73L23 21h-6.2l-4.86-6.35L6.4 21H3.3l7.24-8.28L1 3h6.36l4.4 5.8L18.9 3Zm-1.1 16h1.72L6.4 4.9H4.56L17.8 19Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={props.className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
