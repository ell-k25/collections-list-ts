import type { Collection } from '@/entities/Collection';
import { CollectionCard } from '@/entities/Collection';
import styles from './CollectionsList.module.css';

interface CollectionsListProps {
  collections: Collection[];
}

export function CollectionsList({ collections }: CollectionsListProps) {
  if (collections.length === 0) {
    return <p className={styles.empty}>Коллекции не найдены</p>;
  }

  return (
    <div className={styles.list}>
      {collections.map((collection) => (
        <CollectionCard
          key={collection.id}
          collection={collection}
        />
      ))}
    </div>
  );
}