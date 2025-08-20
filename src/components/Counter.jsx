export default function Counter({ numberOfItemsPacked, totalNumberOfItems }) {
  return (
    totalNumberOfItems === 0 ? <EmptyCounter /> : (
      <p>
        <strong>{numberOfItemsPacked}</strong> / {totalNumberOfItems} items packed
      </p>
    )
  );
}

function EmptyCounter() {
  return <p>You don't have any items yet</p>
}