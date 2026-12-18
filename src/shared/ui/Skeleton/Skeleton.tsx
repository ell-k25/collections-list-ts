import type { SkeletonProps } from './interfaces';
import styles from './Skeleton.module.css';

export function Skeleton({
  count = 1,
  type = 'item',
  direction = 'column',
  width,
  height,
  className,
}: SkeletonProps) {
  const skeletonClass = [
    type === 'banner' ? styles.banner : styles.item,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const skeletonStyle = { width, height };

  if (count === 1) {
    return (
      <div
        className={skeletonClass}
        style={skeletonStyle}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={
        direction === 'column'
          ? styles.columnList
          : styles.rowList
      }
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className={skeletonClass}
          style={skeletonStyle}
        />
      ))}
    </div>
  );
}
