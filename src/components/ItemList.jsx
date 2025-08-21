import Select from "react-select";
import {useMemo, useState} from "react";

const sortingOptions = [
  {
    value: 'default',
    label: 'Sort by default'
  },
  {
    value: 'packed',
    label: 'Sort by packed'
  },
  {
    value: 'unpacked',
    label: 'Sort by unpacked'
  },
]

export default function ItemList ({ items, handleToggleItem, handleDeleteItem }) {
  const [sortBy, setSortBy] = useState(null);

  const sortedItems = useMemo(() => [...items].sort((a, b) => {
    if (sortBy === 'packed') {
      return b.packed - a.packed;
    }

    if (sortBy === 'unpacked') {
      return a.packed - b.packed;
    }
  }), [items, sortBy]);

  return (
    <ul className="item-list">
      {items.length === 0 && <EmptyList /> }

      {items.length > 0 && <section className="sorting">
        <Select
          defaultValue={sortingOptions[0]}
          options={sortingOptions}
          onChange={(option) => setSortBy(option.value)}
        />
      </section>
      }

      {sortedItems.map((item) => {
        return (
          <Item
            key={item.id}
            item={item}
            onToggleItem={handleToggleItem}
            onDeleteItem={handleDeleteItem}
          />
        );
      })}
    </ul>
  );
}

function Item({ item, onToggleItem, onDeleteItem }) {
  return (
    <li className="item">
      <label>
        <input
          type="checkbox"
          checked={item.packed}
          onChange={() => onToggleItem(item.id)}
        />
        {item.name}
      </label>
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </li>
  );
}

function EmptyList () {
  return (
    <section className="empty-state">
      <h3>Empty Packing List</h3>
      <p>Start by adding some items you absolutely you don't want to forget</p>
    </section>
  );
}