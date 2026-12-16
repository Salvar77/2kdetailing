import React from "react";
import Link from "next/link";
import styles from "./AnimatedButton.module.scss";
import clsx from "clsx";

export default function AnimatedButton({
  children,
  className,
  onClick,
  href,
  target,
  rel,
  ...rest
}) {
  const isInternalLink = typeof href === "string" && href.startsWith("/");

  const inner = (
    <span className={styles.textContainer}>
      <span className={styles.text}>{children}</span>
    </span>
  );

  if (isInternalLink) {
    return (
      <Link
        href={href}
        className={clsx(styles.btn31, className)}
        onClick={onClick}
        {...rest}
      >
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={clsx(styles.btn31, className)}
        onClick={onClick}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={clsx(styles.btn31, className)}
      onClick={onClick}
      {...rest}
    >
      {inner}
    </button>
  );
}
