export type SkeletonType = 'banner' | 'item';

export type DirectionType = 'row' | 'column';

export interface SkeletonProps {
  type?: SkeletonType;
  count?: number;
  direction?: DirectionType;
  width?: string | number;
  height?: string | number;
  className?: string;
}